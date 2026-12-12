import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { flight } from "../flight";
import { LAST, MOON_SITE, newRocketState, rocketState } from "./journey";

// A Starship-style lunar lander, modelled from primitives (no downloads).
// Model units: base of the engines at y = 0, nose tip at y ≈ 0.79.

// Hull profile (radius, height) for the lathe: stainless body with an ogive nose.
const HULL_PROFILE = [
  [0.0, 0.05], [0.082, 0.05], [0.085, 0.06], [0.085, 0.56], [0.084, 0.6], [0.079, 0.645],
  [0.07, 0.69], [0.056, 0.73], [0.037, 0.76], [0.018, 0.78], [0.0, 0.788],
].map(([r, y]) => new THREE.Vector2(r, y));

// Engine bell profile, flaring out towards the exit.
const BELL_PROFILE = [[0.012, 0.05], [0.015, 0.042], [0.021, 0.022], [0.028, 0.0]].map(([r, y]) => new THREE.Vector2(r, y));

// Dark hexagonal-ish heat-shield tiles on one side of the ship.
function makeTileTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = "#1a1b1f";
  g.fillRect(0, 0, 256, 512);
  for (let y = 0; y < 512; y += 12) {
    const shift = (y / 12) % 2 ? 7 : 0;
    for (let x = -14; x < 256; x += 14) {
      const shade = 22 + Math.random() * 10;
      g.fillStyle = `rgb(${shade},${shade},${shade + 3})`;
      g.fillRect(x + shift + 1, y + 1, 12, 10);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Vacuum engine plume: a bright short core plus a wide, faint blue outer
// plume. Brightness depends only on throttle (i.e. scroll position), so it's
// perfectly steady whenever scrolling pauses.
const plumeVertex = /* glsl */ `
  varying float vY;
  void main() {
    vY = 1.0 - uv.y; // cone uv.y is 1 at the tip; 1 here means "at the nozzle"
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const plumeFragment = /* glsl */ `
  uniform vec3 uCore; uniform vec3 uEdge; uniform float uPower;
  varying float vY;
  void main() {
    float a = pow(vY, 1.8) * uPower;
    gl_FragColor = vec4(mix(uEdge, uCore, pow(vY, 3.0)) * a, 1.0);
  }
`;

function Plume({ power }) {
  const core = useRef();
  const outer = useRef();
  const uniforms = useMemo(
    () => ({
      core: { uCore: { value: new THREE.Color(2.2, 1.75, 1.15) }, uEdge: { value: new THREE.Color(1.0, 0.45, 0.15) }, uPower: { value: 0 } },
      outer: { uCore: { value: new THREE.Color(0.45, 0.5, 1.2) }, uEdge: { value: new THREE.Color(0.15, 0.2, 0.7) }, uPower: { value: 0 } },
    }),
    []
  );

  useFrame(() => {
    const p = power.current;
    core.current.scale.set(1, 0.4 + p * 0.6, 1);
    outer.current.scale.set(0.7 + p * 0.3, 0.4 + p * 0.6, 0.7 + p * 0.3);
    uniforms.core.uPower.value = p;
    uniforms.outer.uPower.value = p * 0.45;
  });

  const shared = { vertexShader: plumeVertex, fragmentShader: plumeFragment, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide };
  return (
    <group rotation={[Math.PI, 0, 0]}>
      {/* Rotated so the cone tips point down, away from the engines */}
      <mesh ref={outer} position={[0, 0.275, 0]}>
        <coneGeometry args={[0.12, 0.55, 28, 1, true]} />
        <shaderMaterial {...shared} uniforms={uniforms.outer} />
      </mesh>
      <mesh ref={core} position={[0, 0.1, 0]}>
        <coneGeometry args={[0.032, 0.2, 20, 1, true]} />
        <shaderMaterial {...shared} uniforms={uniforms.core} />
      </mesh>
    </group>
  );
}

// Grey dust kicked up from the Moon's surface during landing and lift-off.
function Dust({ amount, texture }) {
  const puffs = useRef([]);
  const offsets = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2;
        return MOON_SITE.right.clone().multiplyScalar(Math.cos(a) * 0.14).addScaledVector(MOON_SITE.ahead, Math.sin(a) * 0.14);
      }),
    []
  );
  useFrame(() => {
    const d = amount.current;
    puffs.current.forEach((s, i) => {
      if (!s) return;
      const spread = 1 + (1 - d) * 1.5;
      s.position.copy(MOON_SITE.landing).addScaledVector(offsets[i], spread).addScaledVector(MOON_SITE.normal, 0.03);
      s.scale.setScalar(0.12 + d * 0.22);
      s.material.opacity = d * 0.45;
    });
  });
  return offsets.map((_, i) => (
    <sprite key={i} ref={(el) => (puffs.current[i] = el)}>
      <spriteMaterial map={texture} color="#b9b2a8" transparent depthWrite={false} opacity={0} />
    </sprite>
  ));
}

// Reflections for the stainless hull, made from the Milky Way backdrop. Only
// the rocket's materials use it, so the planets' lighting is unchanged.
function useEnvMap(skyTexture) {
  const gl = useThree((s) => s.gl);
  const env = useMemo(() => {
    if (!skyTexture) return null;
    const src = skyTexture.clone();
    src.mapping = THREE.EquirectangularReflectionMapping;
    src.needsUpdate = true;
    const pmrem = new THREE.PMREMGenerator(gl);
    const result = pmrem.fromEquirectangular(src).texture;
    pmrem.dispose();
    return result;
  }, [gl, skyTexture]);
  useEffect(() => () => env?.dispose(), [env]);
  return env;
}

// The rocket that launches from Earth, lands on the Moon for the About
// section, then lifts off towards Mars. Its whole flight is driven by the
// scroll position, so scrolling back up plays it in reverse.
export default function Rocket({ cloudTexture, skyTexture }) {
  const group = useRef();
  const light = useRef();
  const power = useRef(0);
  const dust = useRef(0);
  const state = useMemo(newRocketState, []);
  const env = useEnvMap(skyTexture);
  const tiles = useMemo(makeTileTexture, []);

  const geometry = useMemo(() => {
    const hull = new THREE.LatheGeometry(HULL_PROFILE, 64);
    const shieldProfile = HULL_PROFILE.slice(2, 9).map((v) => new THREE.Vector2(v.x + 0.0015, v.y));
    const shield = new THREE.LatheGeometry(shieldProfile, 32, Math.PI / 2, Math.PI);
    const bell = new THREE.LatheGeometry(BELL_PROFILE, 24);
    return { hull, shield, bell };
  }, []);

  useFrame(() => {
    const f = THREE.MathUtils.clamp(flight.get(), 0, LAST);
    rocketState(f, state);
    // Never toggle visibility: hiding the group (and the engine light) would
    // change the scene's light count and force every material to recompile.
    // Off-screen it simply shrinks to nothing.
    group.current.position.copy(state.pos);
    group.current.quaternion.copy(state.quaternion);
    group.current.scale.setScalar(Math.max(state.scale, 1e-4));
    power.current = state.flame;
    dust.current = state.dust;
    light.current.position.copy(state.pos).addScaledVector(state.tangent, -0.04);
    light.current.intensity = state.flame * 0.6;
  });

  const steel = { color: "#d3d6db", metalness: 1, roughness: 0.3, envMap: env, envMapIntensity: 3 };
  const dark = { color: "#2a2c31", metalness: 0.85, roughness: 0.4, envMap: env, envMapIntensity: 1.5 };

  return (
    <>
      <group ref={group}>
        <mesh geometry={geometry.hull} castShadow>
          <meshStandardMaterial key={env?.uuid ?? "no-env"} {...steel} />
        </mesh>
        <mesh geometry={geometry.shield} castShadow>
          <meshStandardMaterial map={tiles} roughness={0.75} metalness={0.15} />
        </mesh>

        {/* Crew windows on the steel side */}
        {[-2, -1, 0, 1, 2].map((k) => {
          const a = k * 0.16;
          return (
            <mesh key={k} position={[Math.sin(a) * 0.0855, 0.63, Math.cos(a) * 0.0855]} rotation={[0, a, 0]}>
              <boxGeometry args={[0.011, 0.008, 0.002]} />
              <meshStandardMaterial color="#0b0e14" metalness={0.2} roughness={0.15} emissive="#1b2a44" emissiveIntensity={0.4} />
            </mesh>
          );
        })}

        {/* Forward and aft flaps along the edges of the heat shield */}
        {[1, -1].map((side) => (
          <group key={side}>
            <mesh position={[side * 0.083, 0.665, -0.012]} rotation={[0, 0, side * 0.18]} castShadow>
              <boxGeometry args={[0.02, 0.09, 0.004]} />
              <meshStandardMaterial map={tiles} roughness={0.75} metalness={0.15} />
            </mesh>
            <mesh position={[side * 0.093, 0.15, -0.012]} castShadow>
              <boxGeometry args={[0.03, 0.13, 0.004]} />
              <meshStandardMaterial map={tiles} roughness={0.75} metalness={0.15} />
            </mesh>
          </group>
        ))}

        {/* Landing legs */}
        {[0, 1, 2, 3].map((k) => (
          <group key={k} rotation={[0, Math.PI / 4 + (k * Math.PI) / 2, 0]}>
            <mesh position={[0.1, 0.06, 0]} rotation={[0, 0, 0.42]} castShadow>
              <cylinderGeometry args={[0.005, 0.005, 0.14, 8]} />
              <meshStandardMaterial {...steel} />
            </mesh>
            <mesh position={[0.128, 0.002, 0]}>
              <cylinderGeometry args={[0.016, 0.018, 0.004, 16]} />
              <meshStandardMaterial {...dark} />
            </mesh>
          </group>
        ))}

        {/* Three engines */}
        {[0, 1, 2].map((k) => {
          const a = (k * Math.PI * 2) / 3;
          return (
            <mesh key={k} geometry={geometry.bell} position={[Math.cos(a) * 0.036, 0, Math.sin(a) * 0.036]}>
              <meshStandardMaterial {...dark} side={THREE.DoubleSide} />
            </mesh>
          );
        })}

        <Plume power={power} />
      </group>
      {/* Engine glow on nearby ground; lives outside the group so it always exists */}
      <pointLight ref={light} color="#ffb36b" distance={2} decay={2} intensity={0} />
      <Dust amount={dust} texture={cloudTexture} />
    </>
  );
}

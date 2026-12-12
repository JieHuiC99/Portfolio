import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { flight, onWarp } from "../flight";
import { LITE_DEVICE, useTextures } from "./textures";
import {
  INTRO_CURVE, LAST, LEGS, MOON_GROUND, MOON_SITE, OVERVIEW, PLANETS, STOPS, SUN_DIR, SUN_POS, SUN_RADIUS, URANUS,
  chaseView, chaseWeights, keepAboveSurfaces, legPoint, lookAheadWeight, orbitRadius, pathPoint,
} from "./journey";

const BODIES = [...Object.values(PLANETS), URANUS];
import Rocket from "./Rocket";

const clamp = THREE.MathUtils.clamp;
const lerp = THREE.MathUtils.lerp;

// How hard a nav warp is pushing, written by CameraRig each frame.
const motion = { warp: 0 };

// When the opening flight may start (seconds, performance.now based). Set by
// Prewarm once every texture is on the GPU and every shader is compiled, so
// the fly-in never stutters on first-time work.
const introGate = { start: null };

// Upload all textures and compile all shaders up front. Everything in the
// scene stays visible (the rocket just shrinks when unused), so compile()
// covers every material and nothing has to compile later mid-scroll.
function Prewarm({ textures }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const done = useRef(false);

  useEffect(() => {
    if (!textures.ready || done.current) return;
    done.current = true;
    Object.values(textures).forEach((t) => t?.isTexture && gl.initTexture(t));
    // Wait a frame so React has committed the materials that use these textures.
    const id = requestAnimationFrame(async () => {
      try {
        if (gl.compileAsync) await gl.compileAsync(scene, camera);
        else gl.compile(scene, camera);
      } finally {
        introGate.start = performance.now() / 1000;
      }
    });
    return () => cancelAnimationFrame(id);
  }, [textures, gl, scene, camera]);

  return null;
}

// Shadows only matter at the Moon landing site; skip re-rendering the shadow
// map everywhere else on the journey.
function ShadowUpdater() {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    gl.shadowMap.autoUpdate = false;
    gl.shadowMap.needsUpdate = true;
  }, [gl]);
  useFrame(() => {
    const f = flight.get();
    if (f > 0.55 && f < 1.6) gl.shadowMap.needsUpdate = true;
  });
  return null;
}

// If frames are consistently slow, render at 1x pixel density. One-way, so it
// can't flip back and forth.
function AdaptiveQuality() {
  const setDpr = useThree((s) => s.setDpr);
  const acc = useRef({ time: 0, frames: 0, lowered: false });
  useFrame((_, delta) => {
    const a = acc.current;
    if (a.lowered || !introGate.start) return;
    a.time += delta;
    a.frames += 1;
    if (a.frames >= 90) {
      if (a.time / a.frames > 0.024) {
        setDpr(1);
        a.lowered = true;
      }
      a.time = 0;
      a.frames = 0;
    }
  });
  return null;
}

function warpCurve(p) {
  if (p < 0 || p > 1) return 0;
  return p < 0.25 ? p / 0.25 : (1 - (p - 0.25) / 0.75) ** 2;
}

const atmosphereVertex = /* glsl */ `
  varying vec3 vN; varying vec3 vV; varying vec3 vWN;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    vWN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * mv;
  }
`;
const rimFragment = /* glsl */ `
  uniform vec3 uColor; uniform vec3 uSun; uniform float uStrength;
  varying vec3 vN; varying vec3 vV; varying vec3 vWN;
  void main() {
    float rim = pow(1.0 - max(dot(vN, vV), 0.0), 3.0);
    float lit = smoothstep(-0.3, 0.6, dot(vWN, uSun));
    gl_FragColor = vec4(uColor * rim * lit * uStrength, 1.0);
  }
`;
const haloFragment = /* glsl */ `
  uniform vec3 uColor; uniform vec3 uSun; uniform float uStrength;
  varying vec3 vN; varying vec3 vV; varying vec3 vWN;
  void main() {
    float g = pow(clamp(-dot(vN, vV) / 0.5, 0.0, 1.0), 2.5);
    float lit = smoothstep(-0.4, 0.6, dot(vWN, uSun));
    gl_FragColor = vec4(uColor * g * (0.25 + 0.75 * lit) * uStrength * 0.6, 1.0);
  }
`;

function Atmosphere({ r, color, strength }) {
  const uniforms = useMemo(
    () => ({ uColor: { value: new THREE.Color(color) }, uSun: { value: SUN_DIR }, uStrength: { value: strength } }),
    [color, strength]
  );
  const shared = { uniforms, vertexShader: atmosphereVertex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
  return (
    <>
      <mesh scale={1.02}>
        <sphereGeometry args={[r, 64, 48]} />
        <shaderMaterial {...shared} fragmentShader={rimFragment} />
      </mesh>
      <mesh scale={1.18}>
        <sphereGeometry args={[r, 64, 48]} />
        <shaderMaterial {...shared} fragmentShader={haloFragment} side={THREE.BackSide} />
      </mesh>
    </>
  );
}

function Ring({ r, map }) {
  const geometry = useMemo(() => {
    const inner = r * 1.25;
    const outer = r * 2.35;
    const g = new THREE.RingGeometry(inner, outer, 160, 1);
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      uv.setXY(i, (v.length() - inner) / (outer - inner), 0.5);
    }
    return g;
  }, [r]);

  return (
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]}>
      <meshStandardMaterial
        key={map ? map.uuid : "plain"}
        map={map ?? null}
        color={map ? "#ffffff" : "#cbb489"}
        opacity={map ? 1 : 0.35}
        transparent
        side={THREE.DoubleSide}
        depthWrite={false}
        roughness={1}
      />
    </mesh>
  );
}

// City lights only glow where it's night: fade the emissive map out across the
// terminator using the angle between the surface and the Sun.
function patchNightLights(shader) {
  shader.uniforms.uSunDir = { value: SUN_DIR };
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", "#include <common>\nvarying vec3 vSunNormal;")
    .replace(
      "#include <beginnormal_vertex>",
      "#include <beginnormal_vertex>\nvSunNormal = normalize(mat3(modelMatrix) * objectNormal);"
    );
  shader.fragmentShader = shader.fragmentShader
    .replace("#include <common>", "#include <common>\nuniform vec3 uSunDir;\nvarying vec3 vSunNormal;")
    .replace(
      "#include <emissivemap_fragment>",
      "#include <emissivemap_fragment>\ntotalEmissiveRadiance *= 1.0 - smoothstep(-0.25, 0.12, dot(normalize(vSunNormal), uSunDir));"
    );
}

function EarthMaterial({ textures }) {
  const { earth, earthNormal, earthSpec, earthLights } = textures;
  return (
    <meshPhongMaterial
      key={[earth, earthNormal, earthSpec, earthLights].map((t) => t?.uuid).join()}
      map={earth ?? null}
      color={earth ? "#ffffff" : "#1f5fb8"}
      normalMap={earthNormal ?? null}
      normalScale={[0.85, 0.85]}
      specularMap={earthSpec ?? null}
      specular={earthSpec ? "#6f86a8" : "#111111"}
      shininess={22}
      emissiveMap={earthLights ?? null}
      emissive={earthLights ? "#ffcf8a" : "#000000"}
      emissiveIntensity={2.2}
      onBeforeCompile={patchNightLights}
      customProgramCacheKey={() => "earth-night-lights"}
    />
  );
}

function Planet({ spec, textures, reduce }) {
  const body = useRef();
  const clouds = useRef();
  const map = textures[spec.key];
  const isEarth = spec.key === "earth";

  useFrame((_, dt) => {
    if (reduce) return;
    body.current.rotation.y += dt * spec.spin;
    if (clouds.current) clouds.current.rotation.y += dt * spec.spin * 1.35;
  });

  return (
    <group position={spec.pos} rotation={[spec.tilt ?? 0, 0, (spec.tilt ?? 0) * 0.4]}>
      <mesh ref={body}>
        <sphereGeometry args={[spec.r, ...(spec.segments ?? [128, 96])]} />
        {isEarth ? (
          <EarthMaterial textures={textures} />
        ) : (
          <meshStandardMaterial
            key={`${map?.uuid ?? "plain"}-${spec.key === "moon" ? textures.moonHeight?.uuid ?? "" : ""}`}
            map={map ?? null}
            color={map ? "#ffffff" : spec.color}
            roughness={0.95}
            metalness={0}
            bumpMap={spec.bump ? (spec.key === "moon" ? textures.moonHeight ?? map : map) ?? null : null}
            bumpScale={spec.bump ? (spec.key === "moon" && textures.moonHeight ? 6 : 1) : 0}
          />
        )}
      </mesh>
      {spec.clouds && textures.clouds && (
        <mesh ref={clouds} scale={1.012}>
          <sphereGeometry args={[spec.r, 96, 64]} />
          <meshPhongMaterial
            key={textures.clouds.uuid}
            map={textures.clouds}
            transparent
            opacity={0.95}
            depthWrite={false}
            shininess={0}
          />
        </mesh>
      )}
      {spec.atmosphere && <Atmosphere r={spec.r} {...spec.atmosphere} />}
      {spec.ring && <Ring r={spec.r} map={textures.ring} />}
      {spec.ringParticles && <RingParticles r={spec.r} />}
    </group>
  );
}

// Loose ice and rock in Saturn's rings, visible when the camera skims past them.
function RingParticles({ r }) {
  const geometry = useMemo(() => {
    let s = 5;
    const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const count = 7000;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = rand() * Math.PI * 2;
      const rad = r * (1.25 + rand() * 1.1);
      positions.set([Math.cos(a) * rad, (rand() - 0.5) * r * 0.02, Math.sin(a) * rad], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [r]);
  return (
    <points geometry={geometry}>
      <pointsMaterial size={0.05} map={dotTexture} color="#e3d3b0" transparent opacity={0.75} depthWrite={false} />
    </points>
  );
}

// Shared lumpy rock shape for the asteroid belt and the Moon's boulders.
function useRockGeometry() {
  return useMemo(() => {
    const g = new THREE.IcosahedronGeometry(1, 1);
    const pos = g.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const n = Math.sin(v.x * 12.9 + v.y * 78.2 + v.z * 37.7) * 43758.5;
      v.multiplyScalar(0.72 + (n - Math.floor(n)) * 0.5);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }, []);
}

// Close-up lunar terrain under the About view: a finely subdivided patch that
// follows the Moon's curve, with real crater relief (MOON_GROUND.heightAt).
// Its UVs match the Moon sphere's, so the NASA colour map lines up seamlessly.
function MoonGround({ map }) {
  const geometry = useMemo(() => {
    const { RADIUS, toWorld } = MOON_GROUND;
    const { moon } = MOON_SITE;
    const g = new THREE.PlaneGeometry(RADIUS * 2, RADIUS * 2, 220, 220);
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    const d = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let z = pos.getY(i); // plane +y → towards Earth keeps faces pointing outward
      const rad = Math.hypot(x, z);
      if (rad > RADIUS) {
        x *= RADIUS / rad;
        z *= RADIUS / rad;
      }
      const p = toWorld(x, z);
      pos.setXYZ(i, p.x, p.y, p.z);
      d.copy(p).sub(moon).normalize();
      let phi = Math.atan2(d.z, -d.x);
      if (phi < 0) phi += Math.PI * 2;
      uv.setXY(i, phi / (Math.PI * 2), 1 - Math.acos(d.y) / Math.PI);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial key={map?.uuid ?? "plain"} map={map ?? null} color={map ? "#ffffff" : "#9a9a9f"} roughness={1} />
    </mesh>
  );
}

// Boulders scattered around the landing site, sitting on the terrain. Kept
// clear of the rocket's pad and the camera's feet. They cast real shadows.
function MoonRocks() {
  const ref = useRef();
  const geometry = useRockGeometry();
  const count = 300;

  useLayoutEffect(() => {
    const { toWorld } = MOON_GROUND;
    const { moon } = MOON_SITE;
    const landing = [0.2, 0.75];
    const eye = [0, -0.1];
    let seed = 9;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const s = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      let x, z;
      do {
        const a = rand() * Math.PI * 2;
        const d = 0.06 + rand() ** 1.6 * 0.9; // stay near the landing site
        x = eye[0] + Math.cos(a) * d;
        z = eye[1] + Math.sin(a) * d;
      } while (Math.hypot(x - landing[0], z - landing[1]) < 0.16 || Math.hypot(x - eye[0], z - eye[1]) < 0.12);
      const size = 0.002 + rand() ** 3 * 0.022; // pebbles to small boulders
      const p = toWorld(x, z);
      p.addScaledVector(p.clone().sub(moon).normalize(), -size * 0.35); // half-buried
      s.set(size, size * (0.5 + rand() * 0.4), size * (0.7 + rand() * 0.5));
      q.setFromEuler(e.set(rand() * 6.3, rand() * 6.3, rand() * 6.3));
      ref.current.setMatrixAt(i, m.compose(p, q, s));
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <instancedMesh ref={ref} args={[geometry, null, count]} castShadow receiveShadow>
      <meshStandardMaterial color="#8f8b86" roughness={1} flatShading />
    </instancedMesh>
  );
}

// Low-poly rocks scattered along the Mars → Jupiter leg of the flight,
// kept clear of the camera path so they sweep past on both sides.
function AsteroidBelt() {
  const ref = useRef();
  const material = useRef();
  const count = 650;
  const geometry = useRockGeometry();

  // Only show the belt when the camera is near it (Experience → Projects).
  // From far away it read as a swarm of rocks around the Moon. Fades via
  // opacity rather than visibility, so it never triggers a shader recompile.
  useFrame(() => {
    const f = flight.get();
    material.current.opacity = THREE.MathUtils.smoothstep(f, 1.75, 2.15) * (1 - THREE.MathUtils.smoothstep(f, 3.0, 3.3));
  });

  useLayoutEffect(() => {
    const from = STOPS[2].cam;
    const to = STOPS[3].cam;
    const seg = to.clone().sub(from);
    // The camera weaves through the belt, so keep rocks clear of its actual path.
    const pathSamples = LEGS[2].getSpacedPoints(80);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const p = new THREE.Vector3();
    const s = new THREE.Vector3();
    let seed = 1;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const nearPath = (v) => pathSamples.some((c) => c.distanceTo(v) < 1.6);
    for (let i = 0; i < count; i++) {
      let tries = 0;
      do {
        const t = 0.1 + rand() * 0.8;
        p.copy(from).addScaledVector(seg, t);
        p.x += (rand() - 0.5) * 16;
        p.y += (rand() - 0.5) * 5;
        p.z += (rand() - 0.5) * 16;
        tries++;
      } while (nearPath(p) && tries < 12);
      const size = 0.03 + rand() ** 4 * 0.4;
      s.set(size, size * (0.7 + rand() * 0.5), size * (0.7 + rand() * 0.5));
      q.setFromEuler(e.set(rand() * 6.3, rand() * 6.3, rand() * 6.3));
      ref.current.setMatrixAt(i, m.compose(p, q, s));
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <instancedMesh ref={ref} args={[geometry, null, count]}>
      <meshStandardMaterial ref={material} color="#8a8175" roughness={1} flatShading transparent opacity={0} />
    </instancedMesh>
  );
}

const dotTexture = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.6)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 32);
  return new THREE.CanvasTexture(c);
})();

function StarLayer({ count, size, seed }) {
  const geometry = useMemo(() => {
    let s = seed;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const tints = [[1, 1, 1], [0.8, 0.88, 1], [1, 0.92, 0.8], [0.88, 0.82, 1]];
    for (let i = 0; i < count; i++) {
      const u = rand() * 2 - 1;
      const t = rand() * Math.PI * 2;
      const r = 600 + rand() * 250;
      const k = Math.sqrt(1 - u * u);
      positions.set([k * Math.cos(t) * r, u * r, k * Math.sin(t) * r], i * 3);
      const tint = tints[(rand() * tints.length) | 0];
      const b = 0.45 + rand() * 0.55;
      colors.set([tint[0] * b, tint[1] * b, tint[2] * b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [count, seed]);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        size={size}
        sizeAttenuation={false}
        map={dotTexture}
        vertexColors
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </points>
  );
}

// Stars and the Milky Way skybox travel with the camera so they read as
// infinitely far away; the stars lag slightly for a touch of parallax.
function Sky({ textures }) {
  const sky = useRef();
  const stars = useRef();
  useFrame(({ camera }) => {
    sky.current.position.copy(camera.position);
    stars.current.position.copy(camera.position).multiplyScalar(0.94);
  });
  return (
    <>
      <mesh ref={sky}>
        <sphereGeometry args={[950, 64, 32]} />
        <meshBasicMaterial
          key={textures.nebula ? textures.nebula.uuid : "plain"}
          map={textures.nebula ?? null}
          color={textures.nebula ? "#9a9a9a" : "#03040b"}
          side={THREE.BackSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <group ref={stars}>
        <StarLayer count={5000} size={1.3} seed={7} />
        <StarLayer count={500} size={2.6} seed={11} />
      </group>
    </>
  );
}

// Soft round glow used for the Sun's halo and the nebula clouds. `lumpy` adds
// a few offset blobs so clouds don't look like perfect circles.
function makeGlowTexture(lumpy = false) {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const blob = (x, y, r, a) => {
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(255,255,255,${a})`);
    grad.addColorStop(0.4, `rgba(255,255,255,${a * 0.45})`);
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
  };
  blob(128, 128, 128, 1);
  if (lumpy) {
    let s = 3;
    const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 7; i++) blob(70 + rand() * 116, 70 + rand() * 116, 30 + rand() * 50, 0.35);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
const HALO_TEXTURE = makeGlowTexture();
const CLOUD_TEXTURE = makeGlowTexture(true);

const SUN_CORE = new THREE.Color(2.2, 1.9, 1.4);
const SUN_HALO = new THREE.Color(0.9, 0.62, 0.36);
const MARKER_COLORS = { earth: "#6fb6ff", moon: "#d8d8e0", mars: "#ff9a6a", jupiter: "#f3d9b0", saturn: "#f5e3b8", neptune: "#7fa8ff", uranus: "#9ff0ff" };

// The Sun, orbit rings, planet markers and the traced journey path. Rings and
// markers only fade in when the camera is high above the system (the opening
// shot and the Contact overview), so they never clutter the close-ups. The
// path draws itself in as you arrive at the final overview.
function SolarSystem() {
  const markers = useRef([]);
  const bodies = BODIES;

  const ringMaterial = useMemo(
    () => new THREE.LineBasicMaterial({ color: "#7fb4d6", transparent: true, opacity: 0, depthWrite: false }),
    []
  );
  const rings = useMemo(
    () =>
      bodies
        .filter((b) => b.key !== "moon")
        .map((b) => {
          const r = orbitRadius(b);
          const pts = Array.from({ length: 257 }, (_, k) => {
            const a = (k / 256) * Math.PI * 2;
            return new THREE.Vector3(SUN_POS.x + Math.cos(a) * r, 0, SUN_POS.z + Math.sin(a) * r);
          });
          const loop = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringMaterial);
          loop.frustumCulled = false;
          return loop;
        }),
    [bodies, ringMaterial]
  );

  const path = useMemo(() => {
    const pts = [];
    for (let f = 0; f <= LAST - 0.3; f += 0.01) pts.push(pathPoint(f));
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineDashedMaterial({ color: new THREE.Color(0.6, 1.1, 1.6), dashSize: 2, gapSize: 1.4, transparent: true, depthWrite: false, toneMapped: false })
    );
    line.computeLineDistances();
    line.frustumCulled = false;
    return line;
  }, []);

  useFrame(({ camera }) => {
    const far = THREE.MathUtils.smoothstep(camera.position.y, 40, 150);
    ringMaterial.opacity = 0.3 * far;
    markers.current.forEach((m) => m && (m.material.opacity = far));
    const reveal = THREE.MathUtils.smoothstep(flight.get(), LAST - 0.6, LAST);
    const total = path.geometry.attributes.position.count;
    path.geometry.setDrawRange(0, Math.floor(total * reveal));
    path.material.opacity = far * 0.9;
  });

  return (
    <>
      <group position={SUN_POS}>
        <mesh>
          <sphereGeometry args={[SUN_RADIUS, 48, 24]} />
          <meshBasicMaterial color={SUN_CORE} toneMapped={false} />
        </mesh>
        {/* A soft glow, kept small and dim so the Sun can't flood the screen */}
        <sprite scale={[SUN_RADIUS * 4, SUN_RADIUS * 4, 1]}>
          <spriteMaterial map={HALO_TEXTURE} color={SUN_HALO} blending={THREE.AdditiveBlending} depthWrite={false} transparent />
        </sprite>
      </group>

      {rings.map((loop, i) => (
        <primitive key={i} object={loop} />
      ))}

      {bodies.map((b, i) => (
        <sprite key={b.key} ref={(el) => (markers.current[i] = el)} position={b.pos} scale={[0.022, 0.022, 1]}>
          <spriteMaterial map={HALO_TEXTURE} color={MARKER_COLORS[b.key]} sizeAttenuation={false} transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
        </sprite>
      ))}

      <primitive object={path} />
    </>
  );
}

// Glowing gas clouds beside each leg of the route: a soft coloured backdrop
// while flying. Placed well clear of the camera's path (and each cloud's own
// size), so the camera never flies through one and washes out the screen.
const NEBULA_COLORS = ["#8b5cf6", "#5fa8d3", "#e879f9", "#3b82f6", "#a855f7"];
function NebulaClouds({ perLeg }) {
  const clouds = useMemo(() => {
    let s = 21;
    const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const samples = [];
    for (let f = 0; f <= LAST; f += 0.02) samples.push(pathPoint(f));
    const list = [];
    for (let leg = 0; leg < LAST; leg++) {
      for (let k = 0; k < perLeg; k++) {
        const scale = 16 + rand() * 22;
        const base = pathPoint(leg + 0.2 + (0.6 * k) / Math.max(perLeg - 1, 1));
        let p;
        let tries = 0;
        do {
          const dir = new THREE.Vector3(rand() - 0.5, (rand() - 0.5) * 0.4, rand() - 0.5).normalize();
          p = base.clone().addScaledVector(dir, 12 + scale * 0.6 + rand() * 10);
          tries++;
        } while (samples.some((c) => c.distanceTo(p) < 10 + scale * 0.5) && tries < 20);
        list.push({ pos: p, scale, color: NEBULA_COLORS[(rand() * NEBULA_COLORS.length) | 0], rot: rand() * 6.3 });
      }
    }
    return list;
  }, [perLeg]);

  return clouds.map((c, i) => (
    <sprite key={i} position={c.pos} scale={[c.scale, c.scale, 1]}>
      <spriteMaterial
        map={CLOUD_TEXTURE}
        color={c.color}
        rotation={c.rot}
        transparent
        opacity={0.12}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </sprite>
  ));
}

// Drives the camera along the journey from the shared scroll position. Each
// leg has its own path (see journey.js); on the rocket legs the camera chases
// the rocket, and "up" rotates so the horizon is level on the Moon and with
// Saturn's rings.
function CameraRig({ reduce }) {
  const state = useRef({ roll: 0, vel: 0, prevF: flight.get(), warpStart: -10, mx: 0, my: 0, tmx: 0, tmy: 0, intro: reduce ? 1 : 0 });
  const tmp = useMemo(
    () => ({
      pos: new THREE.Vector3(),
      center: new THREE.Vector3(),
      look: new THREE.Vector3(),
      dir: new THREE.Vector3(),
      right: new THREE.Vector3(),
      up: new THREE.Vector3(0, 1, 0),
      chaseCam: new THREE.Vector3(),
      chaseTarget: new THREE.Vector3(),
      weights: { track: 0, follow: 0 },
      introPos: new THREE.Vector3(),
      introLook: new THREE.Vector3(),
      ahead: new THREE.Vector3(),
    }),
    []
  );

  useEffect(() => {
    const off = onWarp(() => {
      state.current.warpStart = performance.now() / 1000;
    });
    const onMove = (e) => {
      state.current.tmx = (e.clientX / window.innerWidth) * 2 - 1;
      state.current.tmy = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (fine && !reduce) window.addEventListener("pointermove", onMove);
    return () => {
      off();
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduce]);

  useFrame(({ camera, clock, size }, delta) => {
    const s = state.current;
    const dt = Math.min(delta, 0.05);
    const f = clamp(flight.get(), 0, LAST);
    const i = Math.min(Math.floor(f), LAST - 1);
    const u = f - i;
    const e = u * u * (3 - 2 * u);
    const from = STOPS[i];
    const to = STOPS[i + 1];

    legPoint(i, u, tmp.pos);
    tmp.center.lerpVectors(from.center, to.center, e);
    tmp.up.lerpVectors(from.up, to.up, e).normalize();

    // Rocket legs: blend between the stop views at either end and a chase
    // camera behind the rocket (so the rocket never slips out of frame).
    const { track, follow } = chaseWeights(f, tmp.weights);
    const chase = track;
    if (i < 2) {
      // Cross-fade which stop we blend from (start → end of the trip) while
      // the chase camera is fully engaged, so the hand-over can never jump.
      const handover = THREE.MathUtils.smoothstep(u, 0.4, 0.6);
      chaseView(f, tmp.chaseCam, tmp.chaseTarget);
      tmp.pos.lerpVectors(from.cam, to.cam, handover).lerp(tmp.chaseCam, follow);
      tmp.center.lerpVectors(from.center, to.center, handover).lerp(tmp.chaseTarget, track);
    }

    // Mid-flight on the long legs, look partly where we're heading instead of
    // staying locked on the planet we're leaving, so the view never whips round.
    const aheadW = lookAheadWeight(i, u);
    if (aheadW > 0) tmp.center.lerp(legPoint(i, u + 0.12, tmp.ahead), aheadW);

    // Keep the subject to the right of the text on wide screens.
    const aspect = size.width / size.height;
    const sideK = clamp((aspect - 0.6) / 1.1, 0.12, 1);
    // During chases, aim a little left of the rocket so it sits right of the text.
    const side = (lerp(from.side, to.side, e) * (1 - chase) + chase * 0.45) * sideK;
    const lift = lerp(from.lift, to.lift, e) * (1 - chase);
    tmp.dir.subVectors(tmp.center, tmp.pos).normalize();
    tmp.right.crossVectors(tmp.dir, tmp.up).normalize();
    tmp.look.copy(tmp.center).addScaledVector(tmp.right, -side).addScaledVector(tmp.up, lift);

    // Gentle mouse parallax (tiny on the Moon's surface).
    s.mx = THREE.MathUtils.damp(s.mx, s.tmx, 3, dt);
    s.my = THREE.MathUtils.damp(s.my, s.tmy, 3, dt);
    const scale = lerp(from.scale, to.scale, e) * 0.12;
    tmp.pos.addScaledVector(tmp.right, s.mx * scale).addScaledVector(tmp.up, -s.my * scale * 0.6);

    keepAboveSurfaces(tmp.pos, BODIES);

    // Opening shot: hold on the whole-system view until everything is loaded
    // and compiled (Prewarm), then fly down to Earth over ~4s. Scrolling during
    // it hurries it along; a safety timeout starts it regardless.
    if (s.intro < 1) {
      if (introGate.start == null && clock.elapsedTime > 7) introGate.start = performance.now() / 1000;
      const since = introGate.start == null ? 0 : performance.now() / 1000 - introGate.start;
      const timed = clamp((since - 0.4) / 4, 0, 1);
      s.intro = reduce ? 1 : Math.max(timed, f > 0.02 ? s.intro + dt * 1.5 : s.intro);
      const p = s.intro < 0.5 ? 4 * s.intro ** 3 : 1 - (-2 * s.intro + 2) ** 3 / 2; // ease in-out
      INTRO_CURVE.getPointAt(p, tmp.introPos);
      tmp.introLook.copy(OVERVIEW.center).lerp(tmp.look, p);
      const w = p ** 3;
      tmp.pos.copy(tmp.introPos).lerp(tmp.pos, w);
      tmp.look.copy(tmp.introLook).lerp(tmp.look, w);
      tmp.up.set(0, 1, 0).lerp(tmp.up, w).normalize();
    }

    camera.position.copy(tmp.pos);
    camera.up.copy(tmp.up);
    camera.lookAt(tmp.look);

    // Bank gently into turns while flying (velocity heavily smoothed so the
    // horizon can't wobble on slow or uneven scrolling).
    const velocity = (f - s.prevF) / Math.max(dt, 1e-4);
    s.prevF = f;
    s.vel = THREE.MathUtils.damp(s.vel, velocity, 2, dt);
    s.roll = THREE.MathUtils.damp(s.roll, reduce ? 0 : clamp(-s.vel * 0.05, -0.12, 0.12), 2, dt);
    camera.rotateZ(s.roll);

    // Warp: a gentle field-of-view breath when jumping via the nav.
    const warp = reduce ? 0 : warpCurve((performance.now() / 1000 - s.warpStart) / 1.1);
    motion.warp = warp;
    const baseFov = aspect < 1 ? 62 : 45;
    const fov = baseFov + warp * 12;
    if (Math.abs(camera.fov - fov) > 0.01) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  });

  return null;
}

// Sunlight for the whole scene. It also casts real shadows, but only inside a
// tight box around the Moon landing site (rocket, boulders, crater rims).
function SunLight() {
  const target = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.copy(MOON_SITE.origin);
    return o;
  }, []);
  return (
    <>
      <primitive object={target} />
      <directionalLight
        position={MOON_SITE.origin.clone().addScaledVector(SUN_DIR, 8)}
        target={target}
        intensity={3}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-2}
        shadow-camera-right={2}
        shadow-camera-top={2}
        shadow-camera-bottom={-2}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-bias={-0.0004}
        shadow-normalBias={0.01}
      />
    </>
  );
}

function Scene({ reduce }) {
  const textures = useTextures();
  const small = useThree((s) => s.size.width < 768);

  return (
    <>
      <ambientLight intensity={0.04} />
      <SunLight />
      <Sky textures={textures} />
      <SolarSystem />
      {BODIES.map((spec) => (
        <Planet key={spec.key} spec={spec} textures={textures} reduce={reduce} />
      ))}
      <MoonGround map={textures.moon} />
      <MoonRocks />
      <Rocket cloudTexture={CLOUD_TEXTURE} skyTexture={textures.nebula} />
      <AsteroidBelt />
      <NebulaClouds perLeg={small ? 2 : 3} />
      <CameraRig reduce={reduce} />
      <Prewarm textures={textures} />
      <ShadowUpdater />
      <AdaptiveQuality />
    </>
  );
}

export default function SolarScene({ reduce }) {
  return (
    <Canvas
      className="!absolute inset-0"
      shadows
      dpr={LITE_DEVICE ? 1 : [1, 1.25]}
      // Rendered directly (no post-processing pass): the composer was producing
      // intermittent fully black frames while the camera moved, seen as flashing.
      // The renderer applies ACES tone mapping itself.
      gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }}
      camera={{ fov: 45, near: 0.02, far: 2200, position: [0, 0, 8] }}
    >
      <Scene reduce={reduce} />
    </Canvas>
  );
}

import * as THREE from "three";

// The shape of the whole trip: where the planets are, where the camera parks
// for each page section, and the path it takes between them. Pure maths, no
// React, so the scene components and the camera share one source of truth.

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const clamp = THREE.MathUtils.clamp;
const smooth = (t) => t * t * (3 - 2 * t);
const smoothstep = (a, b, v) => smooth(clamp((v - a) / (b - a), 0, 1));

// Sunlight comes from the left, so planets on the right of the screen show a
// lit face towards the text and a night side (Earth's city lights) away from it.
export const SUN_DIR = V(-0.85, 0.25, 0.45).normalize();

export const PLANETS = {
  earth: {
    key: "earth", pos: [0, 0, 0], r: 2.2, spin: 0.04, color: "#1f5fb8",
    atmosphere: { color: "#6fb6ff", strength: 1.4 }, clouds: true,
  },
  // Big enough to stand on for the About section (see MOON_SITE). It doesn't
  // spin, so the landing site stays put.
  moon: { key: "moon", pos: [13, 3, -14], r: 1.5, spin: 0, color: "#9a9a9f", bump: true, segments: [256, 192] },
  mars: {
    key: "mars", pos: [20, -1, -24], r: 1.3, spin: 0.05, color: "#b5552e", bump: true,
    atmosphere: { color: "#ff9a6a", strength: 0.6 },
  },
  jupiter: {
    key: "jupiter", pos: [46, 3, -54], r: 6, spin: 0.06, color: "#c9a27a",
    atmosphere: { color: "#f3d9b0", strength: 0.5 },
  },
  saturn: {
    key: "saturn", pos: [74, -2, -82], r: 4, spin: 0.05, color: "#d9c08f", tilt: 0.42,
    ring: true, ringParticles: true, atmosphere: { color: "#f5e3b8", strength: 0.45 },
  },
  neptune: {
    key: "neptune", pos: [98, 2, -108], r: 2.2, spin: 0.04, color: "#3f6fdc",
    atmosphere: { color: "#7fa8ff", strength: 1.1 },
  },
};
const centerOf = (p) => V(...p.pos);

// A planet group's orientation (matches <group rotation> in Planet).
export const planetEuler = (p) => new THREE.Euler(p.tilt ?? 0, 0, (p.tilt ?? 0) * 0.4);

// --- Camera stops ---------------------------------------------------------
// Each stop: camera position, the point it frames, how far that point sits
// right of centre (side) / below centre (lift), the camera's "up" direction,
// and a size scale for mouse parallax.

function orbitView(p, { dist, height, yaw, side, lift }) {
  const c = centerOf(p);
  const d = p.r * dist;
  return {
    cam: c.clone().add(V(Math.sin(yaw) * d, p.r * height, Math.cos(yaw) * d)),
    center: c,
    side: side * p.r,
    lift: lift * p.r,
    up: UP.clone(),
    scale: p.r,
  };
}

// Standing on the Moon, Earth low in the sky: pick a spot whose zenith is 78°
// away from the Earth direction, so Earth hangs ~12° above the horizon. The
// spot is twisted around that direction so the Sun sits low (~23°) in front,
// throwing long shadows from rocks and the rocket towards the viewer.
export const MOON_SITE = (() => {
  const moon = centerOf(PLANETS.moon);
  const r = PLANETS.moon.r;
  const toEarth = centerOf(PLANETS.earth).sub(moon).normalize();
  const perp = UP.clone()
    .addScaledVector(toEarth, -UP.dot(toEarth))
    .normalize()
    .applyAxisAngle(toEarth, THREE.MathUtils.degToRad(-25));
  const angle = THREE.MathUtils.degToRad(78);
  const normal = toEarth.clone().multiplyScalar(Math.cos(angle)).addScaledVector(perp, Math.sin(angle)).normalize();
  const origin = moon.clone().addScaledVector(normal, r);
  const ahead = toEarth.clone().addScaledVector(normal, -toEarth.dot(normal)).normalize(); // towards Earth, along the ground
  const right = new THREE.Vector3().crossVectors(ahead, normal).normalize();
  const onSurface = (v) => moon.clone().add(v.clone().sub(moon).setLength(r));
  return { moon, r, origin, normal, ahead, right, onSurface };
})();

// Close-up terrain around the landing site: craters with raised rims plus fine
// regolith bumps, in ground coordinates (x = right, z = towards Earth).
export const MOON_GROUND = (() => {
  const { moon, r, origin, right, ahead, onSurface } = MOON_SITE;
  const RADIUS = 2.4;
  const landingXZ = [0.2, 0.75];
  const eyeXZ = [0, -0.1];
  let seed = 17;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const craters = [];
  while (craters.length < 70) {
    const x = (rand() * 2 - 1) * RADIUS;
    const z = (rand() * 2 - 1) * RADIUS;
    const R = 0.03 + rand() ** 3 * 0.38;
    const clear = [landingXZ, eyeXZ].every(([px, pz]) => Math.hypot(x - px, z - pz) > R * 1.4 + 0.18);
    if (clear && Math.hypot(x, z) < RADIUS) craters.push({ x, z, R, d: R * (0.18 + rand() * 0.1) });
  }
  const hash = (x, z) => {
    const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const noise = (x, z) => {
    const xi = Math.floor(x), zi = Math.floor(z);
    const fx = x - xi, fz = z - zi;
    const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
    const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const heightAt = (x, z) => {
    let h = (noise(x * 9, z * 9) - 0.5) * 0.006 + (noise(x * 31, z * 31) - 0.5) * 0.0025;
    for (const c of craters) {
      const q = Math.hypot(x - c.x, z - c.z) / c.R;
      if (q < 1) h -= c.d * (1 - q * q);
      h += c.d * 0.35 * Math.exp(-(((q - 1) / 0.25) ** 2));
    }
    // Sink smoothly into the Moon sphere at the edge of the patch.
    const edge = smoothstep(RADIUS * 0.75, RADIUS, Math.hypot(x, z));
    return h * (1 - edge) + 0.002 - edge * 0.012;
  };
  const toWorld = (x, z, lift = 0) => {
    const p = onSurface(origin.clone().addScaledVector(right, x).addScaledVector(ahead, z));
    return p.addScaledVector(p.clone().sub(moon).normalize(), heightAt(x, z) + lift);
  };
  return { RADIUS, heightAt, toWorld, r, landing: toWorld(...landingXZ), eye: toWorld(...eyeXZ, 0.12) };
})();
MOON_SITE.landing = MOON_GROUND.landing;
MOON_SITE.eye = MOON_GROUND.eye;

// Skimming just outside Saturn's rings, level with the ring plane, on the sunlit side.
function saturnRingView() {
  const p = PLANETS.saturn;
  const c = centerOf(p);
  const normal = UP.clone().applyEuler(planetEuler(p));
  const wish = SUN_DIR.clone().multiplyScalar(0.5).add(V(0, 0, 1));
  const out = wish.addScaledVector(normal, -wish.dot(normal)).normalize();
  return {
    cam: c.clone().addScaledVector(out, p.r * 2.55).addScaledVector(normal, p.r * 0.12),
    center: c,
    side: p.r * 1.1,
    lift: p.r * 0.15,
    up: normal,
    scale: p.r * 0.5,
  };
}

// --- The Sun and the whole-system view ------------------------------------
// The Sun sits far off in the direction the planets are lit from, on the
// ecliptic (y = 0), so the planets line up on its orbits like an alignment.
const PLANET_LIST = Object.values(PLANETS);
const CENTROID = PLANET_LIST.reduce((acc, p) => acc.add(centerOf(p)), V(0, 0, 0)).multiplyScalar(1 / PLANET_LIST.length);
const SUN_FLAT = V(SUN_DIR.x, 0, SUN_DIR.z).normalize();
export const SUN_POS = CENTROID.clone().setY(0).addScaledVector(SUN_FLAT, 220);
export const SUN_RADIUS = 16;

// Orbit radius of each body around the Sun, measured on the ecliptic.
export const orbitRadius = (p) => Math.hypot(p.pos[0] - SUN_POS.x, p.pos[2] - SUN_POS.z);

// High above the ecliptic, looking down across the Sun and the line of planets.
function overviewView() {
  const far = centerOf(PLANETS.neptune).setY(0);
  const mid = SUN_POS.clone().lerp(far, 0.5);
  const across = far.clone().sub(SUN_POS).normalize();
  const back = V(-across.z, 0, across.x); // perpendicular on the ecliptic
  const span = SUN_POS.distanceTo(far);
  return {
    cam: mid.clone().addScaledVector(back, span * 0.55).add(V(0, span * 0.85, 0)),
    center: mid,
    side: 0,
    lift: 0,
    up: UP.clone(),
    scale: 20,
  };
}
export const OVERVIEW = overviewView();

export const STOPS = [
  orbitView(PLANETS.earth, { dist: 6, height: 0.2, yaw: 0.25, side: 1.6, lift: 2.1 }),
  {
    cam: MOON_SITE.eye,
    center: centerOf(PLANETS.earth),
    side: 2.4,
    lift: -4.4,
    up: MOON_SITE.normal.clone(),
    scale: 0.25,
  },
  orbitView(PLANETS.mars, { dist: 3.6, height: 0.15, yaw: 0.3, side: 1.1, lift: 0.1 }),
  orbitView(PLANETS.jupiter, { dist: 2.6, height: 0.1, yaw: -0.25, side: 0.9, lift: 0 }),
  saturnRingView(),
  OVERVIEW,
];
export const LAST = STOPS.length - 1;

// Opening shot: from the whole-system view down to Earth for the hero.
export const INTRO_CURVE = (() => {
  const a = OVERVIEW.cam;
  const b = STOPS[0].cam;
  const mid = a.clone().lerp(b, 0.55);
  mid.y = Math.max(mid.y * 0.6, b.y + 25);
  return new THREE.CatmullRomCurve3([a, mid, b], false, "centripetal");
})();

// 0 while parked at a section, rising to 1 halfway between sections. Depends
// only on the (already smoothed) route position, so it can't flicker.
export const transit = (f) => Math.pow(Math.sin(Math.PI * (f - Math.floor(f))), 1.5);

// --- The rocket -----------------------------------------------------------
// Leg 0: launches from Earth orbit and lands on the Moon beside the About view.
// Leg 1: lifts off the Moon and heads out to an orbit near Mars.
const moonN = MOON_SITE.normal;
const L = MOON_SITE.landing;
// Lifts off from Earth's right-hand limb, well away from the hero photo.
const earthLaunch = centerOf(PLANETS.earth).add(V(1, 0.2, 0.4).setLength(2.9));
const marsOrbit = centerOf(PLANETS.mars).add(V(1.3, 1.9, 1.4));
const toMars = marsOrbit.clone().sub(L).normalize();

const ROCKET_PATHS = [
  new THREE.CatmullRomCurve3(
    [
      earthLaunch,
      earthLaunch.clone().add(V(2, 3, -1)),
      L.clone().addScaledVector(moonN, 2.2).addScaledVector(MOON_SITE.ahead, 1.6),
      L.clone().addScaledVector(moonN, 0.5),
      L,
    ],
    false,
    "centripetal"
  ),
  new THREE.CatmullRomCurve3(
    [
      L,
      L.clone().addScaledVector(moonN, 0.8),
      L.clone().addScaledVector(moonN, 2.5).addScaledVector(toMars, 1.5),
      L.clone().lerp(marsOrbit, 0.55).add(V(0, 2, 0)),
      marsOrbit,
    ],
    false,
    "centripetal"
  ),
];
// The rocket runs slightly ahead of the camera so it lands before we arrive.
const LEAD = [1.15, 1.3];
export const ROCKET_SCALE = 0.3;

const Q_UP = new THREE.Quaternion().setFromUnitVectors(UP, moonN);
const qTmp = new THREE.Quaternion();

// Where the rocket is, which way it points, and how hard the engine and dust
// are going, for any route position f (the same number that drives the camera).
export function rocketState(f, out) {
  out.scale = ROCKET_SCALE * smoothstep(0.05, 0.12, f) * (1 - smoothstep(2.05, 2.3, f));
  if (f >= 2) {
    out.leg = 1;
    out.p = 1;
    ROCKET_PATHS[1].getPoint(1, out.pos);
    out.quaternion.setFromUnitVectors(UP, ROCKET_PATHS[1].getTangent(1));
    out.flame = 0;
    out.dust = 0;
    return out;
  }
  const leg = f < 1 ? 0 : 1;
  const u = f - leg;
  const ru = clamp(u * LEAD[leg], 0, 1);
  const p = smooth(ru);
  out.leg = leg;
  out.p = p;
  const path = ROCKET_PATHS[leg];
  path.getPoint(p, out.pos);
  path.getTangent(p, out.tangent);
  qTmp.setFromUnitVectors(UP, out.tangent);
  // Upright on the Moon: while landing (end of leg 0) and lifting off (start of leg 1).
  const upright = leg === 0 ? smoothstep(0.72, 0.92, p) : 1 - smoothstep(0.08, 0.3, p);
  out.quaternion.copy(qTmp).slerp(Q_UP, upright);
  if (leg === 0) {
    out.flame = smoothstep(0, 0.03, u) * (1 - 0.45 * smoothstep(0.7, 0.8, p)) * (1 - smoothstep(0.93, 0.995, p));
    out.dust = smoothstep(0.82, 0.95, p) * (1 - smoothstep(0.97, 1, p));
  } else {
    out.flame = smoothstep(0, 0.04, p) * (1 - smoothstep(0.85, 0.98, p));
    out.dust = smoothstep(0, 0.02, p) * (1 - smoothstep(0.06, 0.25, p));
  }
  return out;
}

export const newRocketState = () => ({
  pos: new THREE.Vector3(),
  tangent: new THREE.Vector3(),
  quaternion: new THREE.Quaternion(),
  scale: 0,
  flame: 0,
  dust: 0,
  leg: 0,
  p: 0,
});

// --- Chase camera for the rocket legs --------------------------------------
// How much the camera looks at the rocket (track) and how much it flies
// behind it (follow). On lift-off the camera first tilts up to watch the
// rocket rise from the ground, then follows it out.
export function chaseWeights(f, out = { track: 0, follow: 0 }) {
  out.track = 0;
  out.follow = 0;
  if (f <= 0 || f >= 2) return out;
  if (f < 1) {
    out.follow = smoothstep(0.03, 0.4, f) * (1 - smoothstep(0.7, 0.97, f));
    out.track = Math.max(out.follow, smoothstep(0.5, 0.7, f) * (1 - smoothstep(0.9, 1, f)));
  } else {
    const u = f - 1;
    out.track = smoothstep(0.01, 0.15, u) * (1 - smoothstep(0.72, 0.95, u));
    out.follow = smoothstep(0.12, 0.45, u) * (1 - smoothstep(0.7, 0.95, u));
  }
  return out;
}

// Camera sits behind the rocket, slightly left and above so the rocket reads
// right of centre. "Behind" is measured along the rocket's own path (where it
// was a little earlier on its route), not from scroll-to-scroll movement: that
// stays well-defined when the rocket has landed or scrolling is slow, so the
// camera can't jitter.
const chaseNow = newRocketState();
const back = new THREE.Vector3();
export function chaseView(f, outCam, outTarget) {
  rocketState(f, chaseNow);
  const path = ROCKET_PATHS[chaseNow.leg];
  path.getPoint(Math.max(chaseNow.p - 0.12, 0), back);
  const travel = chaseNow.pos.clone().sub(back);
  let dir = chaseNow.p > 0.02 && travel.lengthSq() > 1e-4 ? travel.normalize() : path.getTangent(0);
  let up = UP;
  if (chaseNow.leg === 1) {
    // Lift-off: while the rocket climbs straight up, "behind" it would be
    // underground and the camera would stare up into empty black sky. Instead
    // film it from the side, level with it and looking back towards Earth, so
    // the lit horizon and Earth stay in frame; then swing in behind it once it
    // turns towards Mars.
    const turn = smoothstep(0.25, 0.6, chaseNow.p);
    dir = MOON_SITE.ahead.clone().lerp(dir, turn).normalize();
    up = MOON_SITE.normal.clone().lerp(UP, turn).normalize();
    // Stay level with the rocket (no "below it") until it's well clear of the
    // ground, otherwise the camera sinks and tilts up into black sky.
    const level = 1 - smoothstep(0.6, 0.9, chaseNow.p);
    dir.addScaledVector(up, -dir.dot(up) * level).normalize();
  }
  const left = new THREE.Vector3().crossVectors(up, dir).normalize();
  outTarget.copy(chaseNow.pos);
  outCam.copy(chaseNow.pos).addScaledVector(dir, -1.3).addScaledVector(up, 0.12).addScaledVector(left, 0.35);
  return keepAboveSurfaces(outCam, [PLANETS.moon], 0.25);
}

// Keep the camera outside every planet (e.g. the Moon's ground during lift-off).
export function keepAboveSurfaces(pos, bodies, margin = 0.08) {
  for (const b of bodies) {
    const c = centerOf(b);
    const min = b.r + margin;
    const offset = pos.clone().sub(c);
    if (offset.length() < min) pos.copy(c).add(offset.setLength(min));
  }
  return pos;
}

// --- Camera paths between stops ------------------------------------------
function legVia(i) {
  const a = STOPS[i].cam;
  const b = STOPS[i + 1].cam;
  const mid = a.clone().lerp(b, 0.5);
  const dir = b.clone().sub(a).normalize();
  const side = new THREE.Vector3().crossVectors(dir, UP).normalize();
  switch (i) {
    case 0: // Earth → Moon and Moon → Mars: mostly replaced by the chase camera
    case 1:
      return [mid.clone().addScaledVector(UP, 2)];
    case 2: // Mars → Jupiter: weave through the asteroid belt
      return [a.clone().lerp(b, 1 / 3).addScaledVector(side, 1.5), a.clone().lerp(b, 2 / 3).addScaledVector(side, -1.5)];
    case 3: // Jupiter → Saturn: climb, then dive down into the ring plane
      return [mid.clone().addScaledVector(UP, 9)];
    default: {
      // Saturn → the whole-system view: pull away from Saturn (the ring view
      // sits close to it), fly up over the rings, sweep past Neptune, climb out.
      const saturn = centerOf(PLANETS.saturn);
      const away = a.clone().add(a.clone().sub(saturn).setY(0).setLength(10)).add(V(0, 4, 0));
      const neptunePass = centerOf(PLANETS.neptune).add(V(-7, 2.5, 9));
      const climb = neptunePass.clone().lerp(b, 0.35).add(V(0, 12, 0));
      // Pass above the rings off to one side: directly overhead the camera
      // would look straight down and its heading would spin (a visible snap).
      const across = neptunePass.clone().sub(away).setY(0).normalize();
      const over = saturn.clone().add(V(0, 14, 0)).addScaledVector(V(-across.z, 0, across.x), 13);
      return [away, over, neptunePass, climb];
    }
  }
}

export const LEGS = Array.from({ length: LAST }, (_, i) =>
  new THREE.CatmullRomCurve3([STOPS[i].cam, ...legVia(i), STOPS[i + 1].cam], false, "centripetal")
);

// Pacing along each leg: maps scroll progress u to distance along the path.
// Even speed by default; the final leg spends its first 40% of scroll on the
// short swing around Saturn (so the view turns gently) and the rest on the
// long climb out to the whole-system view.
const PACE = { [LAST - 1]: [[0, 0], [0.4, 0.14], [1, 1]] };
function paced(i, u) {
  const pts = PACE[i];
  if (!pts) return u;
  for (let k = 1; k < pts.length; k++) {
    const [u1, d1] = pts[k];
    const [u0, d0] = pts[k - 1];
    if (u <= u1) return d0 + ((u - u0) / (u1 - u0)) * (d1 - d0);
  }
  return 1;
}

// How much the camera looks ahead along its path (vs. at the planet it's
// leaving) on the long legs. On the final leg it keeps watching Saturn during
// the swing around it, and only looks ahead once the climb begins.
export function lookAheadWeight(i, u) {
  if (i < 2) return 0;
  if (i === LAST - 1) return 0.7 * smoothstep(0.4, 0.65, u) * (1 - smoothstep(0.85, 1, u));
  return 0.7 * Math.sin(Math.PI * u);
}

// Camera position on leg i at scroll progress u in [0, 1].
export function legPoint(i, u, target = new THREE.Vector3()) {
  return LEGS[i].getPointAt(clamp(paced(i, clamp(u, 0, 1)), 0, 1), target);
}

// Camera position for any route position f in [0, LAST].
export function pathPoint(f, target = new THREE.Vector3()) {
  const i = Math.min(Math.floor(clamp(f, 0, LAST)), LAST - 1);
  return legPoint(i, f - i, target);
}

// Uranus isn't a stop: it sits just off the start of the final leg so it
// sweeps past on the way out to Neptune and the whole-system view.
export const URANUS = (() => {
  const leg = LEGS[LAST - 1];
  const tangent = leg.getTangent(0.45);
  const left = new THREE.Vector3().crossVectors(UP, tangent).normalize();
  const pos = leg.getPoint(0.45).addScaledVector(tangent, 10).addScaledVector(left, 6);
  pos.y += 2;
  return {
    key: "uranus", pos: pos.toArray(), r: 1.6, spin: 0.05, color: "#a8dce8", tilt: 1.7,
    atmosphere: { color: "#9ff0ff", strength: 0.9 },
  };
})();

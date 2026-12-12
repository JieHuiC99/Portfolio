// Generates planet surface textures off the main thread so the page never
// stalls while they are built. Every texture is sampled from 3D noise on the
// unit sphere, which makes them seamless around the globe.

const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const smooth = (t) => t * t * (3 - 2 * t);
const smoothstep = (a, b, v) => smooth(clamp((v - a) / (b - a)));
const mix = (a, b, t) => a + (b - a) * t;

function hash(x, y, z, s) {
  let h = (x * 374761393 + y * 668265263 + z * 1274126177 + s * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function noise3(x, y, z, s) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const u = smooth(x - xi), v = smooth(y - yi), w = smooth(z - zi);
  const c = (dx, dy, dz) => hash(xi + dx, yi + dy, zi + dz, s);
  const x00 = mix(c(0, 0, 0), c(1, 0, 0), u);
  const x10 = mix(c(0, 1, 0), c(1, 1, 0), u);
  const x01 = mix(c(0, 0, 1), c(1, 0, 1), u);
  const x11 = mix(c(0, 1, 1), c(1, 1, 1), u);
  return mix(mix(x00, x10, v), mix(x01, x11, v), w);
}

function fbm(x, y, z, s, octaves = 5) {
  let sum = 0, amp = 0.5, freq = 1, norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise3(x * freq, y * freq, z * freq, s + i * 17);
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / norm;
}

// Paints an equirectangular RGBA texture. Row 0 is the south pole, matching
// how three.js maps a DataTexture onto a SphereGeometry.
function paint(w, h, fn) {
  const data = new Uint8Array(w * h * 4);
  const o = [0, 0, 0, 255];
  for (let j = 0; j < h; j++) {
    const lat = ((j + 0.5) / h) * Math.PI - Math.PI / 2;
    const cl = Math.cos(lat), y = Math.sin(lat);
    for (let i = 0; i < w; i++) {
      const lon = ((i + 0.5) / w) * Math.PI * 2;
      o[3] = 255;
      fn(cl * Math.cos(lon), y, cl * Math.sin(lon), lat, lon, o, i, j);
      const k = (j * w + i) * 4;
      data[k] = clamp(o[0], 0, 255);
      data[k + 1] = clamp(o[1], 0, 255);
      data[k + 2] = clamp(o[2], 0, 255);
      data[k + 3] = clamp(o[3], 0, 255);
    }
  }
  return { w, h, data };
}

const set = (o, r, g, b) => {
  o[0] = r;
  o[1] = g;
  o[2] = b;
};
const mixInto = (o, r, g, b, t) => {
  o[0] = mix(o[0], r, t);
  o[1] = mix(o[1], g, t);
  o[2] = mix(o[2], b, t);
};
const angDist = (a, b) => {
  const d = Math.abs(a - b) % (Math.PI * 2);
  return d > Math.PI ? Math.PI * 2 - d : d;
};

const earthHeight = (x, y, z) => fbm(x * 1.8 + 10, y * 1.8, z * 1.8, 1, 8);
const earthIce = (x, y, z, lat) => Math.abs(lat) > 1.2 + (fbm(x * 4, y * 4, z * 4, 5, 3) - 0.5) * 0.35;

const GENERATORS = {
  earth: () =>
    paint(2048, 1024, (x, y, z, lat, lon, o) => {
      const h = earthHeight(x, y, z);
      if (earthIce(x, y, z, lat)) return set(o, 236, 241, 247);
      if (h < 0.52) {
        const t = smoothstep(0.36, 0.52, h);
        set(o, mix(5, 24, t * t), mix(24, 86, t * t), mix(62, 146, t * t));
        return;
      }
      const t = smoothstep(0.52, 0.72, h);
      set(o, mix(48, 104, t), mix(88, 102, t), mix(38, 58, t));
      const dry = fbm(x * 3, y * 3, z * 3, 9, 4);
      if (Math.abs(lat) < 0.75) mixInto(o, 188, 160, 112, smoothstep(0.54, 0.64, dry));
      mixInto(o, 124, 104, 86, smoothstep(0.68, 0.8, h));
    }),

  earthRough: () =>
    paint(512, 256, (x, y, z, lat, lon, o) => {
      const v = earthIce(x, y, z, lat) ? 170 : earthHeight(x, y, z) < 0.52 ? 115 : 235;
      set(o, v, v, v);
    }),

  clouds: () =>
    paint(2048, 1024, (x, y, z, lat, lon, o) => {
      const c = fbm(x * 2.4 + 3, y * 4.2, z * 2.4, 7, 8);
      set(o, 255, 255, 255);
      o[3] = smoothstep(0.5, 0.72, c) * 235;
    }),

  moon: () => {
    const craters = Array.from({ length: 170 }, (_, i) => {
      const u = hash(i, 1, 0, 77) * 2 - 1;
      const t = hash(i, 2, 0, 77) * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      return { x: s * Math.cos(t), y: u, z: s * Math.sin(t), r: 0.02 + hash(i, 3, 0, 77) ** 3 * 0.16 };
    });
    return paint(1024, 512, (x, y, z, lat, lon, o) => {
      let v = 150 + (fbm(x * 2, y * 2, z * 2, 3, 6) - 0.5) * 110;
      v -= 48 * smoothstep(0.54, 0.62, fbm(x * 0.9, y * 0.9, z * 0.9, 4, 4));
      for (const c of craters) {
        const d = Math.hypot(x - c.x, y - c.y, z - c.z);
        if (d > c.r * 1.35) continue;
        const k = d / c.r;
        v += k < 1 ? -28 * (1 - k * k) : 20 * (1 - (k - 1) / 0.35);
      }
      set(o, v, v * 0.98, v * 0.95);
    });
  },

  mars: () =>
    paint(1024, 512, (x, y, z, lat, lon, o) => {
      const n = fbm(x * 2, y * 2, z * 2, 11, 6);
      set(o, mix(112, 196, n), mix(46, 98, n), mix(26, 56, n));
      mixInto(o, 210, 150, 100, smoothstep(0.55, 0.68, n));
      const dark = smoothstep(0.54, 0.64, fbm(x * 1.2, y * 1.2, z * 1.2, 12, 4));
      o[0] *= 1 - dark * 0.35;
      o[1] *= 1 - dark * 0.4;
      o[2] *= 1 - dark * 0.4;
      if (Math.abs(lat) > 1.32 + (fbm(x * 5, y * 5, z * 5, 13, 3) - 0.5) * 0.25) set(o, 240, 232, 224);
    }),

  jupiter: () =>
    paint(1024, 512, (x, y, z, lat, lon, o) => {
      const turb = fbm(x * 3, y * 6, z * 3, 21, 5) - 0.5;
      const tl = lat + turb * 0.12;
      const band = 0.5 + 0.5 * Math.sin(tl * 22 + 1.3 * Math.sin(tl * 7));
      const streak = fbm(x * 6, y * 40, z * 6, 22, 3);
      set(o, mix(150, 238, band), mix(100, 220, band), mix(70, 188, band));
      const s = 0.88 + 0.24 * streak;
      o[0] *= s;
      o[1] *= s;
      o[2] *= s;
      mixInto(o, 140, 120, 105, smoothstep(1.05, 1.4, Math.abs(lat)));
      const e = (angDist(lon, 1.4) / 0.22) ** 2 + ((lat + 0.38) / 0.1) ** 2;
      if (e < 1.4) mixInto(o, 186, 84, 56, smoothstep(1.4, 0.4, e) * (0.75 + 0.25 * Math.sin(e * 9)));
    }),

  saturn: () =>
    paint(1024, 512, (x, y, z, lat, lon, o) => {
      const tl = lat + (fbm(x * 3, y * 8, z * 3, 41, 4) - 0.5) * 0.06;
      const band = 0.5 + 0.5 * Math.sin(tl * 16);
      set(o, mix(196, 242, band), mix(166, 228, band), mix(116, 190, band));
      mixInto(o, 150, 140, 120, smoothstep(1.1, 1.45, Math.abs(lat)) * 0.6);
    }),

  neptune: () =>
    paint(1024, 512, (x, y, z, lat, lon, o) => {
      const tl = lat + (fbm(x * 2.5, y * 5, z * 2.5, 51, 5) - 0.5) * 0.25;
      const band = 0.5 + 0.5 * Math.sin(tl * 9);
      set(o, mix(34, 70, band), mix(66, 116, band), mix(170, 228, band));
      mixInto(o, 235, 242, 255, smoothstep(0.72, 0.82, fbm(x * 5, y * 22, z * 5, 52, 3)) * 0.8);
      const e = (angDist(lon, 2.0) / 0.2) ** 2 + ((lat + 0.35) / 0.09) ** 2;
      if (e < 1) mixInto(o, 20, 36, 112, smooth(1 - e));
    }),

  ring: () =>
    paint(1024, 4, (x, y, z, lat, lon, o, i) => {
      const t = i / 1023;
      const n = fbm(t * 40, 0.5, 0.5, 61, 5);
      let a = (0.35 + 0.65 * n) * smoothstep(0, 0.08, t) * smoothstep(1, 0.9, t);
      if (t > 0.6 && t < 0.66) a *= 0.08; // Cassini Division
      if (t > 0.9 && t < 0.915) a *= 0.2;
      set(o, mix(170, 222, n), mix(150, 200, n), mix(118, 160, n));
      o[3] = a * 235;
    }),

  nebula: () =>
    paint(2048, 1024, (x, y, z, lat, lon, o, i, j) => {
      const a = 0.55;
      const gy = y * Math.cos(a) - x * Math.sin(a);
      const band = Math.exp(-(gy * gy) / 0.02);
      const n = fbm(x * 2.5, y * 2.5, z * 2.5, 31, 6);
      const lanes = 1 - 0.75 * smoothstep(0.52, 0.66, fbm(x * 5, y * 5, z * 5, 32, 4)) * band;
      const glow = band * (0.2 + 0.8 * n) * lanes;
      const purple = smoothstep(0.56, 0.8, fbm(x * 1.4, y * 1.4, z * 1.4, 33, 5)) * 0.5;
      const blue = smoothstep(0.58, 0.82, fbm(x * 1.6 + 5, y * 1.6, z * 1.6, 34, 5)) * 0.45;
      set(
        o,
        glow * 120 + purple * 70 + blue * 22,
        glow * 108 + purple * 42 + blue * 60,
        glow * 100 + purple * 120 + blue * 120
      );
      const star = hash(i, j, 0, 99);
      if (star > 0.9993) {
        const b = 120 + (star - 0.9993) * 1.8e5;
        set(o, b, b, b);
      }
    }),
};

// Earth first so the hero looks finished soonest.
const ORDER = ["earth", "clouds", "moon", "nebula", "mars", "jupiter", "saturn", "ring", "neptune"];

// Only generate what's asked for: the page requests a texture here just when
// its real photographic map is missing, so normally this does no work at all.
self.onmessage = ({ data: { names } }) => {
  for (const name of ORDER.filter((n) => names.includes(n))) {
    const { w, h, data } = GENERATORS[name]();
    self.postMessage({ name, w, h, data }, [data.buffer]);
  }
};

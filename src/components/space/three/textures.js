import { useSyncExternalStore } from "react";
import * as THREE from "three";

// Planet textures come from two places:
//  1. Real photographic maps in public/textures/ — Earth from the three.js
//     examples (MIT), the Moon from NASA's CGI Moon Kit (public domain), the
//     rest from Solar System Scope via Wikimedia Commons (CC BY 4.0, credited
//     in the footer).
//  2. Procedural maps generated in a worker — the fallback for anything missing.
// A real map always wins over a generated one.

// Phones and low-memory devices get a lighter Moon (2K instead of 4K).
export const LITE_DEVICE =
  typeof window !== "undefined" && (window.innerWidth < 768 || (navigator.deviceMemory ?? 8) <= 4);

const REAL_FILES = {
  earth: "earth_atmos_2048.webp",
  // Earth's detail maps (terrain relief, ocean shine, city lights) add ~1 MB
  // and are barely visible on a small screen, so lite devices skip them.
  ...(LITE_DEVICE
    ? {}
    : { earthNormal: "earth_normal_2048.jpg", earthSpec: "earth_specular_2048.jpg", earthLights: "earth_lights_2048.png" }),
  clouds: "earth_clouds_1024.png",
  moon: LITE_DEVICE ? "moon_lroc_2k.webp" : "moon_lroc_4k.webp", // NASA SVS CGI Moon Kit (public domain)
  moonHeight: "moon_ldem_3.jpg",
  mars: "Solarsystemscope_texture_2k_mars.webp",
  jupiter: "Solarsystemscope_texture_2k_jupiter.webp",
  saturn: "Solarsystemscope_texture_2k_saturn.webp",
  ring: "Solarsystemscope_texture_2k_saturn_ring_alpha.png",
  neptune: "Solarsystemscope_texture_2k_neptune.webp",
  nebula: "Solarsystemscope_texture_2k_stars_milky_way.webp",
};

// Data maps (not colours) must not be sRGB-decoded.
const LINEAR = new Set(["earthNormal", "earthSpec", "moonHeight"]);

// `ready` flips to true once every real map has loaded (or failed, with its
// procedural fallback requested), or after a timeout, so the scene can upload
// and compile everything before the opening flight starts.
let textures = { ready: false };
let started = false;
const listeners = new Set();
let pending = Object.keys(REAL_FILES).length;
let worker = null;

const publish = (patch) => {
  textures = { ...textures, ...patch };
  listeners.forEach((fn) => fn());
};

const settle = () => {
  pending -= 1;
  if (pending <= 0 && !textures.ready) publish({ ready: true });
};

// Real maps with no procedural fallback (they're optional extras).
const NO_FALLBACK = new Set(["earthNormal", "earthSpec", "earthLights", "moonHeight"]);

function loadReal(name, file) {
  new THREE.TextureLoader().load(
    `${import.meta.env.BASE_URL}textures/${file}`,
    (tex) => {
      tex.colorSpace = LINEAR.has(name) ? THREE.NoColorSpace : THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      publish({ [name]: tex });
      settle();
    },
    undefined,
    () => {
      // Missing file: ask the worker for a generated stand-in.
      if (!NO_FALLBACK.has(name)) worker.postMessage({ names: [name] });
      settle();
    }
  );
}

function start() {
  if (started) return;
  started = true;

  worker = new Worker(new URL("./textureWorker.js", import.meta.url), { type: "module" });
  worker.onmessage = ({ data: { name, w, h, data } }) => {
    const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    publish({ [name]: tex });
  };

  Object.entries(REAL_FILES).forEach(([name, file]) => loadReal(name, file));
  setTimeout(() => !textures.ready && publish({ ready: true }), 3000);
}

function subscribe(fn) {
  start();
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useTextures() {
  return useSyncExternalStore(subscribe, () => textures);
}

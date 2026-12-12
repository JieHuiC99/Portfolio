import { motionValue } from "framer-motion";

// Smoothed camera position along the route: 0 = Earth, 1 = Moon, … 5 = Neptune.
// Written by SpaceBackground, read by anything that should move with the camera.
export const flight = motionValue(0);

// Tiny event channel so any component can kick the starfield into warp speed.
const warpListeners = new Set();

export function triggerWarp() {
  warpListeners.forEach((fn) => fn());
}

export function onWarp(fn) {
  warpListeners.add(fn);
  return () => warpListeners.delete(fn);
}

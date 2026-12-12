import { useSyncExternalStore } from "react";

// Visitor choice for animations, remembered in localStorage. Animations are
// on by default (the site is built around them); the navbar toggle stores
// "reduced" to turn them off.
const KEY = "motion-pref";
const listeners = new Set();

function read() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function setMotionPref(value) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // Storage unavailable (private mode etc.) — the choice just won't persist.
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export default function useReducedMotionPref() {
  const pref = useSyncExternalStore(subscribe, read, () => null);
  return pref === "reduced";
}

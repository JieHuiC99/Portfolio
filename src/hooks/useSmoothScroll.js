import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Inertia-smoothed page scrolling. Because the 3D camera is driven by scroll
// position, smoothing the scroll itself is what makes the flights glide.
let lenis = null;

export function getLenis() {
  return lenis;
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled) return;
    lenis = new Lenis({ autoRaf: true, lerp: 0.085, anchors: true });
    return () => {
      lenis.destroy();
      lenis = null;
    };
  }, [enabled]);
}

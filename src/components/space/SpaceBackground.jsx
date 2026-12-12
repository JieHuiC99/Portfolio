import useReducedMotionPref from "../../hooks/useReducedMotionPref";
import { lazy, Suspense, useEffect } from "react";
import { useMotionValue, useSpring } from "framer-motion";
import { STOPS } from "./scenes";
import { flight } from "./flight";
import SceneErrorBoundary from "./SceneErrorBoundary";

// three.js is large, so the 3D scene loads after the page content.
const SolarScene = lazy(() => import("./three/SolarScene"));

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const smoothstep = (t) => t * t * (3 - 2 * t);

export default function SpaceBackground() {
  const reduce = useReducedMotionPref();

  // Route position from scroll (raw) and a spring-smoothed copy for the camera.
  const raw = useMotionValue(0);
  const smooth = useSpring(raw, { stiffness: 50, damping: 20, restDelta: 0.0005 });
  const route = reduce ? raw : smooth;

  // Map scroll position → route position. The camera stays parked while a
  // section is being read and flies to the next planet while the boundary
  // between two sections crosses the viewport.
  useEffect(() => {
    let bounds = [];

    const update = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = document.documentElement.scrollHeight - vh;
      let f = 0;
      for (const b of bounds) {
        const end = Math.min(b - vh * 0.2, maxScroll);
        const start = Math.min(b - vh * 0.9, end - vh * 0.4);
        f += smoothstep(clamp((y - start) / (end - start), 0, 1));
      }
      raw.set(reduce ? Math.round(f) : f);
    };

    const measure = () => {
      bounds = STOPS.slice(1).map(({ id }) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
      });
      update();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, [raw, reduce]);

  // Share the smoothed route position with the 3D camera and page content.
  useEffect(() => {
    flight.set(route.get());
    return route.on("change", (v) => flight.set(v));
  }, [route]);

  return (
    <div
      className="fixed inset-0 -z-10 pointer-events-none bg-[radial-gradient(ellipse_at_70%_80%,#0d1a3a,#03040b_60%)]"
      aria-hidden="true"
    >
      <SceneErrorBoundary>
        <Suspense fallback={null}>
          <SolarScene reduce={reduce} />
        </Suspense>
      </SceneErrorBoundary>
      {/* Static vignette (never changes, so it can't flicker) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(3,4,11,0.55)_100%)]" />
      {/* Darken the left side so text stays readable over bright planets */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,4,11,0.6),rgba(3,4,11,0.15)_55%,transparent)]" />
    </div>
  );
}

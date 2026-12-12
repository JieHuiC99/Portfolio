import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { about, certifications } from "../data/portfolio";
import SectionShell from "./space/SectionShell";
import SectionHeading from "./space/SectionHeading";
import useReducedMotionPref from "../hooks/useReducedMotionPref";

const COUNTERS = [
  { label: "CGPA", value: 3.9, decimals: 1, suffix: " / 4.0" },
  { label: "Projects Shipped", value: 6, suffix: "+" },
  { label: "Certifications", value: certifications.length },
  { label: "Dean's List Awards", value: 6, suffix: "×" },
];

// Counts up when scrolled into view. With animations off it shows the final
// value straight away, so screenshots and crawlers never see "0".
function Counter({ value, decimals = 0 }) {
  const reduce = useReducedMotionPref();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(reduce ? value : 0);
  const text = useTransform(count, (v) => v.toFixed(decimals));

  useEffect(() => {
    if (reduce) {
      count.set(value);
      return;
    }
    if (!inView) return;
    const controls = animate(count, value, { duration: 1.6, ease: "easeOut" });
    return () => controls.stop();
  }, [inView, count, value, reduce]);

  return <motion.span ref={ref}>{text}</motion.span>;
}

function Corners() {
  const base = "absolute w-4 h-4 border-comet/80";
  return (
    <>
      <span className={`${base} top-2 left-2 border-t-2 border-l-2`} />
      <span className={`${base} top-2 right-2 border-t-2 border-r-2`} />
      <span className={`${base} bottom-2 left-2 border-b-2 border-l-2`} />
      <span className={`${base} bottom-2 right-2 border-b-2 border-r-2`} />
    </>
  );
}

export default function About() {
  const readouts = about.stats.filter((s) => s.label !== "CGPA");

  return (
    <SectionShell id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="About Me" />

        <motion.p
          className="mt-8 glass p-6 md:p-8 leading-relaxed text-gray-200 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          {about.paragraph}
        </motion.p>

        {/* Ship HUD */}
        <motion.div
          className="relative mt-8 glass p-6 md:p-8 overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Corners />
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.025)_0_1px,transparent_1px_4px)]" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {COUNTERS.map((c) => (
              <div key={c.label}>
                <p className="font-display text-3xl md:text-4xl font-bold text-comet drop-shadow-[0_0_12px_rgba(95,168,211,0.6)]">
                  <Counter value={c.value} decimals={c.decimals} />
                  {c.suffix && <span className="text-base text-stardust/70">{c.suffix}</span>}
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest text-gray-400">{c.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 grid sm:grid-cols-3 gap-4">
            {readouts.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-3">
                <span className="text-[10px] font-display uppercase tracking-[0.25em] text-gray-500">
                  {stat.label}
                </span>
                <span className="text-sm text-stardust">{stat.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionShell>
  );
}

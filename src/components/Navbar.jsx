import { useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { FiMenu, FiX, FiZap, FiZapOff } from "react-icons/fi";
import useReducedMotionPref, { setMotionPref } from "../hooks/useReducedMotionPref";
import { nav } from "../data/portfolio";
import useActiveSection from "../hooks/useActiveSection";
import { SECTION_IDS } from "./space/scenes";
import { triggerWarp } from "./space/flight";

// Camera stops plus sections that share a stop (Awards rides with Projects).
const NAV_IDS = [...SECTION_IDS.slice(0, 4), "awards", ...SECTION_IDS.slice(4)];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV_IDS);
  const reduce = useReducedMotionPref();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const handleNavClick = () => {
    triggerWarp();
    setOpen(false);
  };

  return (
    <nav className="bg-space-950/60 backdrop-blur-md text-white z-40 sticky top-0 border-b border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between">
        <a
          href="#top"
          onClick={handleNavClick}
          className="font-display font-bold tracking-[0.2em] text-lg text-stardust hover:text-white"
        >
          CJH
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8">
          {nav.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className={`relative py-1 transition text-sm font-medium tracking-wide uppercase ${
                  isActive ? "text-comet" : "text-gray-300 hover:text-comet"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-comet to-nebula shadow-[0_0_8px_rgba(95,168,211,0.8)]"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setMotionPref(reduce ? "full" : "reduced")}
            aria-pressed={!reduce}
            aria-label={reduce ? "Turn animations on" : "Turn animations off"}
            title={reduce ? "Turn animations on" : "Turn animations off"}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-white/15 text-stardust hover:text-comet hover:border-comet transition"
          >
            {reduce ? <FiZapOff /> : <FiZap />}
          </button>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-2xl text-stardust"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Journey progress */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px origin-left bg-gradient-to-r from-comet via-nebula to-aurora"
        style={{ scaleX: progress }}
      />

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-space-950/95"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`text-sm font-medium tracking-wide uppercase ${
                    active === item.href.slice(1)
                      ? "text-comet"
                      : "text-gray-300 hover:text-comet"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

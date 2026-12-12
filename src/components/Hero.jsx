import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiChevronDown, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaMicrosoft, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import { SiNextdotjs, SiTypescript } from "react-icons/si";
import { hero, socials } from "../data/portfolio";
import SectionShell from "./space/SectionShell";
import DecodeText from "./space/DecodeText";
import ResumeButton from "./ui/ResumeButton";
import CopyEmailButton from "./ui/CopyEmailButton";
import Awards from "./Awards";
import { triggerWarp } from "./space/flight";
import useReducedMotionPref from "../hooks/useReducedMotionPref";

const ORBIT_ICONS = [
  { Icon: FaReact, label: "React" },
  { Icon: SiTypescript, label: "TypeScript" },
  { Icon: SiNextdotjs, label: "Next.js" },
  { Icon: FaNodeJs, label: "Node.js" },
  { Icon: FaPython, label: "Python" },
  { Icon: FaMicrosoft, label: "Azure" },
];

function OrbitingAvatar() {
  return (
    <motion.div
      className="relative w-64 h-64 md:w-80 md:h-80 shrink-0 [--r:8rem] md:[--r:10rem]"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Outer orbit carrying the tech icons */}
      <div className="absolute inset-0 rounded-full border border-dashed border-comet/30 animate-orbit [animation-duration:40s]">
        {ORBIT_ICONS.map(({ Icon, label }, i) => {
          const angle = (i / ORBIT_ICONS.length) * 360;
          return (
            <div
              key={label}
              className="absolute left-1/2 top-1/2 -ml-5 -mt-5 w-10 h-10"
              style={{ transform: `rotate(${angle}deg) translateX(var(--r)) rotate(${-angle}deg)` }}
            >
              <div
                title={label}
                className="w-full h-full rounded-full glass flex items-center justify-center text-stardust text-lg animate-orbit-reverse [animation-duration:40s]"
              >
                <Icon />
              </div>
            </div>
          );
        })}
      </div>

      {/* Inner ring */}
      <div className="absolute inset-7 rounded-full border border-nebula/30 animate-orbit-reverse [animation-duration:60s]">
        <span className="absolute -top-1 left-1/2 w-2 h-2 rounded-full bg-aurora shadow-[0_0_10px_#E879F9]" />
      </div>

      {/* The photo as a planet with an atmosphere */}
      <motion.div
        className="absolute inset-12 rounded-full overflow-hidden border-2 border-comet/70
                   shadow-[0_0_40px_rgba(95,168,211,0.55),0_0_90px_rgba(139,92,246,0.35)]"
        whileHover={{ scale: 1.05 }}
      >
        <img src={hero.photo} alt={hero.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,transparent_45%,rgba(3,4,11,0.45)_100%)]" />
      </motion.div>
    </motion.div>
  );
}

// One role at a time, each decoding in from scrambled glyphs. Pauses on hover;
// with animations off it just shows the first role.
function RoleCycler({ roles }) {
  const reduce = useReducedMotionPref();
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => setTurn((t) => t + 1), 3200);
    return () => clearInterval(id);
  }, [reduce, paused]);

  const role = reduce ? roles[0] : roles[turn % roles.length];

  return (
    <div
      className="mt-3 min-h-[2.75rem] md:min-h-[3.5rem] lg:min-h-[2.25rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <p className="sr-only">{roles.join(", ")}</p>
      <p
        aria-hidden="true"
        className="font-display text-base md:text-xl lg:text-2xl font-bold uppercase tracking-wide leading-snug
                   md:inline-block md:border-l-2 md:border-comet md:pl-3 md:shadow-[-6px_0_12px_-6px_rgba(95,168,211,0.9)]"
      >
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-comet via-nebula to-aurora drop-shadow-[0_0_14px_rgba(139,92,246,0.45)]">
          <DecodeText text={role} delay={turn === 0 ? 500 : 0} />
        </span>
        <span className="ml-1 text-aurora animate-blink">_</span>
      </p>
    </div>
  );
}

export default function Hero() {
  return (
    <SectionShell
      id="top"
      as="header"
      className="min-h-[calc(100svh-57px)] flex items-center px-6 py-12"
    >
      <div className="mx-auto max-w-6xl flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        <motion.div
          className="text-center md:text-left max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <h1
            className="font-display text-4xl md:text-6xl font-extrabold tracking-wide bg-clip-text text-transparent
                       bg-[linear-gradient(90deg,#ffffff,#A8C7D9,#8B5CF6,#A8C7D9,#ffffff)] bg-[length:200%_auto] animate-shimmer
                       drop-shadow-[0_0_25px_rgba(95,168,211,0.35)]"
          >
            {hero.name}
          </h1>
          <p className="mt-4 text-lg md:text-xl font-medium text-stardust">{hero.tagline}</p>
          <RoleCycler roles={hero.roles} />
          <p className="mt-5 inline-flex items-start gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-left text-xs sm:text-sm text-emerald-100">
            <span className="relative mt-1.5 flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {hero.openTo}
          </p>
          <p className="mt-5 text-gray-300 leading-relaxed">{hero.blurb}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <ResumeButton
              url={hero.resumeUrl}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-comet to-nebula text-white font-semibold px-6 py-2.5 rounded-full
                         shadow-[0_0_25px_rgba(139,92,246,0.45)] hover:shadow-[0_0_35px_rgba(95,168,211,0.7)] transition-shadow"
            />
            <CopyEmailButton
              email={socials.email}
              className="inline-flex items-center gap-2 glass !rounded-full text-stardust hover:text-white font-semibold px-6 py-2.5"
            />
          </div>

          <div className="mt-6 flex items-center justify-center md:justify-start gap-5 text-2xl text-stardust">
            <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-stardust hover:text-comet transition">
              <FaGithub />
            </a>
            <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-stardust hover:text-comet transition">
              <FaLinkedin />
            </a>
            <a href={`mailto:${socials.email}`} aria-label="Email" className="text-stardust hover:text-comet transition">
              <FiMail />
            </a>
          </div>
        </motion.div>

        <OrbitingAvatar />
      </div>

      <div className="mx-auto max-w-6xl mt-12">
        <Awards />
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href="#about"
          onClick={triggerWarp}
          className="flex flex-col items-center gap-2 text-stardust/80 hover:text-white"
        >
          <FiChevronDown className="text-2xl animate-float" />
          <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
        </a>
      </div>
    </SectionShell>
  );
}

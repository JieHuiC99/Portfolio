import { motion } from "framer-motion";
import { FaMicrosoft } from "react-icons/fa6";
import { SiCisco } from "react-icons/si";

const ISSUER_ICONS = { microsoft: FaMicrosoft, cisco: SiCisco };
import { skillGroups, certifications } from "../data/portfolio";
import SectionShell from "./space/SectionShell";
import SectionHeading from "./space/SectionHeading";

// Skills in a group plotted as the stars of one constellation.
function Constellation({ group, gIndex }) {
  const n = group.skills.length;
  const points = group.skills.map((skill, i) => ({
    skill,
    x: n === 1 ? 50 : 6 + (i / (n - 1)) * 88,
    y: 50 + Math.sin(i * 1.9 + gIndex * 2.3) * 28,
  }));
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <div className="group relative h-44">
      <svg
        className="absolute inset-0 w-full h-full overflow-visible"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d={path}
          fill="none"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
          className="stroke-stardust/25 group-hover:stroke-comet transition-colors duration-500"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.6, ease: "easeInOut", delay: 0.2 }}
        />
      </svg>

      {points.map((p, i) => (
        <div
          key={p.skill}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.25 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.2 + i * 0.12 }}
          >
            <span
              className="block w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_2px_rgba(168,199,217,0.8)]
                         group-hover:shadow-[0_0_14px_4px_rgba(95,168,211,0.95)] transition-shadow"
            />
            <span
              className={`absolute whitespace-nowrap text-sm font-medium text-stardust group-hover:text-white transition-colors ${
                p.y > 50 ? "top-5" : "bottom-5"
              }`}
            >
              {p.skill}
            </span>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <SectionShell id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Skills & Certifications" />

        <div className="mt-8 space-y-6">
          {skillGroups.map((group, gIndex) => (
            <motion.div
              key={group.title}
              className="glass glass-hover p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: gIndex * 0.1 }}
            >
              <h3 className="font-display text-xs tracking-[0.3em] uppercase text-comet">
                {group.title}
              </h3>

              {/* Constellation on wide screens, star chips on narrow ones */}
              <div className="hidden lg:block mt-4 px-6">
                <Constellation group={group} gIndex={gIndex} />
              </div>
              <ul className="lg:hidden mt-4 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-space-950/50 border border-white/10 text-sm text-stardust"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(168,199,217,0.9)]" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 glass p-6">
          <h3 className="font-display text-xs tracking-[0.3em] uppercase text-comet flex items-center gap-2">
            <FaMicrosoft /> <SiCisco className="text-lg" /> Certifications · Microsoft Azure ×4 & Cisco CCNA
          </h3>
          <div className="mt-6 flex flex-wrap justify-center sm:justify-start gap-6">
            {certifications.map((cert, index) => {
              const IssuerIcon = ISSUER_ICONS[cert.issuer] ?? FaMicrosoft;
              return (
              <motion.div
                key={cert.code}
                className="group relative w-36 h-36 flex flex-col items-center justify-center text-center"
                initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: index * 0.1 }}
              >
                <span className="absolute inset-0 rounded-full border-2 border-dashed border-comet/50 group-hover:border-comet group-hover:animate-orbit [animation-duration:8s]" />
                <span className="absolute inset-2 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(139,92,246,0.45),rgba(7,10,24,0.9)_70%)] border border-white/15 group-hover:shadow-[0_0_25px_rgba(95,168,211,0.6)] transition-shadow" />
                <IssuerIcon className="relative mb-1 text-base text-comet" aria-hidden="true" />
                <span className="relative font-display text-lg font-bold text-white">{cert.code}</span>
                <span className="relative mt-1 px-5 text-[11px] leading-tight text-stardust">{cert.name}</span>
              </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

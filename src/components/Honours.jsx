import { motion } from "framer-motion";
import { FaAward, FaGraduationCap, FaMedal, FaStar, FaTrophy, FaUsers } from "react-icons/fa";
import { honours } from "../data/portfolio";
import SectionShell from "./space/SectionShell";
import SectionHeading from "./space/SectionHeading";

const ICONS = { medal: FaMedal, grad: FaGraduationCap, users: FaUsers, trophy: FaTrophy, award: FaAward, star: FaStar };

// Every award and scholarship from the resume. Shares the Projects camera stop
// so the 3D flight keeps its planets.
export default function Honours() {
  return (
    <SectionShell id="awards" stop="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Awards & Honours" />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {honours.map((h, i) => {
            const Icon = ICONS[h.icon] ?? FaAward;
            return (
              <motion.li
                key={h.title}
                className="glass glass-hover flex items-start gap-4 p-5"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-comet/40 bg-comet/10 text-lg text-comet">
                  <Icon />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[10px] uppercase tracking-[0.25em] text-gray-400">{h.year}</p>
                  <h3 className="mt-1 font-bold leading-snug text-white">{h.title}</h3>
                  <p className="mt-0.5 text-sm text-comet">{h.org}</p>
                  {h.detail && <p className="mt-1 text-xs leading-snug text-gray-400">{h.detail}</p>}
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </SectionShell>
  );
}

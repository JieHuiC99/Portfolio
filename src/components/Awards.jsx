import { motion } from "framer-motion";
import { FaGlobeAsia, FaGraduationCap, FaMedal, FaMicrosoft, FaStar, FaTrophy } from "react-icons/fa";
import { awards } from "../data/portfolio";

const ICONS = { trophy: FaTrophy, star: FaStar, azure: FaMicrosoft, grad: FaGraduationCap, globe: FaGlobeAsia, medal: FaMedal };

// Headline achievements right under the hero, so the strongest signals are
// visible without scrolling or opening anything.
export default function Awards() {
  return (
    <ul aria-label="Awards and recognition" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {awards.map((a, i) => {
        const Icon = ICONS[a.icon] ?? FaStar;
        return (
          <motion.li
            key={a.title}
            className="glass flex items-start gap-3 p-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-comet/40 bg-comet/10 text-comet">
              <Icon />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white leading-snug">{a.title}</p>
              <p className="mt-0.5 text-xs text-gray-400 leading-snug">{a.detail}</p>
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}

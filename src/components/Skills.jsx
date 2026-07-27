import { motion } from "framer-motion";
import { FaMicrosoft } from "react-icons/fa6";
import { skillGroups, certifications } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold border-b-2 border-[#385E75] pb-2 inline-block">
          Skills & Certifications
        </h2>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, gIndex) => (
            <div
              key={group.title}
              className="bg-[#2A2A2A] rounded-2xl p-6 border border-[#385E75]/40"
            >
              <h3 className="text-lg font-bold text-[#5FA8D3] mb-4">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-3">
                {group.skills.map((skill, index) => (
                  <motion.li
                    key={skill}
                    className="px-4 py-2 bg-[#1C1C1C] rounded-xl text-sm font-medium text-[#A8C7D9] border border-[#385E75]/40
                               hover:border-[#5FA8D3] hover:shadow-[0_0_15px_rgba(56,94,117,0.4)] transition cursor-default select-none"
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.35, delay: gIndex * 0.1 + index * 0.04 }}
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-[#2A2A2A] rounded-2xl p-6 border border-[#385E75]/40">
          <h3 className="text-lg font-bold text-[#5FA8D3] mb-4 flex items-center gap-2">
            <FaMicrosoft /> Microsoft Azure Certifications
          </h3>
          <div className="flex flex-wrap gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.code}
                className="flex items-center gap-3 px-4 py-3 bg-[#1C1C1C] rounded-xl border border-[#385E75]/40
                           hover:border-[#5FA8D3] hover:shadow-[0_0_15px_rgba(56,94,117,0.4)] transition"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
              >
                <span className="font-bold text-[#5FA8D3]">{cert.code}</span>
                <span className="text-sm text-gray-300">{cert.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

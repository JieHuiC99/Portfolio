import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaUsers,
  FaTrophy,
  FaGraduationCap,
  FaHandshake,
  FaUserFriends,
} from "react-icons/fa";
import { experience } from "../data/portfolio";

const ICONS = {
  briefcase: FaBriefcase,
  users: FaUsers,
  trophy: FaTrophy,
  graduation: FaGraduationCap,
  handshake: FaHandshake,
  team: FaUserFriends,
};

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold border-b-2 border-[#385E75] pb-2 inline-block">
          Experience & Highlights
        </h2>

        <div className="mt-10 relative">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-[#385E75]/40 md:-translate-x-1/2" />

          <div className="space-y-10">
            {experience.map((item, index) => {
              const Icon = ICONS[item.icon] ?? FaBriefcase;
              const alignRight = index % 2 === 1;

              return (
                <motion.div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-start gap-6 ${
                    alignRight ? "md:flex-row-reverse" : ""
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-[#385E75] border-4 border-[#1C1C1C] text-white shrink-0 z-10">
                    <Icon className="text-sm" />
                  </div>

                  <div className="w-full md:w-1/2" />

                  <div
                    className={`w-full md:w-1/2 pl-16 md:pl-0 ${
                      alignRight ? "md:pr-10 md:text-right" : "md:pl-10"
                    }`}
                  >
                    <div className="bg-[#2A2A2A] border border-[#385E75]/40 rounded-2xl p-5 shadow-md hover:border-[#5FA8D3] hover:shadow-[0_0_20px_rgba(56,94,117,0.5)] transition">
                      <p className="text-sm text-gray-400">{item.date}</p>
                      <h3 className="mt-1 text-xl font-bold text-[#A8C7D9]">
                        {item.role}
                      </h3>
                      <p className="text-sm text-[#5FA8D3] font-medium">
                        {item.org}
                      </p>

                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.role}
                          className="w-full h-48 object-cover rounded-lg my-4 border border-[#385E75]/30"
                        />
                      )}

                      <p className="mt-3 text-gray-300 leading-relaxed text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

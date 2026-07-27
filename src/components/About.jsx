import { motion } from "framer-motion";
import { about } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold border-b-2 border-[#385E75] pb-2 inline-block">
          About Me
        </h2>
        <p className="mt-6 leading-relaxed text-gray-300 max-w-3xl">
          {about.paragraph}
        </p>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {about.stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="bg-[#2A2A2A] border border-[#385E75]/40 rounded-xl px-4 py-5 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <p className="text-xl font-bold text-[#5FA8D3]">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-gray-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

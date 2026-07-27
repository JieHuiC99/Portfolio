import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "../data/portfolio";

export default function Projects() {
  const categories = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.category))],
    []
  );
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold border-b-2 border-[#385E75] pb-2 inline-block">
          Projects
        </h2>

        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${
                filter === cat
                  ? "bg-[#5FA8D3] border-[#5FA8D3] text-[#101010]"
                  : "border-[#385E75]/50 text-gray-300 hover:border-[#5FA8D3] hover:text-[#5FA8D3]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project) => (
            <motion.div
              key={project.title}
              layout
              className="bg-[#2A2A2A] rounded-2xl shadow-md border border-[#385E75]/40 overflow-hidden
                         hover:shadow-[0_0_25px_rgba(56,94,117,0.6)] hover:border-[#5FA8D3]
                         transition-all duration-300 ease-out flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
            >
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-48 object-cover border-b border-[#385E75]/30"
              />
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-[#A8C7D9] mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm mb-4 flex-1">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-[#385E75]/30 text-[#A8C7D9] border border-[#385E75]/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#5FA8D3] hover:text-[#A8C7D9] font-medium transition text-sm"
                  >
                    <FiGithub /> Code
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#5FA8D3] hover:text-[#A8C7D9] font-medium transition text-sm"
                    >
                      <FiExternalLink /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

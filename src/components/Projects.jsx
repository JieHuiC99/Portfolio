import useReducedMotionPref from "../hooks/useReducedMotionPref";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,

  useSpring,
  useTransform,
} from "framer-motion";
import { FiExternalLink, FiGithub, FiTrendingUp, FiX } from "react-icons/fi";
import { projects } from "../data/portfolio";
import SectionShell from "./space/SectionShell";
import SectionHeading from "./space/SectionHeading";
import { getLenis } from "../hooks/useSmoothScroll";

// Generated cover for projects without a screenshot.
function Cover({ project, className }) {
  if (project.img) {
    return <img src={project.img} alt={project.title} loading="lazy" className={`object-cover ${className}`} />;
  }
  return (
    <div
      className={`flex items-center justify-center bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,246,0.55),transparent_55%),radial-gradient(circle_at_75%_70%,rgba(95,168,211,0.45),transparent_55%),#070a18] ${className}`}
    >
      <span className="font-display text-2xl font-bold tracking-widest text-white drop-shadow-[0_0_18px_rgba(232,121,249,0.8)]">
        {project.title.split(":")[0]}
      </span>
    </div>
  );
}

// The headline result of a project, the line a recruiter's eye should land on.
function Impact({ text, className = "" }) {
  return (
    <p className={`flex items-start gap-2 text-sm font-medium text-stardust ${className}`}>
      <FiTrendingUp className="mt-0.5 shrink-0 text-comet" /> {text}
    </p>
  );
}

function ProjectLinks({ project, onClick }) {
  const link =
    "inline-flex items-center gap-1.5 text-comet hover:text-stardust font-medium transition text-sm";
  return (
    <div className="flex items-center gap-4">
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className={link} onClick={onClick}>
          <FiGithub /> Code
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer" className={link} onClick={onClick}>
          <FiExternalLink /> Live Demo
        </a>
      )}
    </div>
  );
}

// Problem → what I built, the two lines a recruiter reads on a case study.
function CaseStudy({ project, className = "" }) {
  return (
    <dl className={`space-y-3 text-sm leading-relaxed ${className}`}>
      <div>
        <dt className="font-display text-[10px] tracking-[0.3em] uppercase text-comet">Problem</dt>
        <dd className="mt-1 text-gray-300">{project.problem}</dd>
      </div>
      <div>
        <dt className="font-display text-[10px] tracking-[0.3em] uppercase text-comet">What I built</dt>
        <dd className="mt-1 text-gray-300">{project.built}</dd>
      </div>
    </dl>
  );
}

function Tags({ tags }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-comet/10 text-stardust border border-comet/30">
          {tag}
        </span>
      ))}
    </div>
  );
}

// Wide card for a headline project: cover on one side, case study on the other.
function FeaturedCard({ project, index, onOpen }) {
  const flip = index % 2 === 1;
  return (
    <motion.article
      className="glass glass-hover overflow-hidden grid md:grid-cols-5"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <button
        onClick={onOpen}
        aria-label={`View details for ${project.title}`}
        className={`group relative md:col-span-2 min-h-[13rem] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-comet ${
          flip ? "md:order-2" : ""
        }`}
      >
        <Cover project={project} className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-space-950/70 px-3 py-1 font-display text-[10px] tracking-[0.25em] uppercase text-stardust">
          {project.label}
        </span>
      </button>
      <div className="md:col-span-3 p-6 md:p-8 flex flex-col">
        <h3 className="font-display text-xl md:text-2xl font-bold text-white">{project.title}</h3>
        {project.impact && <Impact text={project.impact} className="mt-3" />}
        <CaseStudy project={project} className="mt-5" />
        <div className="mt-5">
          <Tags tags={project.tags} />
        </div>
        <div className="mt-6 flex items-center justify-between">
          <ProjectLinks project={project} />
          <button
            onClick={onOpen}
            className="font-display text-[10px] tracking-[0.25em] uppercase text-gray-400 hover:text-white"
          >
            Details →
          </button>
        </div>
      </div>
    </motion.article>
  );
}

// Card that tilts toward the cursor with a holographic sheen following it.
function HoloCard({ project, onOpen }) {
  const reduce = useReducedMotionPref();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 200, damping: 20 });
  const sheenX = useTransform(px, (v) => `${v * 100}%`);
  const sheenY = useTransform(py, (v) => `${v * 100}%`);
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${sheenX} ${sheenY}, rgba(168,199,217,0.18), rgba(139,92,246,0.08) 35%, transparent 60%)`;

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
      onClick={onOpen}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onOpen())}
      onPointerMove={reduce ? undefined : onMove}
      onPointerLeave={onLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      className="relative h-full glass glass-hover overflow-hidden flex flex-col cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-comet"
    >
      <motion.div className="pointer-events-none absolute inset-0 z-10" style={{ background: sheen }} />
      <Cover project={project} className="w-full h-48 border-b border-white/10" />
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-stardust mb-2">{project.title}</h3>
        {project.impact && <Impact text={project.impact} className="mb-3" />}
        <p className="text-gray-300 leading-relaxed text-sm mb-4 flex-1 line-clamp-3">{project.desc}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full bg-comet/10 text-stardust border border-comet/30"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="relative z-20 flex items-center justify-between mt-auto">
          <ProjectLinks project={project} onClick={(e) => e.stopPropagation()} />
          <span className="font-display text-[10px] tracking-[0.25em] uppercase text-gray-500">Details →</span>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      getLenis()?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-space-950/75 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        data-lenis-prevent
        aria-modal="true"
        aria-label={project.title}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass !bg-space-900/90 shadow-[0_0_60px_rgba(139,92,246,0.35)]"
        initial={{ opacity: 0, scale: 0.85, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-space-950/70 text-stardust hover:text-white flex items-center justify-center"
        >
          <FiX />
        </button>
        <Cover project={project} className="w-full h-64" />
        <div className="p-6 md:p-8">
          <p className="font-display text-[10px] tracking-[0.35em] uppercase text-comet">
            {project.category}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-white">{project.title}</h3>
          {project.impact && <Impact text={project.impact} className="mt-4" />}
          {project.problem ? (
            <CaseStudy project={project} className="mt-5" />
          ) : (
            <p className="mt-4 text-gray-300 leading-relaxed">{project.desc}</p>
          )}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-full bg-comet/10 text-stardust border border-comet/30"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-6">
            <ProjectLinks project={project} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <SectionShell id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Projects" />

        <div className="mt-8 space-y-8">
          {featured.map((project, i) => (
            <FeaturedCard key={project.title} project={project} index={i} onOpen={() => setSelected(project)} />
          ))}
        </div>

        <h3 className="mt-16 font-display text-xs tracking-[0.3em] uppercase text-comet">Other projects</h3>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {others.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
            >
              <HoloCard project={project} onOpen={() => setSelected(project)} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Portalled so the section's flight transform doesn't trap the fixed overlay */}
      {createPortal(
        <AnimatePresence>
          {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
        </AnimatePresence>,
        document.body
      )}
    </SectionShell>
  );
}

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { socials } from "../data/portfolio";

export default function Footer() {
  const link = "text-stardust hover:text-white transition";
  return (
    <footer className="bg-space-950/70 backdrop-blur-md text-stardust border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm">© 2026 Chen Jie Hui. Built with React, Three.js, Tailwind CSS &amp; Framer Motion.</p>
          <p className="mt-1 text-[11px] text-gray-500">
            Planet textures:{" "}
            <a
              href="https://www.solarsystemscope.com/textures/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-stardust underline-offset-2 hover:underline"
            >
              Solar System Scope
            </a>{" "}
            (CC BY 4.0), NASA Scientific Visualization Studio (Moon) and the three.js examples.
          </p>
        </div>
        <div className="flex items-center gap-5 text-xl">
          <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={link}>
            <FaGithub />
          </a>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={link}>
            <FaLinkedin />
          </a>
          <a href={`mailto:${socials.email}`} aria-label="Email" className={link}>
            <FiMail />
          </a>
        </div>
      </div>
    </footer>
  );
}

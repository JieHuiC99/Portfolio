import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { socials } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#2A2A2A] to-[#385E75] text-[#A8C7D9] shadow-inner border-t border-[#385E75]/40">
      <div className="mx-auto max-w-6xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm">© 2026 Chen Jie Hui. Built with React &amp; Tailwind CSS.</p>
        <div className="flex items-center gap-5 text-xl">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-white transition"
          >
            <FaGithub />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-white transition"
          >
            <FaLinkedin />
          </a>
          <a
            href={`mailto:${socials.email}`}
            aria-label="Email"
            className="hover:text-white transition"
          >
            <FiMail />
          </a>
        </div>
      </div>
    </footer>
  );
}

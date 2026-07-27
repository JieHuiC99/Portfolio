import { motion } from "framer-motion";
import { FiDownload, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { hero, socials } from "../data/portfolio";

export default function Hero() {
  return (
    <header
      id="top"
      className="bg-gradient-to-r from-[#385E75] to-[#2A2A2A] text-white py-16 md:py-20 px-6 shadow-lg"
    >
      <div className="mx-auto max-w-6xl flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        <motion.div
          className="text-center md:text-left max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide drop-shadow-lg">
            {hero.name}
          </h1>
          <p className="mt-3 text-lg md:text-xl text-[#A8C7D9] leading-snug">
            {hero.title}
          </p>
          <p className="mt-5 text-gray-300 leading-relaxed">{hero.blurb}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4">
            <a
              href={hero.resumeUrl}
              download
              className="inline-flex items-center gap-2 bg-[#5FA8D3] hover:bg-[#4A93BE] text-[#101010] font-semibold px-5 py-2.5 rounded-full transition shadow-md"
            >
              <FiDownload /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[#A8C7D9]/50 hover:border-[#A8C7D9] text-[#A8C7D9] font-semibold px-5 py-2.5 rounded-full transition"
            >
              <FiMail /> Get In Touch
            </a>
          </div>

          <div className="mt-6 flex items-center justify-center md:justify-start gap-5 text-2xl text-[#A8C7D9]">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-[#5FA8D3] transition"
            >
              <FaGithub />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#5FA8D3] transition"
            >
              <FaLinkedin />
            </a>
            <a
              href={`mailto:${socials.email}`}
              aria-label="Email"
              className="hover:text-[#5FA8D3] transition"
            >
              <FiMail />
            </a>
          </div>
        </motion.div>

        <motion.img
          src={hero.photo}
          alt={hero.name}
          className="w-40 h-40 md:w-56 md:h-56 rounded-full object-cover border-4 border-[#5FA8D3] shadow-lg shrink-0"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{
            scale: 1.06,
            boxShadow: "0 0 25px rgba(95,168,211,0.6)",
          }}
        />
      </div>
    </header>
  );
}

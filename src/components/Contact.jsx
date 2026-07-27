import { FiMail, FiMapPin } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { hero, socials } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-16 text-center">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-semibold border-b-2 border-[#385E75] inline-block pb-2">
          Contact
        </h2>

        <p className="mt-6 text-lg text-gray-300">
          Open to internship and graduate opportunities — feel free to reach out.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 text-lg text-[#D9E6ED]">
          <a
            href={`mailto:${socials.email}`}
            className="flex items-center gap-3 text-[#A8C7D9] hover:text-[#5FA8D3] transition"
          >
            <FiMail /> {socials.email}
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#A8C7D9] hover:text-[#5FA8D3] transition"
          >
            <FaLinkedin /> linkedin.com/in/jie-hui-chen-8b51132b0
          </a>
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#A8C7D9] hover:text-[#5FA8D3] transition"
          >
            <FaGithub /> github.com/JieHuiC99
          </a>
          <p className="flex items-center gap-3 text-gray-400 text-base mt-2">
            <FiMapPin /> {hero.location}
          </p>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { FiMail, FiMapPin } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaSatelliteDish } from "react-icons/fa";
import { hero, socials } from "../data/portfolio";
import SectionShell from "./space/SectionShell";
import SectionHeading from "./space/SectionHeading";
import CopyEmailButton from "./ui/CopyEmailButton";
import ResumeButton from "./ui/ResumeButton";

const displayUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const CHANNELS = [
  { href: `mailto:${socials.email}`, Icon: FiMail, label: socials.email },
  { href: socials.linkedin, Icon: FaLinkedin, label: displayUrl(socials.linkedin), external: true },
  { href: socials.github, Icon: FaGithub, label: displayUrl(socials.github), external: true },
];

export default function Contact() {
  return (
    <SectionShell id="contact" className="px-6 py-24 min-h-[80vh] flex items-center">
      <div className="mx-auto max-w-3xl text-center">
        <SectionHeading title="Contact" center />

        {/* Radar dish pinging outward */}
        <div className="relative mx-auto mt-12 w-28 h-28 flex items-center justify-center">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute inset-0 rounded-full border border-comet/60 animate-radar-ping"
              style={{ animationDelay: `${i}s` }}
            />
          ))}
          <span className="relative w-20 h-20 rounded-full glass !rounded-full flex items-center justify-center text-3xl text-comet shadow-[0_0_30px_rgba(95,168,211,0.5)]">
            <FaSatelliteDish />
          </span>
        </div>

        <p className="mt-10 text-lg text-gray-300">
          Open to internship and graduate opportunities. Feel free to reach out.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          {CHANNELS.map(({ href, Icon, label, external }, i) => (
            <motion.a
              key={href}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="glass glass-hover !rounded-full w-full max-w-md flex items-center justify-center gap-3 px-6 py-3 text-stardust hover:text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Icon className="text-lg shrink-0" /> <span className="truncate">{label}</span>
            </motion.a>
          ))}
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <CopyEmailButton
              email={socials.email}
              className="inline-flex items-center gap-2 rounded-full border border-comet/40 px-5 py-2 text-sm text-stardust hover:text-white hover:border-comet transition-colors"
            />
            <ResumeButton
              url={hero.resumeUrl}
              className="inline-flex items-center gap-2 rounded-full border border-nebula/50 px-5 py-2 text-sm text-stardust hover:text-white hover:border-nebula transition-colors"
            />
          </div>
          <p className="flex items-center gap-2 text-gray-400 text-sm mt-2">
            <FiMapPin /> {hero.location}
          </p>
        </div>
      </div>
    </SectionShell>
  );
}

import { motion } from "framer-motion";

export default function SectionHeading({ title, center = false }) {
  return (
    <motion.div
      className={center ? "text-center" : ""}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="font-display text-3xl md:text-4xl font-bold text-white">{title}</h2>
      <div
        className={`mt-3 h-px w-28 bg-gradient-to-r from-comet via-nebula to-transparent ${
          center ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
}

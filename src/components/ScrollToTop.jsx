import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaRocket } from "react-icons/fa";
import { triggerWarp } from "./space/flight";
import { scrollToTop } from "../hooks/useSmoothScroll";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const returnToEarth = () => {
    triggerWarp();
    scrollToTop();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={returnToEarth}
          aria-label="Return to top"
          title="Back to top"
          className="fixed bottom-6 right-6 z-30 flex items-center justify-center w-12 h-12 rounded-full
                     bg-gradient-to-br from-comet to-nebula text-white shadow-[0_0_20px_rgba(139,92,246,0.5)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ y: -4, scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <FaRocket className="text-lg -rotate-45" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

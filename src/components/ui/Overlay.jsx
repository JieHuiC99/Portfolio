import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import { getLenis } from "../../hooks/useSmoothScroll";

function Panel({ label, onClose, className, children }) {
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-space-950/85 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        data-lenis-prevent
        className={`relative ${className}`}
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ type: "spring", stiffness: 240, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-space-900 border border-white/15 text-stardust hover:text-white flex items-center justify-center shadow-lg"
        >
          <FiX />
        </button>
        {children}
      </motion.div>
    </motion.div>
  );
}

// Full-screen dialog rendered into <body>, so page transforms (the sections
// slide during flights) can't trap it. Closes on Esc, backdrop click or ✕.
export default function Overlay({ open, onClose, label, className = "", children }) {
  return createPortal(
    <AnimatePresence>
      {open && (
        <Panel label={label} onClose={onClose} className={className}>
          {children}
        </Panel>
      )}
    </AnimatePresence>,
    document.body
  );
}

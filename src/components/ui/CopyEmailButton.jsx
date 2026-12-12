import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck, FiCopy } from "react-icons/fi";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Older browsers / insecure contexts: fall back to a hidden textarea.
    const el = document.createElement("textarea");
    el.value = text;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    document.execCommand("copy");
    el.remove();
  }
}

// One-tap "copy my email" with a confirmation toast, so recruiters don't have
// to open a mail client just to grab the address.
export default function CopyEmailButton({ email, className = "", label = "Copy Email" }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  const onClick = async () => {
    await copyText(email);
    setCopied(true);
  };

  return (
    <>
      <motion.button onClick={onClick} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className={className}>
        {copied ? <FiCheck /> : <FiCopy />} {copied ? "Copied!" : label}
      </motion.button>
      {createPortal(
        <AnimatePresence>
          {copied && (
            <motion.div
              role="status"
              className="fixed bottom-8 left-1/2 z-50 flex items-center gap-2 rounded-full border border-comet/40 bg-space-900/95 px-5 py-2.5 text-sm text-stardust shadow-[0_0_30px_rgba(95,168,211,0.35)]"
              style={{ x: "-50%" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <FiCheck className="text-comet" /> {email} copied to clipboard
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

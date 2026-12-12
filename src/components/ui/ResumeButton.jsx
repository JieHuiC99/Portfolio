import { useState } from "react";
import { motion } from "framer-motion";
import { FiDownload, FiExternalLink, FiFileText } from "react-icons/fi";
import Overlay from "./Overlay";

// Opens the resume in an in-page preview with a download button. Phones get
// the PDF in a new tab instead, since mobile browsers render embedded PDFs poorly.
export default function ResumeButton({ url, className = "" }) {
  const [open, setOpen] = useState(false);

  const onClick = () => {
    if (window.innerWidth < 768) window.open(url, "_blank", "noopener");
    else setOpen(true);
  };

  return (
    <>
      <motion.button onClick={onClick} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className={className}>
        <FiFileText /> View Resume
      </motion.button>
      <Overlay open={open} onClose={() => setOpen(false)} label="Resume preview" className="w-[min(920px,94vw)]">
        <div className="glass !bg-space-900/95 p-3">
          <iframe src={`${url}#view=FitH`} title="Resume" className="w-full h-[78vh] rounded-lg bg-white" />
          <div className="flex flex-wrap items-center justify-end gap-3 pt-3">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-stardust hover:text-white"
            >
              <FiExternalLink /> Open in new tab
            </a>
            <a
              href={url}
              download
              className="inline-flex items-center gap-2 bg-gradient-to-r from-comet to-nebula text-white hover:text-white font-semibold px-5 py-2 rounded-full text-sm"
            >
              <FiDownload /> Download PDF
            </a>
          </div>
        </div>
      </Overlay>
    </>
  );
}

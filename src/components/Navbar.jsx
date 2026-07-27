import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { nav } from "../data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => setOpen(false);

  return (
    <nav className="bg-[#1C1C1C]/80 backdrop-blur-md text-white shadow z-30 sticky top-0 border-b border-[#385E75]/40">
      <div className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between">
        <a href="#top" className="font-bold tracking-wide text-lg text-[#A8C7D9]">
          CJH
        </a>

        {/* Desktop links */}
        <div className="hidden sm:flex gap-8">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`transition text-sm font-medium tracking-wide uppercase ${
                active === item.href.slice(1)
                  ? "text-[#5FA8D3]"
                  : "text-gray-300 hover:text-[#5FA8D3]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="sm:hidden text-2xl text-[#A8C7D9]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="sm:hidden overflow-hidden border-t border-[#385E75]/40 bg-[#1C1C1C]/95"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`text-sm font-medium tracking-wide uppercase ${
                    active === item.href.slice(1)
                      ? "text-[#5FA8D3]"
                      : "text-gray-300 hover:text-[#5FA8D3]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

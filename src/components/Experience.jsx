import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FaBriefcase,
  FaUsers,
  FaTrophy,
  FaGraduationCap,
  FaHandshake,
  FaUserFriends,
  FaRocket,
  FaPalette,
  FaBullhorn,
  FaComments,
} from "react-icons/fa";
import { FiChevronLeft, FiChevronRight, FiMaximize2 } from "react-icons/fi";
import { experience } from "../data/portfolio";
import Overlay from "./ui/Overlay";
import SectionShell from "./space/SectionShell";
import SectionHeading from "./space/SectionHeading";

const ICONS = {
  briefcase: FaBriefcase,
  users: FaUsers,
  trophy: FaTrophy,
  graduation: FaGraduationCap,
  handshake: FaHandshake,
  team: FaUserFriends,
  rocket: FaRocket,
  design: FaPalette,
  voice: FaComments,
  megaphone: FaBullhorn,
};

// Shows the whole image (certificates included) without cropping: the photo
// sits at its natural shape on top of a blurred copy that fills the frame.
function ExperienceImage({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label={`Enlarge image for ${item.role}`}
        className="group relative mt-4 block w-full h-40 overflow-hidden rounded-xl border border-white/10 bg-space-950 cursor-zoom-in shrink-0"
      >
        <img
          src={item.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-50"
        />
        <img
          src={item.image}
          alt={item.role}
          loading="lazy"
          className="relative w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-space-950/80 px-2.5 py-1 text-[11px] text-stardust opacity-0 group-hover:opacity-100 transition-opacity">
          <FiMaximize2 /> View full
        </span>
      </button>
      <Overlay open={open} onClose={() => setOpen(false)} label={item.role} className="max-w-5xl w-full">
        <img
          src={item.image}
          alt={item.role}
          className="w-full max-h-[85vh] object-contain rounded-xl border border-white/10 bg-space-950"
        />
      </Overlay>
    </>
  );
}

function ExperienceCard({ item, reached }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = ICONS[item.icon] ?? FaBriefcase;
  return (
    <article
      className={`glass p-5 w-[82vw] sm:w-[360px] md:w-[380px] shrink-0 snap-start flex flex-col transition-[border-color,box-shadow] duration-500 ${
        reached ? "border-comet/60 shadow-[0_0_30px_rgba(95,168,211,0.25)]" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center border transition-colors duration-500 ${
            reached ? "bg-comet/20 border-comet text-white" : "bg-comet/5 border-comet/30 text-comet"
          }`}
        >
          <Icon />
        </span>
        <div className="min-w-0">
          <p className="font-display text-[10px] tracking-[0.2em] uppercase text-gray-400">{item.date}</p>
          <h3 className="mt-0.5 text-base font-bold text-white leading-snug">{item.role}</h3>
          <p className="text-xs text-comet font-medium">{item.org}</p>
        </div>
      </div>
      {item.image && <ExperienceImage item={item} />}
      {item.highlights ? (
        <ul className="mt-4 space-y-1.5 text-sm text-gray-300 leading-relaxed">
          {(expanded ? item.highlights : item.highlights.slice(0, 3)).map((h) => (
            <li key={h} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-comet shadow-[0_0_6px_rgba(95,168,211,0.9)]" />
              {h}
            </li>
          ))}
        </ul>
      ) : (
        <p className={`mt-4 text-gray-300 leading-relaxed text-sm ${expanded ? "" : "line-clamp-4"}`}>{item.description}</p>
      )}
      {(item.highlights ? item.highlights.length > 3 : item.description.length > 180) && (
        <button onClick={() => setExpanded((v) => !v)} className="mt-2 self-start text-xs font-medium text-comet hover:text-stardust">
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </article>
  );
}

// The rail above the cards: one node per entry and a rocket that travels along
// it as you browse. Nodes are buttons that jump straight to that entry, and
// entries light up as the rocket passes them.
function RocketRail({ progress, reachedCount, onJump }) {
  const left = useTransform(progress, (p) => `${p * 100}%`);
  return (
    <div className="relative mx-auto max-w-6xl px-6 h-10">
      <div className="absolute left-6 right-6 top-1/2 h-px bg-white/10" />
      <motion.div
        className="absolute left-6 right-6 top-1/2 h-0.5 -mt-px origin-left bg-gradient-to-r from-comet via-nebula to-aurora shadow-[0_0_10px_rgba(139,92,246,0.8)]"
        style={{ scaleX: progress }}
      />
      <div className="absolute left-6 right-6 top-1/2">
        {experience.map((item, i) => (
          <button
            key={item.id}
            onClick={() => onJump(i)}
            aria-label={`Go to ${item.role}`}
            title={item.role}
            className="absolute -translate-x-1/2 -translate-y-1/2 p-2 group"
            style={{ left: `${(i / (experience.length - 1)) * 100}%` }}
          >
            <span
              className={`block w-2.5 h-2.5 rounded-full transition-all duration-500 group-hover:scale-150 ${
                i < reachedCount ? "bg-comet shadow-[0_0_8px_rgba(95,168,211,0.9)]" : "bg-white/25 group-hover:bg-white/60"
              }`}
            />
          </button>
        ))}
        <motion.span className="absolute top-0 pointer-events-none" style={{ left }}>
          <span className="block -translate-x-1/2 -translate-y-1/2 text-white text-lg drop-shadow-[0_0_8px_rgba(232,121,249,0.9)]">
            <FaRocket className="rotate-45" />
          </span>
        </motion.span>
      </div>
    </div>
  );
}

// A normal-height section: scrolling the page goes straight past it. The
// entries sit in a sideways row you can browse with the arrow buttons, the
// rail dots, dragging/swiping, trackpad sideways scroll or the arrow keys.
export default function Experience() {
  const row = useRef(null);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const { scrollXProgress } = useScroll({ container: row });
  const count = experience.length;

  const cards = () => [...row.current.querySelectorAll("article")];
  // Scroll position that brings card i to the row's left edge (same spot as card 0 at rest).
  const leftOf = (list, i) => list[i].offsetLeft - list[0].offsetLeft;
  const goTo = (i) => {
    const list = cards();
    row.current.scrollTo({ left: leftOf(list, Math.max(0, Math.min(count - 1, i))), behavior: "smooth" });
  };

  const onScroll = () => {
    const el = row.current;
    const list = cards();
    let nearest = 0;
    list.forEach((_, i) => {
      if (Math.abs(leftOf(list, i) - el.scrollLeft) < Math.abs(leftOf(list, nearest) - el.scrollLeft)) nearest = i;
    });
    // At the far right the last cards can't reach the left edge; count them as reached.
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
    setActive(atEnd ? count - 1 : nearest);
    setEdges({ start: el.scrollLeft <= 4, end: atEnd });
  };

  useEffect(() => {
    onScroll();
    window.addEventListener("resize", onScroll);
    return () => window.removeEventListener("resize", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Mouse drag to scroll sideways (touch and trackpads scroll natively).
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { active: true, moved: false, x: e.clientX, left: row.current.scrollLeft };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5 && !d.moved) {
      d.moved = true;
      row.current.classList.add("dragging");
    }
    if (d.moved) row.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    drag.current.active = false;
    row.current.classList.remove("dragging");
  };
  // A drag shouldn't also count as a click on a card's image or button.
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") (e.preventDefault(), goTo(active + 1));
    if (e.key === "ArrowLeft") (e.preventDefault(), goTo(active - 1));
  };

  const arrow =
    "w-10 h-10 rounded-full flex items-center justify-center border border-white/15 bg-space-950/60 text-stardust transition hover:border-comet hover:text-white disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:text-stardust disabled:cursor-default";

  return (
    <SectionShell id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-6 flex flex-wrap items-end justify-between gap-4">
        <SectionHeading title="Experience & Highlights" />
        <div className="flex items-center gap-3">
          <span className="font-display text-xs tracking-[0.2em] text-gray-400 tabular-nums" aria-live="polite">
            {active + 1} / {count}
          </span>
          <button className={arrow} onClick={() => goTo(active - 1)} disabled={edges.start} aria-label="Previous experience">
            <FiChevronLeft />
          </button>
          <button className={arrow} onClick={() => goTo(active + 1)} disabled={edges.end} aria-label="Next experience">
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className="mt-6">
        <RocketRail progress={scrollXProgress} reachedCount={active + 1} onJump={goTo} />
      </div>

      <div
        ref={row}
        tabIndex={0}
        role="region"
        aria-label="Experience entries, scroll sideways"
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        className="mt-4 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 items-stretch outline-none
                   px-6 scroll-pl-6 md:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] md:scroll-pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] cursor-grab [&.dragging]:cursor-grabbing [&.dragging]:snap-none [&.dragging]:scroll-auto
                   [scrollbar-width:thin] focus-visible:ring-2 focus-visible:ring-comet/60"
      >
        {experience.map((item, i) => (
          <ExperienceCard key={item.id} item={item} reached={i <= active} />
        ))}
      </div>
    </SectionShell>
  );
}

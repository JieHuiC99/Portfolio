import useReducedMotionPref from "../../hooks/useReducedMotionPref";
import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]#*+=";

const scramble = (text, revealed) =>
  text
    .split("")
    .map((ch, i) => (i < revealed || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
    .join("");

// Text that resolves out of random characters, like a decoding effect.
export default function DecodeText({ text, className = "", delay = 500 }) {
  const reduce = useReducedMotionPref();
  const [output, setOutput] = useState(() => scramble(text, 0));

  useEffect(() => {
    if (reduce) {
      setOutput(text);
      return;
    }
    let revealed = 0;
    let interval;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        revealed += 1;
        setOutput(scramble(text, revealed));
        if (revealed >= text.length) clearInterval(interval);
      }, 28);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, reduce, delay]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{output}</span>
    </span>
  );
}

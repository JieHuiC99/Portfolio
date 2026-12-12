import useReducedMotionPref from "../../hooks/useReducedMotionPref";
import { motion, useTransform } from "framer-motion";
import { flight } from "./flight";
import { stopFor } from "./scenes";

const offset = (index, f) => Math.max(-1, Math.min(1, index - f));

// Wraps a page section so its content travels with the camera: the incoming
// section glides in from the direction of flight while the outgoing one
// drifts away, in both scroll directions. `stop` lets an extra section ride
// along with an existing camera stop instead of adding a planet to the flight.
export default function SectionShell({ id, stop = id, as: Tag = "section", className = "", children }) {
  const reduce = useReducedMotionPref();
  const { index } = stopFor(stop);

  const x = useTransform(flight, (f) => `${offset(index, f) * 22}vw`);
  const opacity = useTransform(flight, (f) => 1 - Math.abs(offset(index, f)) * 0.75);

  return (
    <Tag id={id} className={className}>
      <motion.div className="w-full" style={reduce ? undefined : { x, opacity }}>
        {children}
      </motion.div>
    </Tag>
  );
}

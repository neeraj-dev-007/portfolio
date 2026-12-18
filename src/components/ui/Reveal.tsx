import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE } from "../../lib/motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  /** Distance in pixels the content rises from. */
  y?: number;
  className?: string;
}

/** Fade-and-rise on first scroll into view. */
export const Reveal = ({ children, delay = 0, y = 24, className }: RevealProps) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: EASE }}
  >
    {children}
  </motion.div>
);

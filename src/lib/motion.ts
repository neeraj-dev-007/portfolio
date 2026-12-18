import { type MotionProps } from "framer-motion";

/** Shared ease-out curve used by every entrance animation. */
export const EASE = [0.21, 0.47, 0.32, 0.98] as const;

/** Fade-and-rise entrance, played on mount. */
export const rise = (delay: number): Pick<MotionProps, "initial" | "animate" | "transition"> => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

import { type HTMLAttributes, type MouseEvent } from "react";
import { cn } from "../../lib/cn";

type GlassCardProps = HTMLAttributes<HTMLDivElement>;

/** Sets the spotlight origin; writes CSS variables directly to avoid re-rendering on every move. */
const trackPointer = (e: MouseEvent<HTMLDivElement>) => {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--x", `${e.clientX - rect.left}px`);
  el.style.setProperty("--y", `${e.clientY - rect.top}px`);
};

/** Glass surface with a cursor-tracking spotlight and lit border. */
export const GlassCard = ({ className, onMouseMove, children, ...rest }: GlassCardProps) => (
  <div
    {...rest}
    onMouseMove={(e) => {
      trackPointer(e);
      onMouseMove?.(e);
    }}
    className={cn("glass spotlight", className)}
  >
    {children}
  </div>
);

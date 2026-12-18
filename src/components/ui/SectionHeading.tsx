import { type ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  /** Two-digit section number shown before the eyebrow, e.g. "01". */
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
}

/** Numbered section heading: "01 / About" eyebrow + title + optional lead. */
export const SectionHeading = ({ index, eyebrow, title, lead }: SectionHeadingProps) => (
  <Reveal className="mb-14 max-w-3xl lg:mb-20">
    <div className="mb-5 flex items-center gap-3">
      <span className="font-mono text-xs text-white/35">{index}</span>
      <span className="h-px w-8 bg-gradient-to-r from-teal-300/80 to-transparent" />
      <span className="eyebrow">{eyebrow}</span>
    </div>
    <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
      {title}
    </h2>
    {lead && <p className="mt-5 text-pretty text-lg leading-relaxed text-white/60">{lead}</p>}
  </Reveal>
);

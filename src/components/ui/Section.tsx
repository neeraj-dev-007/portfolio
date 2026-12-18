import { type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { type SectionId } from "../../types/content";

interface SectionProps {
  id: SectionId;
  children: ReactNode;
  className?: string;
}

export const Section = ({ id, children, className }: SectionProps) => (
  <section id={id} className={cn("relative py-24 lg:py-32", className)}>
    {children}
  </section>
);

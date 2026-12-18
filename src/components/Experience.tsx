import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FiTrendingUp } from "react-icons/fi";
import { EXPERIENCES } from "../constants/content";
import { cn } from "../lib/cn";
import { type ExperienceEntry } from "../types/content";
import { GlassCard, Reveal, Section, SectionHeading } from "./ui";

interface RoleProps {
  exp: ExperienceEntry;
}

const Role = ({ exp }: RoleProps) => (
  <div className="relative grid grid-cols-1 gap-6 pl-10 lg:grid-cols-12 lg:gap-10 lg:pl-16">
    {/* Timeline node */}
    <span aria-hidden="true" className="absolute left-[7px] top-2 flex h-[18px] w-[18px] items-center justify-center lg:left-[23px]">
      {exp.current && <span className="absolute h-full w-full animate-ping rounded-full bg-teal-300/40" />}
      <span
        className={cn(
          "relative h-3 w-3 rounded-full border-2",
          exp.current ? "border-teal-200 bg-teal-300 shadow-[0_0_16px_rgb(94_234_212/0.8)]" : "border-white/40 bg-ink-900",
        )}
      />
    </span>

    {/* Meta */}
    <Reveal className="lg:col-span-4">
      <div className="lg:sticky lg:top-28">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/40">{exp.period}</p>
        <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white">{exp.company}</h3>
        <p className="mt-1 text-lg text-teal-200/90">{exp.role}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {exp.current && <span className="chip border-teal-300/25 bg-teal-300/10 text-teal-200">Current</span>}
          <span className="chip">{exp.client}</span>
        </div>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50">{exp.summary}</p>
      </div>
    </Reveal>

    {/* Highlights */}
    <Reveal delay={0.1} className="lg:col-span-8">
      <GlassCard className="p-6 sm:p-8">
        <ul className="divide-y divide-white/[0.06]">
          {exp.highlights.map((h) => (
            <li
              key={h.lead}
              className="group/item flex flex-col gap-3 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
            >
              <p className="text-pretty leading-relaxed text-white/60">
                <span className="font-medium text-white">{h.lead}</span> {h.text}
              </p>
              {h.metric && (
                <span className="inline-flex max-w-full shrink-0 items-center gap-1.5 self-start rounded-full border border-teal-300/20 bg-teal-300/[0.07] px-3 py-1 font-mono text-[11px] text-teal-200 sm:whitespace-nowrap">
                  <FiTrendingUp aria-hidden="true" className="text-teal-300" />
                  {h.metric}
                </span>
              )}
            </li>
          ))}
        </ul>

        <ul className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.06] pt-6" aria-label={`${exp.company} tech stack`}>
          {exp.stack.map((tech) => (
            <li key={tech} className="rounded-lg bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-white/60">
              {tech}
            </li>
          ))}
        </ul>
      </GlassCard>
    </Reveal>
  </div>
);

const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <Section id="experience">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Where I've been building."
          lead="Two companies, one thread: owning features from idea to production and measuring whether they worked."
        />

        <div ref={ref} className="relative flex flex-col gap-20 lg:gap-28">
          {/* Track + animated fill */}
          <div aria-hidden="true" className="absolute bottom-0 left-[15px] top-2 w-px bg-white/10 lg:left-[31px]" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: fill }}
            className="absolute bottom-0 left-[15px] top-2 w-px origin-top bg-gradient-to-b from-teal-300 via-cyan-300 to-sky-400/0 lg:left-[31px]"
          />
          {EXPERIENCES.map((exp) => (
            <Role key={exp.company} exp={exp} />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Experience;

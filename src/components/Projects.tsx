import { type ReactNode } from "react";
import { type IconType } from "react-icons";
import { FiArrowUpRight } from "react-icons/fi";
import { LuUsers } from "react-icons/lu";
import { SiAppstore, SiGo, SiSnowflake } from "react-icons/si";
import { PROJECTS } from "../constants/content";
import { cn } from "../lib/cn";
import { type LinkedProject, type ListedProject, type Metric as MetricData } from "../types/content";
import BowlBuilder from "./BowlBuilder";
import { ExternalLink, GlassCard, Reveal, Section, SectionHeading } from "./ui";

// --- Card pieces ----------------------------------------------------------
const Tag = ({ children }: { children: ReactNode }) => (
  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal-300/80">{children}</span>
);

const Metric = ({ value, label }: MetricData) => (
  <div>
    <p className="text-gradient text-4xl font-semibold tracking-tight lg:text-5xl">{value}</p>
    <p className="mt-1 text-sm text-white/50">{label}</p>
  </div>
);

const CardLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <ExternalLink
    href={href}
    className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors hover:text-teal-200"
  >
    {children}
    <FiArrowUpRight
      aria-hidden="true"
      className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
    />
  </ExternalLink>
);

const Points = ({ items }: { items: readonly string[] }) => (
  <ul className="mt-6 flex flex-wrap gap-2">
    {items.map((point) => (
      <li key={point} className="chip">
        {point}
      </li>
    ))}
  </ul>
);

// --- Cards ----------------------------------------------------------------
interface FeatureCardProps {
  project: LinkedProject;
  /** Badge in the top-right corner. */
  badge: ReactNode;
}

/** Card with a headline metric and an outbound link. */
const FeatureCard = ({ project, badge }: FeatureCardProps) => (
  <GlassCard className="flex h-full flex-col p-7">
    <div className="flex items-start justify-between">
      <Tag>{project.tag}</Tag>
      {badge}
    </div>
    <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-white/55">{project.body}</p>
    <div className="mt-6">
      <Metric {...project.metric} />
    </div>
    <div className="mt-auto pt-6">
      <CardLink href={project.href}>{project.cta}</CardLink>
    </div>
  </GlassCard>
);

interface WatermarkCardProps {
  project: ListedProject;
  Watermark: IconType;
  /** Tailwind class applied to the watermark on hover, e.g. its brand tint. */
  hoverTint: string;
}

/** Card with a list of points and a large faded logo in the corner. */
const WatermarkCard = ({ project, Watermark, hoverTint }: WatermarkCardProps) => (
  <GlassCard className="group h-full overflow-hidden p-7 sm:p-8">
    <Watermark
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -bottom-6 -right-4 text-[9rem] text-white/[0.03] transition-colors duration-700",
        hoverTint,
      )}
    />
    <Tag>{project.tag}</Tag>
    <h3 className="mt-3 text-xl font-semibold text-white">{project.title}</h3>
    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/55">{project.body}</p>
    <Points items={project.points} />
  </GlassCard>
);

const Projects = () => {
  const { byo, app, catering, ops, data } = PROJECTS;

  return (
    <Section id="work">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          eyebrow="Selected work"
          title="Things I've shipped, and what they did."
          lead="Most of my recent work runs in production for Mezeh Mediterranean Grill. Here's the platform, piece by piece."
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-6 lg:gap-5">
          {/* Build Your Own: hero card */}
          <Reveal className="lg:col-span-4 lg:row-span-2">
            <GlassCard className="grid h-full grid-cols-1 gap-8 p-7 sm:p-9 md:grid-cols-2">
              <div className="flex flex-col">
                <Tag>{byo.tag}</Tag>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{byo.title}</h3>
                <p className="mt-3 text-pretty leading-relaxed text-white/55">{byo.body}</p>
                <div className="mt-8">
                  <Metric {...byo.metric} />
                </div>
                <Points items={byo.points} />
                <div className="mt-auto pt-8">
                  <CardLink href={byo.href}>{byo.cta}</CardLink>
                </div>
              </div>
              <BowlBuilder />
            </GlassCard>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-2">
            <FeatureCard
              project={app}
              badge={
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-lg text-white shadow-lg shadow-sky-500/20">
                  <SiAppstore aria-hidden="true" />
                </span>
              }
            />
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-2">
            <FeatureCard
              project={catering}
              badge={
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-lg text-teal-300">
                  <LuUsers aria-hidden="true" />
                </span>
              }
            />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-3">
            <WatermarkCard project={ops} Watermark={SiGo} hoverTint="group-hover:text-[#00add8]/[0.08]" />
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-3">
            <WatermarkCard project={data} Watermark={SiSnowflake} hoverTint="group-hover:text-[#29b5e8]/[0.08]" />
          </Reveal>
        </div>
      </div>
    </Section>
  );
};

export default Projects;

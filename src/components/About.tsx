import { type IconType } from "react-icons";
import { FiCpu, FiDatabase, FiSmartphone } from "react-icons/fi";
import { LuGraduationCap } from "react-icons/lu";
import aboutImage from "../assets/NeerajAbout.jpg";
import { ABOUT, PROFILE } from "../constants/content";
import { type PillarIcon } from "../types/content";
import { GlassCard, Reveal, Section, SectionHeading } from "./ui";

const PILLAR_ICONS: Record<PillarIcon, IconType> = {
  product: FiSmartphone,
  backend: FiCpu,
  data: FiDatabase,
};

const About = () => {
  const { education: edu } = ABOUT;

  return (
    <Section id="about">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" eyebrow="About" title={ABOUT.heading} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Photo */}
          <Reveal className="lg:col-span-5 lg:row-span-2">
            <GlassCard className="group h-full overflow-hidden p-2">
              <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[1.25rem]">
                <img
                  src={aboutImage}
                  alt={PROFILE.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-[50%_35%] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-lg font-medium text-white">{PROFILE.name}</p>
                  <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.2em] text-teal-300/80">Full-stack · Web · Mobile · Backend</p>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          {/* Story */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <GlassCard className="h-full p-8 lg:p-10">
              <div className="space-y-5 text-pretty text-[1.05rem] leading-relaxed text-white/65">
                {ABOUT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          {/* Education */}
          <Reveal delay={0.15} className="lg:col-span-7">
            <GlassCard className="flex h-full flex-col gap-5 p-8 sm:flex-row sm:items-center lg:p-10">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-xl text-teal-300">
                <LuGraduationCap aria-hidden="true" />
              </span>
              <div className="flex-1">
                <p className="text-lg font-medium text-white">{edu.degree}</p>
                <p className="mt-1 text-sm text-white/55">
                  {edu.school}, {edu.place}
                </p>
              </div>
              <div className="flex gap-2 sm:flex-col sm:items-end">
                <span className="chip font-mono">{edu.years}</span>
                <span className="chip border-teal-300/20 bg-teal-300/[0.06] font-mono text-teal-200">{edu.score}</span>
              </div>
            </GlassCard>
          </Reveal>

          {/* Pillars */}
          {ABOUT.pillars.map((pillar, i) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <Reveal key={pillar.title} delay={0.1 + i * 0.08} className="lg:col-span-4">
                <GlassCard className="group h-full p-7">
                  <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-transparent text-lg text-teal-300 transition-transform duration-500 group-hover:-translate-y-0.5">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-medium text-white">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{pillar.body}</p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default About;

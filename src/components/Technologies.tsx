import { useState } from "react";
import { motion } from "framer-motion";
import { type IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import { LuBoxes, LuBraces, LuDatabase, LuLayers, LuNetwork, LuZap } from "react-icons/lu";
import {
  SiDocker,
  SiExpress,
  SiGo,
  SiJavascript,
  SiMicrosoftazure,
  SiMysql,
  SiNestjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiSnowflake,
  SiSocketdotio,
  SiSpringboot,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { SKILLS, SKILL_CATEGORIES } from "../constants/content";
import { cn } from "../lib/cn";
import { type SkillCategoryId, type SkillIcon } from "../types/content";
import { GlassCard, Reveal, Section, SectionHeading } from "./ui";

interface IconSpec {
  Icon: IconType;
  /** Brand-ish tint so highlighted tiles feel alive, not monochrome. */
  tint: string;
}

const ICONS: Record<SkillIcon, IconSpec> = {
  js: { Icon: SiJavascript, tint: "#f7df1e" },
  ts: { Icon: SiTypescript, tint: "#3178c6" },
  go: { Icon: SiGo, tint: "#00add8" },
  java: { Icon: FaJava, tint: "#f89820" },
  sql: { Icon: LuDatabase, tint: "#5eead4" },
  react: { Icon: SiReact, tint: "#61dafb" },
  vue: { Icon: SiVuedotjs, tint: "#42b883" },
  node: { Icon: SiNodedotjs, tint: "#5fa04e" },
  express: { Icon: SiExpress, tint: "#ffffff" },
  nest: { Icon: SiNestjs, tint: "#e0234e" },
  spring: { Icon: SiSpringboot, tint: "#6db33f" },
  gin: { Icon: LuZap, tint: "#00add8" },
  rest: { Icon: LuBraces, tint: "#a5b4fc" },
  grpc: { Icon: LuNetwork, tint: "#4fd1c5" },
  ws: { Icon: SiSocketdotio, tint: "#ffffff" },
  micro: { Icon: LuBoxes, tint: "#7dd3fc" },
  mysql: { Icon: SiMysql, tint: "#4479a1" },
  postgres: { Icon: SiPostgresql, tint: "#6b9bd1" },
  redis: { Icon: SiRedis, tint: "#ff4438" },
  bull: { Icon: LuLayers, tint: "#fb7185" },
  snowflake: { Icon: SiSnowflake, tint: "#29b5e8" },
  azure: { Icon: SiMicrosoftazure, tint: "#0089d6" },
  docker: { Icon: SiDocker, tint: "#2496ed" },
};

// Content is static, so count once at module load rather than on every render.
const CATEGORY_COUNTS = Object.fromEntries(
  SKILL_CATEGORIES.map((cat) => [cat.id, SKILLS.filter((s) => s.cats.includes(cat.id)).length]),
) as Record<SkillCategoryId, number>;

const Technologies = () => {
  const [hovered, setHovered] = useState<SkillCategoryId | null>(null);
  const [pinned, setPinned] = useState<SkillCategoryId | null>(null); // tap-to-pin for touch devices
  const active = hovered ?? pinned;

  return (
    <Section id="skills">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="The toolbox I reach for."
          lead="Hover or tap a category to see where each tool fits. Most of my work sits where these overlap."
        />

        {/* Categories */}
        <Reveal className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {SKILL_CATEGORIES.map((cat, i) => {
            const isActive = active === cat.id;
            const clearHover = () => {
              setHovered(null);
            };
            const showHover = () => {
              setHovered(cat.id);
            };
            return (
              <button
                key={cat.id}
                type="button"
                onMouseEnter={showHover}
                onMouseLeave={clearHover}
                onFocus={showHover}
                onBlur={clearHover}
                onClick={() => {
                  setPinned((p) => (p === cat.id ? null : cat.id));
                }}
                aria-pressed={pinned === cat.id}
                className={cn(
                  "glass group relative overflow-hidden rounded-2xl p-5 text-left transition-all duration-300 lg:p-6",
                  isActive ? "border-teal-300/40 bg-teal-300/[0.06]" : "hover:border-white/15",
                )}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span aria-hidden="true" className="font-mono text-[11px] text-white/35">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 font-mono text-[11px] transition-colors",
                      isActive ? "bg-teal-300 text-ink-950" : "bg-white/[0.06] text-white/50",
                    )}
                  >
                    {CATEGORY_COUNTS[cat.id]}
                    <span className="sr-only"> skills</span>
                  </span>
                </div>
                <h3 className={cn("font-medium transition-colors", isActive ? "text-white" : "text-white/85")}>
                  {cat.label}
                </h3>
                <p className="mt-1 text-xs text-white/45 lg:text-sm">{cat.blurb}</p>
                {isActive && (
                  <motion.span
                    layoutId="cat-underline"
                    className="absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-teal-300 to-transparent"
                  />
                )}
              </button>
            );
          })}
        </Reveal>

        {/* Tiles */}
        <Reveal delay={0.1}>
          <GlassCard className="p-3 sm:p-4">
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
              {SKILLS.map((skill) => {
                const { Icon, tint } = ICONS[skill.icon];
                const lit = active !== null && skill.cats.includes(active);
                const dim = active !== null && !lit;
                return (
                  <li
                    key={skill.name}
                    className={cn(
                      "group/tile relative flex flex-col items-center justify-center gap-2.5 rounded-2xl border px-2 py-5 text-center transition-all duration-300",
                      lit ? "border-white/15 bg-white/[0.07]" : "border-transparent hover:border-white/10 hover:bg-white/[0.04]",
                      dim ? "opacity-25 saturate-0" : "opacity-100",
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className="text-[1.65rem] text-white/55 transition-all duration-300 group-hover/tile:scale-110 group-hover/tile:text-white/90"
                      style={
                        lit
                          ? { color: tint, filter: `drop-shadow(0 0 14px ${tint}66)` }
                          : undefined
                      }
                    />
                    <span
                      className={cn(
                        "text-xs font-medium transition-colors sm:text-[0.8rem]",
                        lit ? "text-white" : "text-white/60 group-hover/tile:text-white/90",
                      )}
                    >
                      {skill.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  );
};

export default Technologies;

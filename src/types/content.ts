// Shapes for everything in constants/content.ts. Icon and category keys are
// string unions so the lookup tables in the components stay exhaustive.

export interface Profile {
  name: string;
  firstName: string;
  role: string;
  current: { title: string; company: string };
  resume: string;
}

export interface Links {
  email: string;
  phone: string;
  phoneHref: string;
  linkedin: string;
  github: string;
  website: string;
  appStore: string;
  webOrdering: string;
  catering: string;
}

export type SectionId = "about" | "skills" | "experience" | "work" | "contact";

export interface NavItem {
  name: string;
  id: SectionId;
}

export interface Metric {
  value: string;
  label: string;
}

export type PillarIcon = "product" | "backend" | "data";

export interface Pillar {
  title: string;
  body: string;
  icon: PillarIcon;
}

export interface Education {
  degree: string;
  school: string;
  place: string;
  years: string;
  score: string;
}

export interface AboutContent {
  heading: string;
  paragraphs: readonly string[];
  pillars: readonly Pillar[];
  education: Education;
}

export type SkillCategoryId = "languages" | "frontend" | "backend" | "data";

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  blurb: string;
}

export type SkillIcon =
  | "js"
  | "ts"
  | "go"
  | "java"
  | "sql"
  | "react"
  | "vue"
  | "node"
  | "express"
  | "nest"
  | "spring"
  | "gin"
  | "rest"
  | "grpc"
  | "ws"
  | "micro"
  | "mysql"
  | "postgres"
  | "redis"
  | "bull"
  | "snowflake"
  | "azure"
  | "docker";

export interface Skill {
  name: string;
  icon: SkillIcon;
  cats: readonly SkillCategoryId[];
}

export interface Highlight {
  lead: string;
  text: string;
  metric?: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  start: string;
  current?: boolean;
  client: string;
  summary: string;
  highlights: readonly Highlight[];
  stack: readonly string[];
}

interface ProjectBase {
  tag: string;
  title: string;
  body: string;
}

/** A project card with a headline number and an outbound link. */
export interface LinkedProject extends ProjectBase {
  metric: Metric;
  href: string;
  cta: string;
  points?: readonly string[];
}

/** A project card described by a short list of points, without a link. */
export interface ListedProject extends ProjectBase {
  points: readonly string[];
}

export interface ProjectsContent {
  byo: LinkedProject & { points: readonly string[] };
  app: LinkedProject;
  catering: LinkedProject;
  ops: ListedProject;
  data: ListedProject;
}

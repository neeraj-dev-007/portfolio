// ---------------------------------------------------------------------------
// Site content. Everything copy-related lives here so the components stay
// presentational. Keep this in sync with the resume (public/resume.pdf).
// ---------------------------------------------------------------------------

import type {
  AboutContent,
  ExperienceEntry,
  Links,
  Metric,
  NavItem,
  Profile,
  ProjectsContent,
  Skill,
  SkillCategory,
} from "../types/content";

export const PROFILE: Profile = {
  name: "Neeraj Sangwan",
  firstName: "Neeraj",
  role: "Full-stack Software Engineer",
  current: { title: "Founding Engineer", company: "Turinix" },
  resume: "/resume.pdf",
};

export const LINKS: Links = {
  email: "sangwan.neeraj2022@gmail.com",
  phone: "+91 85869 97581",
  phoneHref: "tel:+918586997581",
  linkedin: "https://www.linkedin.com/in/neeraj-sangwan-3712201aa/",
  github: "https://github.com/neeraj-dev-007",
  website: "https://neerajsangwan.com",
  appStore: "https://apps.apple.com/us/app/mezeh-mediterranean-grill/id6747373231",
  webOrdering: "https://mezeh.com/",
  catering: "https://catering.mezeh.com/",
};

export const NAV_ITEMS: readonly NavItem[] = [
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Work", id: "work" },
  { name: "Contact", id: "contact" },
];

export const HERO = {
  intro:
    "Full-stack engineer with 4+ years across web, mobile and backend. As founding engineer at Turinix I lead the apps that run online ordering for Mezeh Mediterranean Grill, a fast-growing US restaurant chain.",
};

export const METRICS: readonly Metric[] = [
  { value: "4+", label: "years shipping software" },
  { value: "50K+", label: "orders processed monthly" },
  { value: "$1M+", label: "monthly revenue on platforms I built" },
  { value: "4.8★", label: "App Store rating" },
];

export const ABOUT: AboutContent = {
  heading: "An engineer who cares about the numbers.",
  paragraphs: [
    "I started at Zenon writing Spring Boot services and data pipelines for US enterprise clients: a master data platform, a Snowflake warehouse and analytics that put purchasing patterns in front of decision makers. That's where I learned to respect data models and the unglamorous parts that keep systems honest.",
    "In 2024 I joined Turinix as a founding engineer and helped Mezeh move off white-label apps and onto a stack we built ourselves: a React Native app, web ordering, catering and Go services for store teams. Owning the whole loop, from API design to the App Store listing, is the work I enjoy most.",
  ],
  pillars: [
    {
      title: "Product engineering",
      body: "Customer-facing flows in React Native, React and Vue, built for conversion rather than just to work.",
      icon: "product",
    },
    {
      title: "Backend & real-time",
      body: "Node, NestJS, Go and Spring Boot services: payments, queues, WebSockets and scheduled work.",
      icon: "backend",
    },
    {
      title: "Data & analytics",
      body: "SQL modelling, Snowflake warehouses and dashboards that change how a business decides.",
      icon: "data",
    },
  ],
  education: {
    degree: "B.Tech, Computer Engineering",
    school: "J.C. Bose University of Science & Technology, YMCA",
    place: "Faridabad",
    years: "2018 – 2022",
    score: "8.51 CGPA",
  },
};

// Skill categories mirror the resume's grouping.
export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  { id: "languages", label: "Languages", blurb: "What I think in" },
  { id: "frontend", label: "Frontend & Mobile", blurb: "Interfaces people tap" },
  { id: "backend", label: "Backend", blurb: "Services, APIs & real-time" },
  { id: "data", label: "Data & Infra", blurb: "Storage, queues & deploys" },
];

// `icon` keys are resolved in components/Technologies.tsx
export const SKILLS: readonly Skill[] = [
  { name: "JavaScript", icon: "js", cats: ["languages"] },
  { name: "TypeScript", icon: "ts", cats: ["languages", "frontend", "backend"] },
  { name: "Go", icon: "go", cats: ["languages", "backend"] },
  { name: "Java", icon: "java", cats: ["languages", "backend"] },
  { name: "SQL", icon: "sql", cats: ["languages", "data"] },
  { name: "React Native", icon: "react", cats: ["frontend"] },
  { name: "React", icon: "react", cats: ["frontend"] },
  { name: "Vue.js", icon: "vue", cats: ["frontend"] },
  { name: "Node.js", icon: "node", cats: ["backend"] },
  { name: "Express", icon: "express", cats: ["backend"] },
  { name: "NestJS", icon: "nest", cats: ["backend"] },
  { name: "Spring Boot", icon: "spring", cats: ["backend"] },
  { name: "Gin", icon: "gin", cats: ["backend"] },
  { name: "REST", icon: "rest", cats: ["backend"] },
  { name: "gRPC", icon: "grpc", cats: ["backend"] },
  { name: "WebSockets", icon: "ws", cats: ["backend"] },
  { name: "Microservices", icon: "micro", cats: ["backend"] },
  { name: "MySQL", icon: "mysql", cats: ["data"] },
  { name: "PostgreSQL", icon: "postgres", cats: ["data"] },
  { name: "Redis", icon: "redis", cats: ["data"] },
  { name: "Bull", icon: "bull", cats: ["data", "backend"] },
  { name: "Snowflake", icon: "snowflake", cats: ["data"] },
  { name: "Azure", icon: "azure", cats: ["data"] },
  { name: "Docker", icon: "docker", cats: ["data"] },
];

export const EXPERIENCES: readonly ExperienceEntry[] = [
  {
    company: "Turinix",
    role: "Founding Engineer",
    period: "May 2024 – Present",
    start: "2024",
    current: true,
    client: "Building for Mezeh Mediterranean Grill",
    summary:
      "Part of the founding team. I own the customer-facing ordering stack and the internal tools store teams use every day.",
    highlights: [
      {
        lead: "Went first-party.",
        text: "Shipped the Mezeh mobile app, web ordering and catering platforms to replace white-label apps.",
        metric: "25% → 33% first-party orders in 2 months",
      },
      {
        lead: "“Build Your Own” ordering.",
        text: "Full meal customisation with a live nutrition breakdown. It's the flow behind most of the chain's revenue.",
        metric: "~70% of sales · $9M+/yr",
      },
      {
        lead: "Group Ordering, rebuilt.",
        text: "Real-time cart updates, auto-payment and email nudges took group orders from abandoned to finished.",
        metric: "2× completion · 25% → 50%",
      },
      {
        lead: "Ordering & payments in-app,",
        text: "with live order tracking and push notifications from checkout to pickup.",
      },
      {
        lead: "Corporate Catering.",
        text: "Scheduled orders, reminders, automated payments, cart management and invoicing for office clients.",
      },
      {
        lead: "Go microservices",
        text: "behind the sales dashboards, catering calendars and order invoicing that store teams run on.",
      },
    ],
    stack: ["React Native", "TypeScript", "React", "Vue.js", "Node.js", "Go", "WebSockets", "Bull", "Redis", "Docker"],
  },
  {
    company: "Zenon",
    role: "Software Engineer II",
    period: "Jan 2022 – Apr 2024",
    start: "2022",
    client: "Enterprise & analytics clients in the US",
    summary:
      "Joined straight out of university and worked across backend, data engineering and BI for US clients.",
    highlights: [
      {
        lead: "Master Data Management.",
        text: "Built six core modules of a multi-tenant B2B MDM platform, covering data quality, match & merge, trust rules and stewardship.",
      },
      {
        lead: "Snowflake warehouse",
        text: "for a US health-insurance aggregator, turning CRM and digital-marketing data into dimensional and reporting models.",
      },
      {
        lead: "Spend analytics.",
        text: "Tableau dashboards that flagged potential purchase-order splitting across APAC offices for a global supply-chain company.",
        metric: "Millions in spend made visible",
      },
      {
        lead: "Hiring & Recruitment Portal.",
        text: "Designed and built the Spring Boot backend.",
      },
    ],
    stack: ["Java", "Spring Boot", "MySQL", "Snowflake", "SQL", "Tableau", "Docker"],
  },
];

export const PROJECTS: ProjectsContent = {
  byo: {
    tag: "Web + App · Ordering",
    title: "Build Your Own",
    body: "The customisation flow at the heart of Mezeh ordering: every base, protein and topping, priced and tallied for nutrition live as you build.",
    metric: { value: "~70%", label: "of total sales · $9M+ a year" },
    points: ["Full customisation", "Live nutrition", "Web, iOS & Android"],
    href: LINKS.webOrdering,
    cta: "Order on mezeh.com",
  },
  app: {
    tag: "iOS & Android",
    title: "Mezeh mobile app",
    body: "First-party React Native app with ordering, payments, live tracking and push notifications.",
    metric: { value: "4.8★", label: "on the App Store" },
    href: LINKS.appStore,
    cta: "View on App Store",
  },
  catering: {
    tag: "B2B · Real-time",
    title: "Catering & Group Ordering",
    body: "Scheduled corporate orders, shared carts that update live, auto-payment and invoicing.",
    metric: { value: "2×", label: "group-order completion" },
    href: LINKS.catering,
    cta: "Visit catering",
  },
  ops: {
    tag: "Internal · Go",
    title: "Store operations services",
    body: "Go microservices powering sales dashboards, catering calendars and order invoicing for every location.",
    points: ["Sales dashboards", "Catering calendars", "Order invoicing"],
  },
  data: {
    tag: "Zenon · Data",
    title: "Warehouses & analytics",
    body: "A Snowflake warehouse for a health-insurance aggregator, plus spend analytics that surfaced PO splitting for a supply-chain giant.",
    points: ["Snowflake", "Dimensional models", "Tableau"],
  },
};

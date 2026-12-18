import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { SiAppstore } from "react-icons/si";
import portrait from "../assets/NeerajPortrait.jpg";
import { HERO, LINKS, METRICS, PROFILE } from "../constants/content";
import { cn } from "../lib/cn";
import { EASE, rise } from "../lib/motion";
import { ExternalLink } from "./ui";

const Hero = () => (
  <section id="top" className="relative flex min-h-[100svh] items-center pb-16 pt-32 lg:pt-28">
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
      {/* Copy */}
      <div className="lg:col-span-7">
        <motion.a
          {...rise(0)}
          href="#experience"
          className="group mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-sm text-white/70 backdrop-blur-md transition-colors hover:border-teal-300/30 hover:text-white"
        >
          <span aria-hidden="true" className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-300 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-300" />
          </span>
          {PROFILE.current.title} at <span className="font-medium text-white">{PROFILE.current.company}</span>
          <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
        </motion.a>

        <motion.p {...rise(0.08)} className="mb-4 font-mono text-sm text-teal-300/90">
          Hi, I&apos;m {PROFILE.firstName}.
        </motion.p>

        <motion.h1
          {...rise(0.14)}
          className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]"
        >
          I build products end to end, from first commit to{" "}
          <span className="text-gradient-accent">50K+ orders a month.</span>
        </motion.h1>

        <motion.p {...rise(0.22)} className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/60">
          {HERO.intro}
        </motion.p>

        <motion.div {...rise(0.3)} className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#work" className="btn-primary">
            See my work <FiArrowRight aria-hidden="true" />
          </a>
          <a href={`mailto:${LINKS.email}?subject=Hi%20Neeraj!`} className="btn-ghost">
            Get in touch
          </a>
          <div className="ml-1 flex items-center gap-2">
            <ExternalLink href={LINKS.github} aria-label="GitHub" className="icon-btn">
              <FaGithub aria-hidden="true" />
            </ExternalLink>
            <ExternalLink href={LINKS.linkedin} aria-label="LinkedIn" className="icon-btn">
              <FaLinkedinIn aria-hidden="true" />
            </ExternalLink>
          </div>
        </motion.div>
      </div>

      {/* Portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: EASE }}
        className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
      >
        <div aria-hidden="true" className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-teal-400/20 via-transparent to-sky-400/20 blur-2xl" />
        <div className="glass relative overflow-hidden rounded-[2rem] p-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem]">
            <img
              src={portrait}
              alt={PROFILE.name}
              className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
          </div>
        </div>

        {/* Floating chips */}
        <motion.a
          href={LINKS.appStore}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
          className="glass-strong group absolute -left-4 bottom-10 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-left-10"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-white">
            <SiAppstore aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-white">
              4.8 <span className="text-amber-300">★</span>
            </span>
            <span className="block text-xs text-white/55">Mezeh on the App Store</span>
          </span>
          <FiArrowUpRight aria-hidden="true" className="text-white/40 transition-colors group-hover:text-white" />
        </motion.a>

        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease: EASE }}
          className="glass-strong absolute -right-3 top-8 rounded-2xl px-4 py-3 font-mono text-xs sm:-right-8"
        >
          <span className="text-white/40">stack</span>
          <span className="text-white/30"> = </span>
          <span className="text-teal-300">[</span>
          <span className="text-white/80">&quot;RN&quot;, &quot;Go&quot;, &quot;TS&quot;</span>
          <span className="text-teal-300">]</span>
        </motion.div>
      </motion.div>

      {/* Metrics strip */}
      <motion.dl
        {...rise(0.45)}
        className="glass grid grid-cols-2 divide-white/[0.06] overflow-hidden rounded-3xl lg:col-span-12 lg:grid-cols-4 lg:divide-x"
      >
        {METRICS.map((m, i) => (
          <div
            key={m.label}
            className={cn(
              "flex flex-col-reverse px-6 py-6 lg:px-8",
              i < 2 && "border-b border-white/[0.06] lg:border-b-0",
              i % 2 === 0 && "border-r border-white/[0.06] lg:border-r-0",
            )}
          >
            <dt className="mt-1 text-sm text-white/50">{m.label}</dt>
            <dd className="text-3xl font-semibold tracking-tight text-white lg:text-4xl">{m.value}</dd>
          </div>
        ))}
      </motion.dl>
    </div>
  </section>
);

export default Hero;

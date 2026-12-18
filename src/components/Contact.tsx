import { AnimatePresence, motion, type MotionProps } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { LuCheck, LuCopy, LuFileText, LuPhone } from "react-icons/lu";
import { LINKS, PROFILE } from "../constants/content";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { ExternalLink, GlassCard, Reveal, Section } from "./ui";

const SWAP: MotionProps = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
};

const CopyEmail = () => {
  const { copied, copy } = useCopyToClipboard();

  const handleCopy = async () => {
    const ok = await copy(LINKS.email);
    // No clipboard access: fall back to opening the mail client.
    if (!ok) window.location.href = `mailto:${LINKS.email}`;
  };

  return (
    <div className="glass-strong mx-auto flex w-full max-w-xl items-center gap-2 rounded-full p-1.5 pl-5">
      <a
        href={`mailto:${LINKS.email}?subject=Hi%20Neeraj!`}
        className="min-w-0 flex-1 truncate text-left font-mono text-sm text-white/80 transition-colors hover:text-white sm:text-base"
      >
        {LINKS.email}
      </a>
      <button
        type="button"
        onClick={() => void handleCopy()}
        className="relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-white/[0.08] px-4 text-sm font-medium text-white transition-colors hover:bg-white/[0.14]"
        aria-label={copied ? "Email address copied" : "Copy email address"}
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span key="copied" {...SWAP} className="flex items-center gap-2 text-teal-200">
              <LuCheck aria-hidden="true" /> Copied
            </motion.span>
          ) : (
            <motion.span key="copy" {...SWAP} className="flex items-center gap-2">
              <LuCopy aria-hidden="true" /> Copy
            </motion.span>
          )}
        </AnimatePresence>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  );
};

const Contact = () => (
  <Section id="contact" className="pb-16">
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <GlassCard className="overflow-hidden px-6 py-16 text-center sm:px-12 lg:py-24">
          {/* Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-400/25 blur-[100px]"
          />

          <div className="relative">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="font-mono text-xs text-white/35">05</span>
              <span className="h-px w-8 bg-gradient-to-r from-teal-300/80 to-transparent" />
              <span className="eyebrow">Contact</span>
            </div>
            <h2 className="mx-auto max-w-3xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Have something worth building? <span className="text-gradient-accent">Let&apos;s talk.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-white/55">
              I&apos;m happy to talk about full-stack and product engineering roles, or just swap notes on
              shipping software that people actually use. My inbox is open.
            </p>

            <div className="mt-10">
              <CopyEmail />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <ExternalLink href={LINKS.linkedin} className="btn-ghost py-2.5">
                <FaLinkedinIn aria-hidden="true" /> LinkedIn
              </ExternalLink>
              <ExternalLink href={LINKS.github} className="btn-ghost py-2.5">
                <FaGithub aria-hidden="true" /> GitHub
              </ExternalLink>
              <ExternalLink href={PROFILE.resume} className="btn-ghost py-2.5">
                <LuFileText aria-hidden="true" /> Resume
              </ExternalLink>
              <a href={LINKS.phoneHref} className="btn-ghost py-2.5">
                <LuPhone aria-hidden="true" /> {LINKS.phone}
              </a>
            </div>
          </div>
        </GlassCard>
      </Reveal>
    </div>
  </Section>
);

export default Contact;

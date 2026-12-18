import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import logo from "../assets/NeerajLogo.svg";
import { LINKS, NAV_ITEMS, PROFILE } from "../constants/content";
import { useActiveSection } from "../hooks/useActiveSection";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";
import { useScrolledPast } from "../hooks/useScrolledPast";
import { cn } from "../lib/cn";
import { EASE } from "../lib/motion";
import { ExternalLink } from "./ui";

// Module-level so the array identity is stable across renders.
const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolledPast(24);
  const active = useActiveSection(SECTION_IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useBodyScrollLock(open);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <>
      {/* Reading progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-teal-300 via-cyan-300 to-sky-400"
      />

      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      >
        <nav
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500",
            scrolled ? "glass-strong" : "border border-transparent",
          )}
          aria-label="Primary"
        >
          <a href="#top" className="group flex items-center gap-2.5 rounded-full py-1 pl-2 pr-3" aria-label="Back to top">
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/[0.04] transition-colors group-hover:border-teal-300/40">
              <img src={logo} alt="" className="h-12 w-12 max-w-none" />
            </span>
            <span className="hidden text-sm font-medium tracking-tight text-white sm:block">{PROFILE.name}</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-sm transition-colors duration-300",
                      isActive ? "text-white" : "text-white/55 hover:text-white",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.07]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ExternalLink href={LINKS.github} aria-label="GitHub" className="icon-btn hidden h-9 w-9 lg:inline-flex">
              <FaGithub aria-hidden="true" />
            </ExternalLink>
            <ExternalLink href={LINKS.linkedin} aria-label="LinkedIn" className="icon-btn hidden h-9 w-9 lg:inline-flex">
              <FaLinkedinIn aria-hidden="true" />
            </ExternalLink>
            <ExternalLink
              href={PROFILE.resume}
              className="hidden items-center gap-1 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-teal-200 sm:inline-flex"
            >
              Resume <FiArrowUpRight aria-hidden="true" />
            </ExternalLink>
            <button
              type="button"
              onClick={() => {
                setOpen((o) => !o);
              }}
              className="icon-btn md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile sheet */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="glass-strong mx-auto mt-3 max-w-6xl rounded-3xl p-3 md:hidden"
            >
              <ul>
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={closeMenu}
                      aria-current={active === item.id ? "location" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3.5 text-base",
                        active === item.id ? "bg-white/[0.06] text-white" : "text-white/70",
                      )}
                    >
                      {item.name}
                      <span aria-hidden="true" className="font-mono text-xs text-white/30">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-2 flex items-center gap-2 border-t border-white/10 px-2 pt-3">
                <ExternalLink href={PROFILE.resume} className="btn-primary flex-1 justify-center py-2.5">
                  Resume <FiArrowUpRight aria-hidden="true" />
                </ExternalLink>
                <ExternalLink href={LINKS.github} aria-label="GitHub" className="icon-btn">
                  <FaGithub aria-hidden="true" />
                </ExternalLink>
                <ExternalLink href={LINKS.linkedin} aria-label="LinkedIn" className="icon-btn">
                  <FaLinkedinIn aria-hidden="true" />
                </ExternalLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default NavBar;

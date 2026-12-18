import { FiArrowUpRight } from "react-icons/fi";
import { LuArrowUp } from "react-icons/lu";
import { LINKS, NAV_ITEMS, PROFILE } from "../constants/content";

const YEAR = new Date().getFullYear();

const Footer = () => (
  <footer className="mx-auto max-w-6xl border-t border-white/[0.06] pb-10 pt-8">
    <div className="flex flex-col items-center justify-between gap-6 text-sm text-white/40 md:flex-row">
      <p>
        © {YEAR} {PROFILE.name}. Designed &amp; built with React, Tailwind &amp; Framer Motion.
      </p>
      <div className="flex items-center gap-5">
        <nav aria-label="Footer">
          <ul className="hidden items-center gap-5 sm:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition-colors hover:text-white">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#top" aria-label="Back to top" className="icon-btn h-9 w-9">
          <LuArrowUp aria-hidden="true" />
        </a>
      </div>
    </div>
    <p className="mt-6 flex items-center justify-center gap-1 text-xs text-white/25 md:justify-start">
      <a href={LINKS.website} className="inline-flex items-center gap-1 hover:text-white/60">
        neerajsangwan.com <FiArrowUpRight aria-hidden="true" />
      </a>
    </p>
  </footer>
);

export default Footer;

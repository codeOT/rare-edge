"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Logo } from "./logo";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#approach", label: "Approach" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export function SiteFooter() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <footer ref={ref} className="overflow-hidden bg-brand-ink text-white">
      <motion.p
        aria-hidden="true"
        className="mx-auto w-full max-w-[1180px] px-6 pt-16 text-[clamp(2.6rem,7.5vw,6.5rem)] leading-[0.88] font-medium tracking-[-0.045em] text-transparent italic"
        style={
          reduce
            ? { fontFamily: "var(--font-fraunces), Georgia, serif", WebkitTextStroke: "1px rgba(195,142,186,0.7)" }
            : { fontFamily: "var(--font-fraunces), Georgia, serif", WebkitTextStroke: "1px rgba(195,142,186,0.7)", x }
        }
      >
        Make your brand matter.
      </motion.p>
      <div className="mx-auto mt-8 flex w-full max-w-[1180px] flex-col gap-8 border-t border-brand-lilac px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo />
          <p className="mt-3 text-sm leading-relaxed text-white/75">Make your brand matter.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Footer">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-brand-lilac">
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-sm text-white/75">© 2026 RareEdge Communications</p>
      </div>
    </footer>
  );
}

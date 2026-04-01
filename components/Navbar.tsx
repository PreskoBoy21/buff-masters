"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { Logo } from "./Logo";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#app-flow", label: "App" },
  { href: "#pricing", label: "Pricing" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > lastY.current && latest > 120) setHidden(true);
    else if (latest < lastY.current) setHidden(false);
    lastY.current = latest;
  });

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-dark/75 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" className="shrink-0">
          <Logo priority />
        </a>

        <ul className="hidden items-center gap-8 font-body text-sm text-[#F5F5F5]/90 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="transition-colors hover:text-lime"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#pricing"
            className="hidden rounded-full bg-lime px-5 py-2.5 font-body text-sm font-semibold text-dark transition-transform hover:scale-[1.02] active:scale-[0.98] sm:inline-flex"
          >
            Start Free Trial
          </a>

          <button
            type="button"
            className="rounded-lg p-2 text-[#F5F5F5] md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/5 bg-dark/95 px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-4 font-body text-[#F5F5F5]">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#pricing"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex w-full justify-center rounded-full bg-lime py-3 font-semibold text-dark"
              >
                Start Free Trial
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  );
}

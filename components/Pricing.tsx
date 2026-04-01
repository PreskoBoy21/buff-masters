"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const freeFeatures = [
  "3-day full access trial",
  "Body scan & metrics preview",
  "Sample meal & workout ideas",
];

const proFeatures = [
  "Unlimited AI body scans",
  "Personalized weekly meal plans",
  "Custom workout programs + video",
  "TDEE & macro targets updated for you",
  "Priority AI coach chat",
  "Progress tracking & streaks",
];

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-4xl tracking-[0.2em] text-[#F5F5F5] sm:text-5xl md:text-6xl">
          SIMPLE PRICING
        </h2>
        <p className="mt-3 font-body text-[#F5F5F5]/60">
          Start free, upgrade when you&apos;re ready to go all in.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-2 md:items-stretch">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="rounded-2xl border border-white/10 bg-card p-8 ring-1 ring-white/5"
          >
            <h3 className="font-display text-3xl tracking-wide text-[#F5F5F5]">
              Free Trial
            </h3>
            <p className="mt-2 font-body text-sm text-[#F5F5F5]/55">
              3 days free — no card required to explore.
            </p>
            <ul className="mt-8 space-y-4">
              {freeFeatures.map((f) => (
                <li key={f} className="flex items-start gap-3 font-body text-sm text-[#F5F5F5]/85">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-lime" strokeWidth={2} />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="mt-10 inline-flex w-full items-center justify-center rounded-full border-2 border-lime bg-transparent py-3.5 font-body text-sm font-semibold text-lime transition-colors hover:bg-lime/10"
            >
              Get Started Free
            </a>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="relative rounded-2xl border border-lime/40 bg-card p-8 shadow-[0_0_60px_-20px_rgba(200,255,0,0.35)] ring-1 ring-lime/20 md:scale-[1.02] md:p-10"
          >
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-lime px-4 py-1 font-body text-xs font-bold uppercase tracking-wider text-dark">
              Most popular
            </span>
            <h3 className="font-display text-3xl tracking-wide text-[#F5F5F5]">
              Pro
            </h3>
            <p className="mt-2 font-display text-5xl text-lime">
              $15<span className="font-body text-lg font-normal text-[#F5F5F5]/60">/mo</span>
            </p>
            <p className="mt-1 font-body text-sm text-[#F5F5F5]/55">
              Full access to everything BuffMasters offers.
            </p>
            <ul className="mt-8 space-y-4">
              {proFeatures.map((f) => (
                <li key={f} className="flex items-start gap-3 font-body text-sm text-[#F5F5F5]/90">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-lime" strokeWidth={2} />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-lime py-4 font-body text-sm font-semibold text-dark transition-transform hover:brightness-105 active:scale-[0.99]"
            >
              Go Pro
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

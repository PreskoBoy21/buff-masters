"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

function PhoneMockup() {
  return (
    <motion.div
      className="relative mx-auto w-[min(100%,280px)]"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="rounded-[2rem] border border-white/10 bg-card p-3 shadow-[0_0_60px_-12px_rgba(200,255,0,0.25)]">
        <div className="mb-3 flex items-center justify-between px-2 pt-1">
          <div className="h-2 w-12 rounded-full bg-white/10" />
          <div className="h-2 w-2 rounded-full bg-lime/80" />
        </div>
        <div className="space-y-3 rounded-2xl bg-dark p-4">
          <p className="font-display text-2xl tracking-wide text-[#F5F5F5]">
            Today
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-card p-3 ring-1 ring-lime/20">
              <div className="mb-2 h-1.5 w-8 rounded bg-lime" />
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-white/10" />
                <div className="h-2 w-[80%] rounded bg-white/5" />
              </div>
            </div>
            <div className="rounded-xl bg-card p-3 ring-1 ring-white/10">
              <div className="mb-2 h-1.5 w-8 rounded bg-white/20" />
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-white/10" />
                <div className="h-2 w-[60%] rounded bg-white/5" />
              </div>
            </div>
          </div>
          <div className="rounded-xl bg-lime/10 p-3 ring-1 ring-lime/30">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-lime">Meals</span>
              <span className="text-xs text-[#F5F5F5]/60">1,850 kcal</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/10">
              <div className="h-full w-[70%] rounded-full bg-lime" />
            </div>
          </div>
          <div className="flex gap-2">
            <div className="h-10 flex-1 rounded-lg bg-white/5" />
            <div className="h-10 flex-1 rounded-lg bg-lime/20" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function HeroSection() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden pt-24 pb-16 sm:pt-28">
      <div
        className="pointer-events-none absolute inset-0 bg-[length:40px_40px] bg-grid-lime opacity-90"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_40%,rgba(200,255,0,0.12),transparent_55%)]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:gap-16 sm:px-6 lg:grid-cols-2 lg:gap-8">
        <div className="max-w-xl">
          <motion.h1
            className="font-display text-5xl leading-[0.95] tracking-wide text-[#F5F5F5] sm:text-6xl md:text-7xl lg:text-8xl"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.1, delayChildren: 0.05 },
              },
            }}
          >
            <motion.span className="block" variants={fadeUp} custom={0}>
              Your Body.
            </motion.span>
            <motion.span className="block" variants={fadeUp} custom={1}>
              Scanned.
            </motion.span>
            <motion.span className="block text-lime" variants={fadeUp} custom={2}>
              Transformed.
            </motion.span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-md font-body text-base leading-relaxed text-[#F5F5F5]/70 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            AI-powered body scanning. Personalized meal &amp; workout plans.
            Video coaching.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.45 }}
          >
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-full bg-lime px-8 py-3.5 font-body text-sm font-semibold text-dark transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Start Free Trial
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-transparent px-8 py-3.5 font-body text-sm font-medium text-[#F5F5F5] transition-colors hover:border-lime/50 hover:text-lime"
            >
              Watch How It Works
            </a>
          </motion.div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}

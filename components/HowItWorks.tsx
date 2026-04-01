"use client";

import { motion } from "framer-motion";
import { Camera, BarChart3, Salad, Dumbbell } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "Scan Your Body",
    desc: "Point your camera — AI does the rest.",
    Icon: Camera,
  },
  {
    n: "02",
    title: "Calculate Metrics",
    desc: "Body fat %, BMR, TDEE, and kcal targets.",
    Icon: BarChart3,
  },
  {
    n: "03",
    title: "Meal Plan",
    desc: "Custom nutrition tailored to your goals.",
    Icon: Salad,
  },
  {
    n: "04",
    title: "Workout + Video Coaching",
    desc: "Daily routines with video guidance.",
    Icon: Dumbbell,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-4xl tracking-[0.2em] text-[#F5F5F5] sm:text-5xl md:text-6xl">
          HOW IT WORKS
        </h2>
        <p className="mt-3 max-w-2xl font-body text-[#F5F5F5]/60">
          Four steps from scan to your full training and nutrition stack.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.article
              key={s.n}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl border border-t-4 border-t-lime border-white/5 bg-card p-6 shadow-lg transition-shadow hover:shadow-[0_20px_40px_-24px_rgba(200,255,0,0.15)]"
            >
              <span className="font-display text-3xl text-lime">{s.n}</span>
              <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-lime/10 text-lime">
                <s.Icon className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <h3 className="mt-4 font-display text-xl tracking-wide text-[#F5F5F5]">
                {s.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-[#F5F5F5]/65">
                {s.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

type MockProps = { children: React.ReactNode; className?: string };

function PhoneFrame({ children, className = "" }: MockProps) {
  return (
    <motion.div
      className={`mx-auto w-full max-w-[260px] ${className}`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="rounded-[1.75rem] border border-white/10 bg-card p-2.5 shadow-[0_0_40px_-8px_rgba(200,255,0,0.12)]">
        <div className="overflow-hidden rounded-[1.25rem] bg-dark">{children}</div>
      </div>
    </motion.div>
  );
}

function WelcomeMock() {
  return (
    <div className="flex min-h-[420px] flex-col px-5 pb-8 pt-10">
      <div className="mx-auto mb-6 h-1.5 w-16 rounded-full bg-white/10" />
      <p className="text-center font-display text-3xl tracking-wide text-[#F5F5F5]">
        Welcome
      </p>
      <p className="mt-2 text-center font-body text-sm text-[#F5F5F5]/55">
        Your AI coach is ready.
      </p>
      <div className="mt-auto space-y-3">
        <div className="h-12 w-full rounded-xl bg-lime font-body text-sm font-semibold leading-[3rem] text-center text-dark">
          Get Started
        </div>
        <div className="h-10 w-full rounded-xl border border-white/15 text-center font-body text-sm leading-10 text-[#F5F5F5]/70">
          Log in
        </div>
      </div>
    </div>
  );
}

function ScanMock() {
  return (
    <div className="flex min-h-[420px] flex-col px-4 pb-6 pt-8">
      <p className="text-center font-display text-2xl tracking-wide text-[#F5F5F5]">
        Body scan
      </p>
      <p className="mt-1 text-center font-body text-xs text-[#F5F5F5]/50">
        Frame your body in the outline
      </p>
      <div className="relative mt-6 flex flex-1 items-center justify-center rounded-2xl border border-dashed border-lime/40 bg-lime/5">
        <div className="absolute inset-6 rounded-xl border border-lime/30" />
        <CameraIcon />
      </div>
      <div className="mt-4 h-11 w-full rounded-xl bg-lime/90 text-center font-body text-sm font-semibold leading-[2.75rem] text-dark">
        Capture
      </div>
    </div>
  );
}

function CameraIcon() {
  return (
    <svg
      className="relative z-[1] h-14 w-14 text-lime"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}

function DashboardMock() {
  return (
    <div className="flex min-h-[420px] flex-col gap-4 px-4 pb-6 pt-8">
      <div className="flex items-center justify-between">
        <span className="font-display text-2xl text-[#F5F5F5]">Dashboard</span>
        <div className="h-8 w-8 rounded-full bg-white/10" />
      </div>
      <div className="rounded-xl bg-card p-4 ring-1 ring-lime/25">
        <p className="font-body text-xs font-medium text-lime">Today&apos;s workout</p>
        <p className="mt-1 font-body text-sm text-[#F5F5F5]/80">Upper · 45 min</p>
        <div className="mt-3 h-2 w-full rounded-full bg-white/10">
          <div className="h-full w-1/3 rounded-full bg-lime" />
        </div>
      </div>
      <div className="rounded-xl bg-card p-4 ring-1 ring-white/10">
        <p className="font-body text-xs text-[#F5F5F5]/50">Meals</p>
        <p className="mt-1 font-body text-sm text-[#F5F5F5]">1,850 kcal · 140g protein</p>
        <div className="mt-3 flex gap-2">
          <div className="h-16 flex-1 rounded-lg bg-white/5" />
          <div className="h-16 flex-1 rounded-lg bg-white/5" />
        </div>
      </div>
    </div>
  );
}

const slides = [
  { label: "Welcome / Get Started", content: <WelcomeMock /> },
  { label: "Body scanning", content: <ScanMock /> },
  { label: "Meal + workout plan", content: <DashboardMock /> },
];

export function AppFlow() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="app-flow" className="scroll-mt-24 border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-4xl tracking-[0.2em] text-[#F5F5F5] sm:text-5xl md:text-6xl">
          INSIDE THE APP
        </h2>
        <p className="mt-3 max-w-2xl font-body text-[#F5F5F5]/60">
          From first open to your personalized dashboard — built for clarity.
        </p>

        {/* Desktop */}
        <div className="mt-16 hidden gap-8 lg:grid lg:grid-cols-3">
          {slides.map((s) => (
            <div key={s.label} className="text-center">
              <PhoneFrame>{s.content}</PhoneFrame>
              <p className="mt-6 font-body text-sm text-[#F5F5F5]/70">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="mt-12 lg:hidden">
          <div className="overflow-hidden pl-2" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {slides.map((s) => (
                <div
                  key={s.label}
                  className="min-w-0 shrink-0 grow-0 pl-2 sm:pl-4 flex-[0_0_85%] sm:flex-[0_0_70%]"
                >
                  <PhoneFrame className="!max-w-none">{s.content}</PhoneFrame>
                  <p className="mt-5 text-center font-body text-sm text-[#F5F5F5]/70">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`h-2 rounded-full transition-all ${
                  i === selected ? "w-8 bg-lime" : "w-2 bg-white/20"
                }`}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => emblaApi?.scrollTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

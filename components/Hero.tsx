"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.21, 0.6, 0.35, 1] as [number, number, number, number],
    },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background image + overlays */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero.jpg"
          alt="Athlete training at TITAN FIT"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[60%_25%]"
        />
        {/* The hero stays cinematic-dark in BOTH themes (it never fades to the
            light background), so text and stats keep full contrast. */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        {/* Accent glow */}
        <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-pulse-glow" />
      </div>

      {/* faint grid texture */}
      <div className="absolute inset-0 -z-10 bg-grid opacity-30" />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-white backdrop-blur"
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
              ))}
            </span>
            Rated #1 gym in the city
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="mt-6 font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.88] text-white"
          >
            Forge Your <span className="text-gradient">Strength</span>
            <br />
            Unleash The Titan
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg text-white/70"
          >
            Premium equipment, elite coaching, and a community that never settles.
            Walk in average — walk out unstoppable.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#pricing"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-4 text-base font-bold uppercase tracking-wide text-accent-foreground transition-all duration-300 hover:scale-105 hover:glow-accent"
            >
              <span className="relative z-10">Start Training</span>
              <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-500 group-hover:translate-x-full" />
            </a>

            <a
              href="#classes"
              className="group inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-4 text-base font-semibold text-white transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <Play className="h-4 w-4 fill-current" />
              </span>
              Explore Classes
            </a>
          </motion.div>

          {/* Mini stats */}
          <motion.div
            variants={item}
            className="mt-12 flex flex-wrap gap-8 border-t border-white/15 pt-6"
          >
            {[
              { n: "5K+", l: "Members" },
              { n: "42", l: "Coaches" },
              { n: "24/7", l: "Open" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl text-white">{s.n}</div>
                <div className="text-sm text-white/60">{s.l}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 sm:flex"
        aria-label="Scroll down"
      >
        <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/30 p-1.5">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-accent"
          />
        </span>
      </motion.a>
    </section>
  );
}

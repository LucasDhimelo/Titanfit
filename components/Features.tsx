"use client";

import { motion } from "framer-motion";
import { FEATURES } from "@/lib/data";
import { Section, SectionHeading } from "./ui/Section";

export function Features() {
  return (
    <Section id="about" className="relative overflow-hidden">
      {/* giant outlined word behind */}
      <span
        aria-hidden
        className="text-outline pointer-events-none absolute -top-6 right-0 hidden font-display text-[12rem] leading-none opacity-60 lg:block"
      >
        TITAN
      </span>

      <SectionHeading
        align="center"
        eyebrow="Why TITAN FIT"
        title="Built Different,"
        highlight="Built To Last"
        description="We're not just a gym — we're a performance lab. Everything here is engineered to make you stronger, faster, and unstoppable."
      />

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent hover:shadow-[0_20px_50px_-20px_var(--accent)]"
            >
              {/* hover glow corner */}
              <span className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

              <span className="mb-5 inline-grid h-14 w-14 place-items-center rounded-xl bg-background text-accent ring-1 ring-border transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:ring-accent">
                <Icon className="h-7 w-7" strokeWidth={2} />
              </span>

              <h3 className="font-display text-2xl tracking-wide">
                {feature.title}
              </h3>
              <p className="mt-2 text-muted">{feature.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CLASSES } from "@/lib/data";
import { Section, SectionHeading } from "./ui/Section";

const intensityColor: Record<string, string> = {
  Low: "bg-emerald-500/15 text-emerald-500",
  Medium: "bg-sky-500/15 text-sky-500",
  High: "bg-orange-500/15 text-orange-500",
  Extreme: "bg-red-500/15 text-red-500",
};

export function Classes() {
  return (
    <Section id="classes" className="bg-surface">
      <SectionHeading
        eyebrow="Our Programs"
        title="Find Your"
        highlight="Burn"
        description="From iron-heavy strength sessions to heart-pounding HIIT, there's a class for every goal and every level."
      />

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CLASSES.map((cls, i) => {
          const Icon = cls.icon;
          return (
            <motion.article
              key={cls.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-background"
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={cls.image}
                  alt={cls.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* badges */}
                <div className="absolute left-4 top-4 flex gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold backdrop-blur ${
                      intensityColor[cls.intensity] ?? "bg-white/15 text-white"
                    }`}
                  >
                    {cls.intensity}
                  </span>
                  <span className="rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {cls.duration}
                  </span>
                </div>

                {/* icon chip */}
                <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>

                {/* title on image */}
                <h3 className="absolute bottom-4 left-4 font-display text-3xl tracking-wide text-white">
                  {cls.name}
                </h3>
              </div>

              {/* Body */}
              <div className="flex items-center justify-between gap-4 p-5">
                <p className="text-sm text-muted">{cls.desc}</p>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border text-foreground transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}

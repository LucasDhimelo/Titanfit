"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { Section, SectionHeading } from "./ui/Section";

export function Testimonials() {
  return (
    <Section className="bg-surface">
      <SectionHeading
        eyebrow="Real Results"
        title="What Our Titans"
        highlight="Say"
        description="Thousands of members. Thousands of transformations. Here's a taste of the grind."
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="group relative flex flex-col rounded-2xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent"
          >
            <Quote className="h-10 w-10 text-accent/30 transition-colors duration-300 group-hover:text-accent" />

            <div className="mt-3 flex gap-0.5">
              {Array.from({ length: t.rating }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>

            <blockquote className="mt-4 flex-1 text-foreground/90">
              “{t.quote}”
            </blockquote>

            <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
              <span className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-accent/40">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className="block text-sm text-muted">{t.role}</span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}

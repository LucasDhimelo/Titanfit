"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, Twitter, Youtube } from "./icons/Social";
import { TRAINERS } from "@/lib/data";
import { Section, SectionHeading } from "./ui/Section";

export function Trainers() {
  return (
    <Section id="trainers">
      <SectionHeading
        eyebrow="The Crew"
        title="Coaches Who"
        highlight="Push Harder"
        description="Certified, relentless, and genuinely invested in your progress. Meet the people who'll get you there."
      />

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TRAINERS.map((trainer, i) => (
          <motion.div
            key={trainer.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={trainer.image}
                alt={trainer.name}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* Socials slide up on hover */}
              <div className="absolute inset-x-0 bottom-0 flex translate-y-4 justify-center gap-3 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {[
                  { Icon: Instagram, href: trainer.socials.instagram, label: "Instagram" },
                  { Icon: Twitter, href: trainer.socials.twitter, label: "Twitter" },
                  { Icon: Youtube, href: trainer.socials.youtube, label: "YouTube" },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={`${trainer.name} on ${label}`}
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Name plate */}
            <div className="relative p-5">
              <span className="absolute -top-3 left-5 h-1 w-10 rounded-full bg-accent transition-all duration-300 group-hover:w-20" />
              <h3 className="font-display text-2xl tracking-wide">
                {trainer.name}
              </h3>
              <p className="text-sm font-medium uppercase tracking-wide text-accent-strong">
                {trainer.role}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

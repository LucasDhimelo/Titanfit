"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border">
        {/* Background */}
        <Image
          src="/images/cta.jpg"
          alt="Athlete training at TITAN FIT"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
        <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />

        <div className="relative px-6 py-20 sm:px-14 sm:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-6 bg-accent" />
              Ready When You Are
            </span>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.9] text-white">
              Your First Session Is <span className="text-gradient">Free</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg text-white/70">
              Stop waiting for Monday. Claim your free pass, tour the facility, and
              meet a coach today. No pressure — just progress.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#pricing"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-4 text-base font-bold uppercase tracking-wide text-accent-foreground transition-all duration-300 hover:scale-105 hover:glow-accent"
              >
                <span className="relative z-10">Claim Free Pass</span>
                <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                <span className="absolute inset-0 -translate-x-full bg-white/30 transition-transform duration-500 group-hover:translate-x-full" />
              </a>
              <a
                href="tel:+15551234567"
                className="rounded-full border border-white/30 px-6 py-4 text-base font-semibold text-white transition-colors hover:border-accent hover:text-accent"
              >
                Call +1 (555) 123-4567
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

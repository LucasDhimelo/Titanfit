"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PLANS } from "@/lib/data";
import { Section, SectionHeading } from "./ui/Section";

export function Pricing() {
  return (
    <Section id="pricing" className="bg-surface">
      <SectionHeading
        eyebrow="Membership"
        title="Pick Your"
        highlight="Plan"
        description="No contracts, no hidden fees. Cancel anytime. Just pick the tier that matches your ambition."
      />

      <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`group relative flex flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 ${
              plan.highlighted
                ? "border-accent bg-background shadow-[0_30px_60px_-25px_var(--accent)] lg:-my-4 lg:py-12"
                : "border-border bg-background hover:border-accent"
            }`}
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-bold uppercase tracking-wide text-accent-foreground">
                Most Popular
              </span>
            )}

            <h3 className="font-display text-3xl tracking-wide">{plan.name}</h3>
            <p className="mt-1 text-sm text-muted">{plan.tagline}</p>

            <div className="mt-6 flex items-end gap-1">
              <span className="font-display text-6xl leading-none text-foreground">
                ${plan.price}
              </span>
              <span className="mb-1 text-muted">{plan.period}</span>
            </div>

            <ul className="mt-8 flex flex-1 flex-col gap-3.5">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-strong">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-foreground/90">{feat}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`group/btn relative mt-8 overflow-hidden rounded-full px-6 py-3.5 text-center text-sm font-bold uppercase tracking-wide transition-all duration-300 ${
                plan.highlighted
                  ? "bg-accent text-accent-foreground hover:glow-accent"
                  : "border border-border text-foreground hover:border-accent hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              <span className="relative z-10">Choose {plan.name}</span>
            </a>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

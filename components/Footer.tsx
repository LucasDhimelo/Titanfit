"use client";

import { useState } from "react";
import { Dumbbell, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Instagram, Twitter, Youtube, Facebook } from "./icons/Social";
import { BRAND, NAV_LINKS } from "@/lib/data";

const hours = [
  { day: "Mon – Fri", time: "5:00 — 23:00" },
  { day: "Saturday", time: "7:00 — 21:00" },
  { day: "Sunday", time: "8:00 — 18:00" },
  { day: "Members", time: "24/7 Access" },
];

const socials = [
  { Icon: Instagram, label: "Instagram" },
  { Icon: Twitter, label: "Twitter" },
  { Icon: Youtube, label: "YouTube" },
  { Icon: Facebook, label: "Facebook" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        {/* Brand + newsletter */}
        <div>
          <a href="#home" className="group flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-accent-foreground transition-transform duration-300 group-hover:rotate-[18deg]">
              <Dumbbell className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span className="font-display text-2xl tracking-wide">{BRAND}</span>
          </a>
          <p className="mt-4 max-w-xs text-sm text-muted">
            Forge your strength. Unleash the titan within. Join the most
            dedicated training community in the city.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSent(true);
            }}
            className="mt-6"
          >
            <label className="mb-2 block text-sm font-semibold">
              Get training tips & offers
            </label>
            {sent ? (
              <p className="text-sm font-medium text-accent-strong">
                You&apos;re in. Welcome to the grind. 💪
              </p>
            ) : (
              <div className="flex overflow-hidden rounded-full border border-border bg-surface focus-within:border-accent">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-muted"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="group grid place-items-center bg-accent px-4 text-accent-foreground transition-colors"
                >
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-display text-lg tracking-wide">Explore</h4>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                >
                  <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="font-display text-lg tracking-wide">Hours</h4>
          <ul className="mt-4 space-y-2.5">
            {hours.map((h) => (
              <li
                key={h.day}
                className="flex justify-between gap-4 text-sm text-muted"
              >
                <span>{h.day}</span>
                <span className="font-medium text-foreground">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-lg tracking-wide">Visit Us</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              480 Iron Street, Downtown District, NY 10001
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              +1 (555) 123-4567
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-accent" />
              hello@titanfit.com
            </li>
          </ul>

          <div className="mt-5 flex gap-2.5">
            {socials.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-sm text-muted sm:flex-row sm:px-8">
          <p>
            © {2026} {BRAND}. All rights reserved.
          </p>
          <p className="flex items-center gap-4">
            <a href="#" className="transition-colors hover:text-accent">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-accent">
              Terms
            </a>
            <span className="text-muted/60">Demo site — not a real gym.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

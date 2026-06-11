"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { GALLERY } from "@/lib/data";
import { Section, SectionHeading } from "./ui/Section";

// Spans to create a varied, masonry-like grid
const spans = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "sm:row-span-2",
  "",
  "sm:col-span-2",
  "",
  "",
];

export function Gallery() {
  return (
    <Section id="gallery">
      <SectionHeading
        eyebrow="Inside The Box"
        title="The"
        highlight="Atmosphere"
        description="Cinematic spaces, serious iron, and an energy you can feel the second you walk in."
      />

      <div className="mt-16 grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-4">
        {GALLERY.map((img, i) => (
          <motion.figure
            key={img.src}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
            className={`group relative overflow-hidden rounded-2xl border border-border ${spans[i] ?? ""}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* yellow wash on hover */}
            <div className="absolute inset-0 bg-accent/0 transition-colors duration-300 group-hover:bg-accent/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="absolute right-3 top-3 grid h-9 w-9 scale-0 place-items-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-100">
              <Plus className="h-5 w-5" />
            </span>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}

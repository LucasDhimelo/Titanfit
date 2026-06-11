import { Dumbbell } from "lucide-react";
import { MARQUEE_WORDS } from "@/lib/data";

export function Marquee() {
  // Duplicate the list so the CSS translateX(-50%) loops seamlessly
  const items = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <div className="relative flex overflow-hidden border-y border-border bg-accent py-5 select-none">
      <div className="flex shrink-0 animate-marquee items-center gap-8 pr-8">
        {items.map((word, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="font-display text-2xl uppercase tracking-wide text-accent-foreground sm:text-3xl">
              {word}
            </span>
            <Dumbbell className="h-6 w-6 text-accent-foreground/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

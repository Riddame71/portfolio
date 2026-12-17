"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { name: string; domain: string };

/**
 * The scrolling product strip. It pauses on hover and with its own button
 * (moving content needs a way to stop it, WCAG 2.2.2). With reduced motion it
 * becomes a static, centred list of every product.
 */
export function MarqueeTrack({ items, label }: { items: Item[]; label: string }) {
  const [paused, setPaused] = useState(false);
  const loop = [...items, ...items];

  return (
    <>
      <div className="mx-auto mb-6 flex max-w-6xl items-center gap-4 px-5 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">{label}</p>
        <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play the product strip" : "Pause the product strip"}
          className="grid size-6 shrink-0 place-items-center rounded-full text-subtle transition-colors hover:bg-white/[0.08] hover:text-ink motion-reduce:hidden"
        >
          {paused ? (
            <Play aria-hidden className="size-3 translate-x-px" fill="currentColor" strokeWidth={0} />
          ) : (
            <Pause aria-hidden className="size-3" fill="currentColor" strokeWidth={0} />
          )}
        </button>
      </div>
      <div className="mask-fade-x group relative overflow-hidden motion-reduce:[-webkit-mask-image:none] motion-reduce:[mask-image:none]">
        <ul
          className={cn(
            "flex w-max animate-marquee group-hover:[animation-play-state:paused]",
            "motion-reduce:mx-auto motion-reduce:w-auto motion-reduce:max-w-6xl motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-4 motion-reduce:px-5",
            paused && "[animation-play-state:paused]",
          )}
        >
          {loop.map((item, i) => {
            const duplicate = i >= items.length;
            return (
              <li
                key={`${item.name}-${i}`}
                aria-hidden={duplicate ? true : undefined}
                className={cn(
                  "flex shrink-0 items-center gap-10 pr-10 motion-reduce:pr-0",
                  duplicate && "motion-reduce:hidden",
                )}
              >
                <span className="flex items-baseline gap-3 whitespace-nowrap">
                  <span className="text-2xl font-semibold tracking-[-0.03em] text-white/80 md:text-[28px]">
                    {item.name}
                  </span>
                  <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-subtle sm:inline">
                    {item.domain}
                  </span>
                </span>
                <span aria-hidden className="font-serif text-2xl italic text-accent/50 motion-reduce:hidden">
                  ✦
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

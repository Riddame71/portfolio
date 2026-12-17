"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Pause, Play } from "lucide-react";
import { heroStories } from "@/content/site";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

// Reduced motion, read so that the server render and hydration agree (false),
// then updated right after hydration. motion's useReducedMotion returns the
// real value on the first client render, which caused a hydration mismatch.
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}
const getReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;
const getServerReducedMotion = () => false;

function Checkbox({ checked, color }: { checked: boolean; color: string }) {
  return (
    <span
      className={cn(
        "mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-[6px] border transition-colors duration-300",
        checked ? "border-transparent" : "border-white/15 bg-white/[0.02]",
      )}
      style={checked ? { backgroundColor: color } : undefined}
    >
      <svg viewBox="0 0 16 16" className="size-3" fill="none" aria-hidden>
        <motion.path
          d="M3.5 8.5l3 3 6-7"
          stroke="#05060a"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
          transition={{ duration: 0.35, ease }}
        />
      </svg>
    </span>
  );
}

/**
 * The hero's signature piece: a glass "user story" card that writes and
 * checks off its own acceptance criteria — showing the craft, not telling it.
 */
export function StoryCard() {
  const reduce = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [index, setIndex] = useState(0);
  const [tick, setTick] = useState(0);
  // `paused` is the visitor's explicit choice; hovering pauses only while hovered.
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const story = heroStories[index];
  const total = story.criteria.length;
  const checked = reduce ? total : tick;
  const ready = checked >= total;

  useEffect(() => {
    if (reduce || !inView || paused || hovered) return;
    const delay = tick === 0 ? 1200 : tick < total ? 800 : 2800;
    const t = window.setTimeout(() => {
      if (tick < total) {
        setTick(tick + 1);
      } else {
        setTick(0);
        setIndex((i) => (i + 1) % heroStories.length);
      }
    }, delay);
    return () => window.clearTimeout(t);
  }, [tick, total, reduce, inView, paused, hovered]);

  return (
    <div
      ref={ref}
      className="relative mx-auto w-full max-w-[460px]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* ambient glow keyed to the current product */}
      <div
        aria-hidden
        className="absolute -inset-12 -z-10 rounded-full opacity-70 blur-3xl transition-[background] duration-1000"
        style={{
          background: `radial-gradient(closest-side, color-mix(in oklab, ${story.color} 34%, transparent), transparent)`,
        }}
      />
      {/* stacked card for depth */}
      <div
        aria-hidden
        className="glass absolute inset-x-6 -top-3 bottom-3 -z-10 rounded-[28px] opacity-60 [transform:rotate(-2.5deg)]"
      />

      <figure
        className="glass relative rounded-[28px] p-6 sm:p-7"
        // A dark base under the text keeps it readable over the coloured glow;
        // inline, because the glass utility sets its own background colour.
        style={{ backgroundColor: "rgb(9 11 17 / 0.72)" }}
        aria-label="Example user story with acceptance criteria"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span
              className="size-2 shrink-0 rounded-full transition-colors duration-700"
              style={{ backgroundColor: story.color, boxShadow: `0 0 12px ${story.color}` }}
            />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={story.product}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4, ease }}
                className="whitespace-nowrap"
              >
                {story.product}
              </motion.span>
            </AnimatePresence>
            <span aria-hidden className="hidden text-white/20 min-[400px]:inline">
              /
            </span>
            <span className="hidden whitespace-nowrap min-[400px]:inline">User story</span>
          </div>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ring-1 ring-inset transition-colors duration-500",
              ready
                ? "bg-mint/10 text-mint ring-mint/25"
                : "bg-amber-300/10 text-amber-200 ring-amber-300/20",
            )}
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                ready ? "bg-mint" : "animate-pulse bg-amber-300",
              )}
            />
            {ready ? "Ready for sprint" : "Refining"}
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease }}
          >
            <blockquote className="mt-5 text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">
              <span className="font-medium text-ink">As</span> {story.persona},{" "}
              <span className="font-medium text-ink">I want</span> {story.want},{" "}
              <span className="font-medium text-ink">so that</span> {story.soThat}.
            </blockquote>

            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">
              Acceptance criteria
            </p>
            <ul className="mt-3 space-y-2.5">
              {story.criteria.map((c, i) => (
                <li key={c} className="flex items-start gap-3 text-[14px] leading-snug">
                  <Checkbox checked={i < checked} color={story.color} />
                  <span
                    className={cn(
                      "transition-colors duration-500",
                      i < checked ? "text-ink" : "text-subtle",
                    )}
                  >
                    {c}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 font-mono text-[11px] text-subtle">
              <span>
                Priority <span className="text-muted">Must</span>
              </span>
              <span>
                Estimate <span className="text-muted">{story.points} pts</span>
              </span>
              <span className="ml-auto">
                AC{" "}
                <span className="text-muted tabular-nums">
                  {checked}/{total}
                </span>
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex flex-1 gap-1.5" aria-hidden>
            {heroStories.map((s, i) => (
              <span key={s.product} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                <span
                  className="block h-full origin-left rounded-full transition-transform duration-700 ease-out"
                  style={{
                    backgroundColor: s.color,
                    transform: `scaleX(${i < index ? 1 : i === index ? (checked / total) : 0})`,
                  }}
                />
              </span>
            ))}
          </div>
          {/* Auto-advancing content needs a way to stop it (WCAG 2.2.2). */}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play the story examples" : "Pause the story examples"}
            className="-my-1 grid size-6 shrink-0 place-items-center rounded-full text-subtle transition-colors hover:bg-white/[0.08] hover:text-ink motion-reduce:hidden"
          >
            {paused ? (
              <Play aria-hidden className="size-3 translate-x-px" fill="currentColor" strokeWidth={0} />
            ) : (
              <Pause aria-hidden className="size-3" fill="currentColor" strokeWidth={0} />
            )}
          </button>
        </div>
      </figure>

      {/* floating chips */}
      <div
        aria-hidden
        className="glass absolute -right-3 -top-6 hidden animate-float items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs text-muted sm:flex lg:-right-8"
      >
        <span className="grid size-5 place-items-center rounded-full bg-mint/15 text-mint">✓</span>
        UAT signed off
      </div>
      <div
        aria-hidden
        className="glass absolute -bottom-7 -left-3 hidden animate-float-slow items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs text-muted sm:flex lg:-left-10"
        style={{ animationDelay: "1.2s" }}
      >
        <span className="flex -space-x-1.5">
          {["#a5b4fc", "#6ee7b7", "#fbbf24"].map((c) => (
            <span key={c} className="size-5 rounded-full ring-2 ring-[#0b0d14]" style={{ background: `linear-gradient(135deg, ${c}, #1b1f2b)` }} />
          ))}
        </span>
        Sprint review · client demo
      </div>
    </div>
  );
}

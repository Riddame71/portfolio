"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { motion } from "motion/react";
import { ChevronRight, Play, RotateCcw, SkipForward } from "lucide-react";
import { aiWorkflow } from "@/content/ai-workflow";
import { cn } from "@/lib/utils";
import { Monogram } from "@/components/site/monogram";

const demo = aiWorkflow.demo;
const total = demo.changes.length;
const ease = [0.16, 1, 0.3, 1] as const;

// One run takes about 5 seconds: the changes land one by one, then the status
// turns ready. It only ever starts from the button, and it never loops.
const FIRST = 800;
const GAP = 1300;
const SETTLE = 1300;

type View = "draft" | "review";
type Phase = "idle" | "running" | "done";

const Dot = () => <span aria-hidden="true">·</span>;

// Phones get the short label. The visible label is also the accessible name.
const playLabels = {
  idle: {
    short: (
      <>
        Play <Dot /> 5s
      </>
    ),
    long: (
      <>
        Play the review <Dot /> 5s
      </>
    ),
  },
  running: {
    // "Skip" alone is vague when read out; the hidden words keep the visible label at the start.
    short: (
      <>
        Skip<span className="sr-only"> to the end</span>
      </>
    ),
    long: "Skip to the end",
  },
  done: { short: "Play again", long: "Play again" },
} satisfies Record<Phase, { short: ReactNode; long: ReactNode }>;
type Line = (typeof demo.sections)[number]["lines"][number];

const keyColors: Record<(typeof demo.prompt.lines)[number]["k"], string> = {
  Context: "text-[#d8b4fe]",
  Task: "text-[#7dd3fc]",
  Rules: "text-[#fbbf24]",
  Format: "text-[#6ee7b7]",
};

const num = (i: number) => String(i + 1).padStart(2, "0");

function StepLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
      <span className="text-accent">{n}</span>
      <span aria-hidden className="text-white/20">
        ·
      </span>
      {children}
    </h3>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">{children}</h4>
  );
}

type Tone = "amber" | "accent" | "mint";
const chipLabels: Record<Tone, string> = {
  amber: demo.draft.badge,
  accent: demo.review.running,
  mint: demo.review.status,
};
const chipDots: Record<Tone, string> = {
  amber: "bg-amber-300",
  accent: "animate-pulse bg-accent",
  mint: "bg-mint",
};

/**
 * Every label sits in the same grid cell and only the current one is visible,
 * so the chip keeps the width of the longest label and the header never reflows.
 * Labels are centred, dot included, so the shorter ones don't leave an empty tail.
 */
function StatusChip({ tone }: { tone: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ring-1 ring-inset transition-colors duration-500",
        tone === "amber" && "bg-amber-300/10 text-amber-200 ring-amber-300/20",
        tone === "accent" && "bg-accent/10 text-accent ring-accent/25",
        tone === "mint" && "bg-mint/10 text-mint ring-mint/25",
      )}
    >
      <span className="grid justify-items-center">
        {(Object.keys(chipLabels) as Tone[]).map((t) => (
          <span
            key={t}
            className={cn("inline-flex items-center gap-1.5 whitespace-nowrap [grid-area:1/1]", t !== tone && "invisible")}
          >
            <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", chipDots[t])} />
            {chipLabels[t]}
          </span>
        ))}
      </span>
    </span>
  );
}

/** The AI's draft as it came back: every line it wrote, nothing of mine. */
function DraftDoc() {
  return (
    <div>
      <StepLabel n="03">{demo.draft.label}</StepLabel>
      <div className="mt-4 space-y-5">
        {demo.sections.map((section) => {
          const lines = section.lines.flatMap((l) => ("ai" in l ? [l.ai] : "del" in l ? [l.del] : []));
          return (
            <div key={section.label}>
              <SectionLabel>{section.label}</SectionLabel>
              <ul className="mt-2 space-y-2">
                {lines.map((text) => (
                  <li key={text} className="text-[14.5px] leading-relaxed text-muted">
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <p className="mt-6 border-t border-line pt-4 font-serif text-[22px] italic leading-snug text-amber-200">
        {demo.draft.caption}
      </p>
    </div>
  );
}

/**
 * A visual key only: screen readers already hear "AI wrote:" and "I changed it
 * to:" on each line. Markers are borders, so they survive forced colours.
 */
function Legend() {
  return (
    <ul
      aria-hidden="true"
      className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle"
    >
      <li className="flex items-center gap-1.5">
        <span className="font-sans text-[11px] normal-case tracking-normal text-muted">Aa</span>
        AI draft
      </li>
      <li className="flex items-center gap-1.5">
        <span className="h-3 border-l-[3px] border-mint" />
        My edit
      </li>
      <li className="flex items-center gap-1.5">
        <span className="w-3 border-t border-rose-400/80" />
        Cut
      </li>
    </ul>
  );
}

function Note({ index, animate }: { index: number; animate: boolean }) {
  const change = demo.changes[index];
  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease, delay: animate ? 0.55 : 0 }}
      className="glass-subtle mt-3 flex items-start gap-3 rounded-2xl p-3.5"
    >
      <Monogram className="size-7" />
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em]">
          <span className="text-subtle">Note {num(index)}</span>
          <span className="rounded-full bg-mint/10 px-2 py-0.5 text-mint ring-1 ring-inset ring-mint/20">
            {change.tag}
          </span>
        </p>
        <p className="mt-1.5 text-pretty text-[13.5px] leading-relaxed text-ink/85">
          <span className="sr-only">My note: </span>
          {change.note}
        </p>
      </div>
    </motion.div>
  );
}

function ReviewLine({ line, landed, animate }: { line: Line; landed: number; animate: boolean }) {
  if ("ai" in line) {
    return <li className="text-[14.5px] leading-relaxed text-muted">{line.ai}</li>;
  }
  const shown = landed > line.change;
  const del = "del" in line ? line.del : null;
  // A pure addition has nothing to show until it lands.
  if (!del && !shown) return null;
  const hasNote = "note" in line;
  return (
    <li className="text-[14.5px] leading-relaxed">
      {del ? (
        // Before its change lands (mid-run) the line reads as plain AI text;
        // the strike then fades in by colour, so it can't jump.
        <del
          // Until the change lands it is plain AI text, for screen readers too.
          role={shown ? undefined : "none"}
          className={cn(
            "decoration-1 transition-[color,text-decoration-color] duration-500",
            // Rose-tinted words under a thinner line read as one "removed" unit
            // and stay legible, instead of a bright bar over grey text.
            shown ? "text-rose-200/60 decoration-rose-400/80" : "text-muted decoration-transparent",
          )}
        >
          {shown ? <span className="sr-only">AI wrote: </span> : null}
          {del}
        </del>
      ) : null}
      {shown
        ? line.ins.map((text, i) => (
            <motion.ins
              key={text}
              initial={animate ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: animate ? 0.3 + i * 0.12 : 0 }}
              className={cn("block border-l-2 border-mint pl-3 text-ink no-underline", (del || i > 0) && "mt-1.5")}
            >
              <span className="sr-only">{!del ? "I added: " : i === 0 ? "I changed it to: " : "And added: "}</span>
              {text}
              {hasNote ? null : (
                <span className="ml-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-mint">
                  <span className="sr-only">(</span>See note {num(line.change)}
                  <span className="sr-only">)</span>
                </span>
              )}
            </motion.ins>
          ))
        : null}
      {shown && hasNote ? <Note index={line.change} animate={animate} /> : null}
    </li>
  );
}

/** The same document with my review left in, as tracked changes. */
function ReviewDoc({ landed, animate }: { landed: number; animate: boolean }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <StepLabel n="03–04">{demo.review.stepLabel}</StepLabel>
        <Legend />
      </div>
      <div className="mt-4 space-y-5">
        {demo.sections.map((section) => (
          <div key={section.label}>
            <SectionLabel>{section.label}</SectionLabel>
            <ul className="mt-2 space-y-2">
              {section.lines.map((line, i) => (
                <ReviewLine key={i} line={line} landed={landed} animate={animate} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * A made-up request, my prompt, the AI's draft and my review of it.
 *
 * The server HTML is the finished review, so it reads the same without
 * JavaScript and with reduced motion. "Play the review" replays the edits
 * once, from the untouched draft. Nothing moves unless the visitor asks.
 */
export function AiReviewDemo() {
  const [view, setView] = useState<View>("review");
  const [phase, setPhase] = useState<Phase>("idle");
  const [landed, setLanded] = useState<number>(total);
  const [minHeight, setMinHeight] = useState<number>();
  const [announcement, setAnnouncement] = useState("");
  const docRef = useRef<HTMLDivElement>(null);
  const captionId = useId();

  // On phones the document sits a screen or more below these controls: bring it
  // into view, or Play and the view switch would change nothing on screen. html's
  // smooth scroll and scroll-padding handle the glide and the fixed nav.
  const revealDoc = () => {
    const el = docRef.current;
    if (el && el.getBoundingClientRect().top > window.innerHeight * 0.6) el.scrollIntoView({ block: "start" });
  };

  // The run is driven by state, one step per timeout. On navigation Next.js
  // hides this page in a React <Activity>: effects clean up but state stays, so
  // a run left mid-way resumes when the visitor comes back instead of sticking.
  useEffect(() => {
    if (phase !== "running") return;
    const last = landed >= total;
    const id = window.setTimeout(
      () => {
        if (!last) {
          setLanded(landed + 1);
          return;
        }
        setPhase("done");
        setMinHeight(undefined);
        setAnnouncement(demo.review.finished);
      },
      landed === 0 ? FIRST : last ? SETTLE : GAP,
    );
    return () => window.clearTimeout(id);
  }, [phase, landed]);

  const finish = (message?: string) => {
    setLanded(total);
    setPhase("done");
    setMinHeight(undefined);
    if (message) setAnnouncement(message);
  };

  const play = () => {
    // From the AI draft, swap in the finished review first, so the height held
    // below is the one the run ends at (landed is already total here).
    if (view !== "review") flushSync(() => setView("review"));
    // Hold the finished height so nothing below the panel moves mid-run.
    setMinHeight(docRef.current?.getBoundingClientRect().height);
    setLanded(0);
    setPhase("running");
    setAnnouncement("");
    revealDoc();
  };

  const show = (next: View) => {
    if (phase === "running") finish();
    setView(next);
    setAnnouncement(next === "draft" ? "Showing the AI draft before my review." : "Showing my review.");
    revealDoc();
  };

  const running = phase === "running";

  const promptBlock = (
    <pre className="mt-3 whitespace-pre-wrap break-words rounded-2xl border border-line bg-black/30 p-4 font-mono text-[12.5px] leading-[1.75] sm:p-5">
      <code className="block space-y-2">
        {demo.prompt.lines.map((l) => (
          <span key={l.k} className="block">
            <span className={keyColors[l.k]}>{l.k}:</span>{" "}
            <span className="text-ink/85">{l.v}</span>
          </span>
        ))}
      </code>
    </pre>
  );

  return (
    // Google honours data-nosnippet on div, not on figure: keeps the made-up
    // studio out of search snippets.
    <div data-nosnippet="" className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-10 -inset-y-12 -z-10 opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(40% 45% at 12% 25%, rgb(110 231 183 / 0.14), transparent 70%), radial-gradient(45% 50% at 88% 75%, rgb(129 140 248 / 0.2), transparent 70%)",
        }}
      />
      <figure
        // overflow-clip (not hidden) keeps the left column's sticky position working.
        aria-labelledby={captionId}
        className="glass relative flex flex-col overflow-clip rounded-[28px]"
        // Same dark base as the hero story card: keeps text readable over the glow.
        style={{ backgroundColor: "rgb(9 11 17 / 0.72)" }}
      >
        {/* First in the DOM, so the "illustration" label is read before anything
            else; order-first keeps the header above it on screen. */}
        <figcaption id={captionId} className="px-5 pt-4 text-pretty text-[12.5px] leading-snug text-subtle sm:px-7">
          {demo.label}
        </figcaption>

        <div className="order-first flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-line px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{demo.eyebrow}</p>
            <StatusChip tone={view === "draft" ? "amber" : running ? "accent" : "mint"} />
          </div>
          {/* Without JavaScript the buttons would do nothing, so they're hidden. */}
          <div className="flex flex-wrap items-center gap-2 noscript:hidden">
            <div
              role="group"
              aria-label="Show"
              className="flex rounded-full bg-white/[0.03] p-1 ring-1 ring-inset ring-white/[0.08]"
            >
              {(["draft", "review"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => show(v)}
                  className={cn(
                    "min-h-11 rounded-full px-3.5 text-[13px] font-medium transition-colors sm:px-4",
                    "forced-colors:border forced-colors:border-[color:ButtonText] aria-pressed:forced-colors:bg-[color:Highlight] aria-pressed:forced-colors:text-[color:HighlightText] aria-pressed:forced-colors:forced-color-adjust-none",
                    // The ring makes the selected view visible without relying on lightness alone.
                    view === v
                      ? "bg-white/[0.1] text-ink shadow-[inset_0_0_0_1px_rgb(255_255_255/0.5)]"
                      : "text-muted hover:text-ink",
                  )}
                >
                  {v === "draft" ? demo.draft.label : demo.review.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={(e) => {
                if (!running) return play();
                // The second click of a double-click on "Play" must not skip the
                // run it just started. Keyboard activation has detail 0.
                if (e.detail > 1) return;
                finish(demo.review.finished);
              }}
              className="inline-grid min-h-11 items-center rounded-full bg-ink px-4 text-[13px] font-medium text-canvas transition-colors hover:bg-white motion-reduce:hidden forced-colors:border forced-colors:border-[color:ButtonText]"
            >
              {/* All three labels share one cell (only the current one shows), so the
                  button keeps one width and the header never reflows mid-run. */}
              {(["idle", "running", "done"] as const).map((p) => (
                <span
                  key={p}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 whitespace-nowrap [grid-area:1/1]",
                    p !== phase && "invisible",
                  )}
                >
                  {p === "running" ? (
                    <SkipForward aria-hidden className="size-3.5" />
                  ) : p === "done" ? (
                    <RotateCcw aria-hidden className="size-3.5" />
                  ) : (
                    <Play aria-hidden className="size-3.5" fill="currentColor" strokeWidth={0} />
                  )}
                  <span className="sm:hidden">{playLabels[p].short}</span>
                  <span className="hidden sm:inline">{playLabels[p].long}</span>
                </span>
              ))}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-9 px-5 pb-7 pt-6 sm:px-7 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-7 lg:col-span-5 lg:top-28 lg:self-start lg:[@media(min-height:48rem)]:sticky">
            <div>
              <StepLabel n="01">{demo.ask.label}</StepLabel>
              <div className="glass-subtle mt-3 rounded-2xl rounded-tl-md p-4 sm:p-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">
                  {demo.ask.from}
                </p>
                <p className="mt-2 text-pretty text-[15px] leading-relaxed text-ink/90">{demo.ask.text}</p>
              </div>
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StepLabel n="02">{demo.prompt.label}</StepLabel>
                <span className="rounded-full bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle ring-1 ring-inset ring-white/[0.06]">
                  {demo.prompt.note}
                </span>
              </div>
              {/* Below lg the column sits above the review, so the prompt starts folded:
                  the edits are then about one screen into the panel, not two. */}
              <div className="hidden lg:block">{promptBlock}</div>
              <details className="group lg:hidden">
                <summary className="mt-2 cursor-pointer list-none font-mono text-[11px] uppercase tracking-[0.14em] text-accent [&::-webkit-details-marker]:hidden">
                  <span className="inline-flex min-h-11 items-center gap-1.5">
                    <ChevronRight aria-hidden className="size-3.5 transition-transform group-open:rotate-90" />
                    <span className="group-open:hidden">Show the prompt</span>
                    <span className="hidden group-open:inline">Hide the prompt</span>
                  </span>
                </summary>
                {promptBlock}
              </details>
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* During a run this holds the finished height, so nothing below moves. */}
            <div ref={docRef} style={minHeight ? { minHeight } : undefined}>
              <div hidden={view !== "draft"}>
                <DraftDoc />
              </div>
              <div hidden={view !== "review"} aria-busy={running || undefined}>
                <ReviewDoc landed={landed} animate={running} />
                <motion.div
                  animate={{ opacity: running ? 0 : 1 }}
                  transition={{ duration: 0.5, ease }}
                  className="mt-6 border-t border-line pt-4"
                >
                  <p className="text-pretty text-[13.5px] leading-relaxed text-muted">{demo.review.statusNote}</p>
                  <p className="mt-2 text-pretty font-mono text-[12px] leading-relaxed text-subtle">
                    <span className="text-accent">My next prompt:</span> “{demo.review.nextPrompt}”
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </figure>
    </div>
  );
}

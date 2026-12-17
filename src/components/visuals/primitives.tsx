import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Building blocks for the abstract product illustrations.
 * Everything is sized in container-query units (cqw) so a composition scales
 * perfectly from a work card to a full-width case-study hero.
 */

export function Canvas({
  accent,
  accent2,
  children,
  className,
}: {
  accent: string;
  accent2: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("@container relative isolate size-full overflow-hidden bg-[#07080d]", className)}
      style={{ "--a": accent, "--b": accent2 } as CSSProperties}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(70% 95% at 72% 112%, color-mix(in oklab, ${accent} 42%, transparent), transparent 70%), radial-gradient(55% 75% at 6% -12%, color-mix(in oklab, ${accent2} 30%, transparent), transparent 70%)`,
        }}
      />
      <div className="absolute inset-0 bg-dots opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_10%,transparent_75%)]" />
      {children}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]" />
    </div>
  );
}

export function Bar({
  w,
  className,
  tone = "base",
}: {
  w: string;
  className?: string;
  tone?: "base" | "strong" | "accent" | "accent2";
}) {
  const tones = {
    base: "bg-white/[0.12]",
    strong: "bg-white/[0.28]",
    accent: "bg-[var(--a)]",
    accent2: "bg-[var(--b)]",
  } as const;
  return (
    <span
      className={cn("block h-[0.8cqw] shrink-0 rounded-full", tones[tone], className)}
      style={{ width: w }}
    />
  );
}

export function Label({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "whitespace-nowrap font-sans text-[1.25cqw] font-medium leading-none tracking-tight text-white/75",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Pill({
  children,
  className,
  tone = "accent",
}: {
  children: ReactNode;
  className?: string;
  tone?: "accent" | "accent2" | "muted";
}) {
  const tones = {
    accent:
      "text-[var(--a)] bg-[color-mix(in_oklab,var(--a)_16%,transparent)] ring-[color-mix(in_oklab,var(--a)_35%,transparent)]",
    accent2:
      "text-[var(--b)] bg-[color-mix(in_oklab,var(--b)_16%,transparent)] ring-[color-mix(in_oklab,var(--b)_35%,transparent)]",
    muted: "text-white/60 bg-white/[0.06] ring-white/10",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.5cqw] whitespace-nowrap rounded-full px-[0.9cqw] py-[0.45cqw] text-[1.05cqw] font-medium leading-none ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Window({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "absolute flex flex-col overflow-hidden rounded-[1.5cqw] border border-white/[0.12] bg-[#0b0d14]/80 shadow-[0_3cqw_8cqw_-2cqw_rgb(0_0_0/0.85),inset_0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-md",
        className,
      )}
    >
      <div className="flex shrink-0 items-center gap-[0.55cqw] border-b border-white/[0.07] px-[1.3cqw] py-[0.95cqw]">
        <span className="size-[0.85cqw] rounded-full bg-white/[0.16]" />
        <span className="size-[0.85cqw] rounded-full bg-white/[0.16]" />
        <span className="size-[0.85cqw] rounded-full bg-white/[0.16]" />
        <span className="mx-auto h-[1.5cqw] w-[32%] rounded-full bg-white/[0.05]" />
        <span className="w-[2.6cqw]" />
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

export function Phone({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "absolute aspect-[9/19] rounded-[3.4cqw] border border-white/[0.16] bg-[#0a0c12]/90 p-[0.65cqw] shadow-[0_3cqw_8cqw_-1.5cqw_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.1)]",
        className,
      )}
    >
      <div className="relative size-full overflow-hidden rounded-[2.8cqw] bg-[#0d1018]">
        <div className="absolute left-1/2 top-[1.6%] z-20 h-[2.6%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  );
}

export function Tablet({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "absolute aspect-[4/3] rounded-[2.4cqw] border border-white/[0.14] bg-[#0a0c12]/90 p-[0.8cqw] shadow-[0_3cqw_8cqw_-2cqw_rgb(0_0_0/0.85),inset_0_1px_0_rgb(255_255_255/0.08)]",
        className,
      )}
    >
      <div className="relative size-full overflow-hidden rounded-[1.7cqw] bg-[#0d1018]">
        {children}
      </div>
    </div>
  );
}

export function Float({
  className,
  children,
  delay = 0,
}: {
  className?: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <div
      className={cn(
        "absolute z-30 animate-float rounded-[1.2cqw] border border-white/[0.12] bg-[#10131c]/75 px-[1.2cqw] py-[1cqw] shadow-[0_2cqw_5cqw_-1cqw_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl",
        className,
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn("size-[1.3cqw]", className)} fill="none">
      <circle cx="8" cy="8" r="8" fill="var(--a)" opacity="0.18" />
      <path
        d="M4.6 8.3l2.2 2.2 4.6-4.9"
        stroke="var(--a)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

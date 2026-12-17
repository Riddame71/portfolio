import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** The initials mark — a gradient ring around a dark glass core. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-grid size-8 shrink-0 place-items-center rounded-full p-px",
        "bg-[conic-gradient(from_210deg,#a5b4fc,#d8b4fe,#7dd3fc,#6ee7b7,#a5b4fc)]",
        className,
      )}
    >
      <span className="grid size-full place-items-center rounded-full bg-[#0b0d14] text-[10px] font-semibold tracking-[-0.02em] text-ink">
        {site.initials}
      </span>
    </span>
  );
}

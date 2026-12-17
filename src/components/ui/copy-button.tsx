"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Copies `value` to the clipboard. A mail link opens nothing on many desktops
 * that use webmail, so recruiters often want the address itself.
 */
export function CopyButton({
  value,
  label,
  done,
  className,
}: {
  value: string;
  /** The button's name, also shown as the browser's own hover hint. */
  label: string;
  /** Announced to screen readers after a copy. */
  done: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Blocked, or unavailable over plain http. The address is still on screen.
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <>
      {/* Named by its title: the icon is hidden, so the title is the name, and
          only the browser draws the hint. A custom hover tooltip would need
          Escape to dismiss it. */}
      <button
        type="button"
        title={label}
        onClick={copy}
        className={cn("relative inline-flex items-center justify-center", className)}
      >
        {copied ? (
          <Check aria-hidden className="size-4 text-mint" strokeWidth={2.5} />
        ) : (
          <Copy aria-hidden className="size-4" />
        )}
        <span
          aria-hidden
          className={cn(
            // Below, not above: on phones the row above holds another button.
            "pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-xs font-medium text-canvas shadow-[0_8px_24px_-8px_rgb(0_0_0/0.6)] transition-[opacity,translate,visibility] duration-200 ease-out",
            copied ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
          )}
        >
          Copied
        </span>
      </button>
      <span role="status" className="sr-only">
        {copied ? done : ""}
      </span>
    </>
  );
}

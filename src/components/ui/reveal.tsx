"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in milliseconds before the element animates in. */
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "header" | "p" | "span";
};

/**
 * Fades + lifts its children into view once, when scrolled into the viewport
 * or when keyboard focus moves inside.
 * Hidden state only applies when scripting is enabled (see globals.css), so the
 * content is always readable without JavaScript or with reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.revealed === "true") return;

    const reveal = () => {
      el.dataset.revealed = "true";
      stop();
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal();
      },
      // threshold 0: a block shows once its top edge is on screen, however tall
      // it is (the AI demo is ~1,500px, so 8% of it could stay below the fold).
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    const stop = () => {
      io.disconnect();
      el.removeEventListener("focusin", reveal);
    };
    // Keyboard focus can land on a control near the bottom edge before 8% of a
    // tall block is on screen: show the block as soon as anything in it has focus.
    el.addEventListener("focusin", reveal);
    io.observe(el);
    return stop;
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-reveal=""
      className={className}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

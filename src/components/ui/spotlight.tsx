"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Tracks the pointer across a group of `.spotlight` cards and feeds the card
 * under it its local --mx / --my coordinates, powering the glowing border and
 * sheen. Only that card is updated (the glow shows on hover only), once per
 * animation frame.
 */
export function SpotlightGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const frame = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    },
    [],
  );

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const card = (event.target as Element).closest<HTMLElement>(".spotlight");
    if (!card || !event.currentTarget.contains(card)) return;
    const { clientX, clientY } = event;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${clientX - rect.left}px`);
      card.style.setProperty("--my", `${clientY - rect.top}px`);
    });
  }

  return (
    <div className={className} onPointerMove={onPointerMove}>
      {children}
    </div>
  );
}

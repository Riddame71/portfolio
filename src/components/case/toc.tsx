"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; label: string };

/** Sticky "On this page" navigation with scroll-spy. */
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");
  const key = items.map((i) => i.id).join("|");

  useEffect(() => {
    const ids = key.split("|");
    const intersecting = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) intersecting.add(e.target.id);
          else intersecting.delete(e.target.id);
        }
        const current = ids.find((id) => intersecting.has(id));
        if (current) setActive(current);
      },
      { rootMargin: "-18% 0px -72% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [key]);

  return (
    <nav aria-label="On this page" className="sticky top-32">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">
        On this page
      </p>
      <ul className="mt-5 border-l border-line">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l py-1.5 pl-4 text-sm transition-colors duration-300",
                  isActive
                    ? "border-[var(--a)] text-ink"
                    : "border-transparent text-subtle hover:text-muted",
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

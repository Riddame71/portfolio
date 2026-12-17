import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";

export function CaseSection({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6">
      <Reveal>
        <h2
          id={`${id}-title`}
          className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-subtle"
        >
          <span
            aria-hidden
            className="h-px w-8"
            style={{ background: "linear-gradient(90deg, transparent, var(--a))" }}
          />
          {label}
        </h2>
        <div className="mt-6">{children}</div>
      </Reveal>
    </section>
  );
}

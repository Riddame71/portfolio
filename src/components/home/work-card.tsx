import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/types";
import { readingTime } from "@/content/case-studies";
import { ProductVisual } from "@/components/visuals/product-visuals";

export function WorkCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      prefetch={true}
      transitionTypes={["nav-forward"]}
      // Named "Zabihah case study" and described by the tagline, rather than
      // read as one long string of every text node in the card.
      aria-labelledby={`${study.slug}-card-title ${study.slug}-card-cta`}
      aria-describedby={`${study.slug}-card-tagline`}
      className="spotlight glass group flex h-full flex-col overflow-hidden rounded-[30px] p-2 transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1"
      style={
        {
          "--spot": `color-mix(in oklab, ${study.accent} 75%, white)`,
        } as CSSProperties
      }
    >
      <ViewTransition name={`visual-${study.slug}`} share="morph" default="none">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[24px]">
          <div className="size-full transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.035]">
            <ProductVisual slug={study.slug} accent={study.accent} accent2={study.accent2} />
          </div>
        </div>
      </ViewTransition>

      <div className="flex flex-1 flex-col gap-5 px-4 pb-4 pt-5 sm:px-5 sm:pb-5">
        <div className="flex items-start justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
          <span className="tabular-nums">{study.index}</span>
          <span className="min-w-0 text-balance text-right">{study.domain}</span>
        </div>

        <div className="flex items-start justify-between gap-5">
          <div className="min-w-0">
            <ViewTransition name={`title-${study.slug}`} share="morph" default="none">
              <h3
                id={`${study.slug}-card-title`}
                className="w-fit text-[26px] font-semibold leading-tight tracking-[-0.03em] text-ink"
              >
                {study.name}
              </h3>
            </ViewTransition>
            <p
              id={`${study.slug}-card-tagline`}
              className="mt-2 text-pretty text-[15px] leading-relaxed text-muted"
            >
              {study.tagline}
            </p>
          </div>
          <span
            aria-hidden
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-500 group-hover:border-transparent group-hover:bg-ink group-hover:text-canvas"
          >
            <ArrowUpRight className="size-[18px] transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4">
          <ul className="flex flex-wrap gap-2">
            {study.platforms.map((p) => (
              <li
                key={p}
                className="rounded-full border border-line bg-white/[0.02] px-3 py-1 text-xs text-muted"
              >
                {p}
              </li>
            ))}
          </ul>
          <span className="shrink-0 pb-1 font-mono text-[11px] text-subtle">
            {readingTime(study)} min read
          </span>
        </div>
      </div>
      <span id={`${study.slug}-card-cta`} className="sr-only">
        case study
      </span>
    </Link>
  );
}

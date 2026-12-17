import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/types";
import { ProductVisual } from "@/components/visuals/product-visuals";
import { SpotlightGroup } from "@/components/ui/spotlight";
import { Reveal } from "@/components/ui/reveal";

export function NextCase({ study }: { study: CaseStudy }) {
  return (
    <section
      aria-labelledby="next-case-title"
      className="mx-auto w-full max-w-6xl px-5 pt-24 sm:px-8 md:pt-32"
    >
      <Reveal>
        <SpotlightGroup>
          <Link
            href={`/work/${study.slug}`}
            prefetch={true}
            transitionTypes={["nav-forward"]}
            aria-labelledby="next-case-label next-case-title"
            aria-describedby="next-case-tagline"
            className="spotlight glass group grid grid-cols-1 items-stretch gap-2 overflow-hidden rounded-[32px] p-2 md:grid-cols-[0.9fr_1.1fr]"
            style={
              { "--spot": `color-mix(in oklab, ${study.accent} 75%, white)` } as CSSProperties
            }
          >
            <div className="flex flex-col justify-between gap-10 p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">
                <span id="next-case-label">Next case study</span> · {study.index}
              </p>
              <div>
                <ViewTransition name={`title-${study.slug}`} share="morph" default="none">
                  <h2
                    id="next-case-title"
                    className="w-fit max-w-full text-[clamp(1.875rem,9vw,3rem)] font-semibold leading-none tracking-[-0.04em] text-ink [overflow-wrap:anywhere]"
                  >
                    {study.name}
                  </h2>
                </ViewTransition>
                <p
                  id="next-case-tagline"
                  className="mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-muted"
                >
                  {study.tagline}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                Read case study
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </div>
            <ViewTransition name={`visual-${study.slug}`} share="morph" default="none">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[26px]">
                <div className="size-full transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.035]">
                  <ProductVisual slug={study.slug} accent={study.accent} accent2={study.accent2} />
                </div>
              </div>
            </ViewTransition>
          </Link>
        </SpotlightGroup>
      </Reveal>
    </section>
  );
}

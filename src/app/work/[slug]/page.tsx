import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import {
  caseStudies,
  getCaseStudy,
  getNextCaseStudy,
  readingTime,
} from "@/content/case-studies";
import { site } from "@/content/site";
import { jsonLd } from "@/lib/utils";
import { pageMetadata } from "@/lib/metadata";
import { PageTransition } from "@/components/site/page-transition";
import { ProductVisual } from "@/components/visuals/product-visuals";
import { ExternalButton } from "@/components/ui/button";
import { SpotlightGroup } from "@/components/ui/spotlight";
import { Reveal } from "@/components/ui/reveal";
import { CaseSection } from "@/components/case/case-section";
import { Toc, type TocItem } from "@/components/case/toc";
import { NextCase } from "@/components/case/next-case";
import { CaseStudySkeleton } from "@/components/case/case-skeleton";
import { Contact } from "@/components/home/contact";

/** Every case study is fully prerendered — no request-time rendering. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study not found" };
  return pageMetadata({
    title: `${study.name} case study`,
    // Kept under the ~160 characters search results show.
    description: `${study.tagline}. A case study by ${site.name}.`,
    path: `/work/${study.slug}`,
    type: "article",
  });
}

function tocFor(featuresLabel: string, hasDecisions: boolean): TocItem[] {
  return [
    { id: "overview", label: "Overview" },
    { id: "challenge", label: "The challenge" },
    { id: "role", label: "My role" },
    { id: "approach", label: "Approach" },
    { id: "shipped", label: featuresLabel },
    ...(hasDecisions ? [{ id: "decisions", label: "Key decisions" }] : []),
    { id: "glance", label: "At a glance" },
    { id: "outcomes", label: "Outcomes" },
    { id: "learnings", label: "What I learned" },
  ];
}

/**
 * The page shell stays URL-independent so every link to /work/[slug] can share
 * one prefetched App Shell. The study itself reads `params` inside Suspense:
 * prerendered per slug for direct visits, and resolved ahead of the click by
 * the per-link prefetch on work cards (`<Link prefetch>`), so navigations are
 * instant and the skeleton only shows if that prefetch hasn't landed yet.
 */
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <PageTransition>
      <Suspense fallback={<CaseStudySkeleton />}>
        <CaseStudy params={params} />
      </Suspense>
      <Contact compact />
    </PageTransition>
  );
}

async function CaseStudy({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const next = getNextCaseStudy(study.slug);
  const minutes = readingTime(study);
  const decisions = study.decisions ?? [];
  const featuresLabel = study.featuresLabel ?? "What we shipped";
  const sections = tocFor(featuresLabel, decisions.length > 0);

  const meta = [
    { label: "Role", value: study.role },
    { label: "Scope", value: study.scope },
    { label: "Platforms", value: study.platforms.join(" · ") },
    study.duration
      ? { label: "Duration", value: study.duration }
      : { label: "Product by", value: study.company },
  ];

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${study.name} case study — ${study.tagline}`,
    description: study.summary,
    url: `${site.url}/work/${study.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url, sameAs: [site.linkedin] },
    about: { "@type": "SoftwareApplication", name: study.name, url: study.url },
    keywords: study.tags.join(", "),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleLd) }} />
      <div
        aria-hidden
        className="reading-progress fixed inset-x-0 top-0 z-[55] h-[2px]"
        style={{ background: `linear-gradient(90deg, ${study.accent}, ${study.accent2})` }}
      />

      <article
        style={{ "--a": study.accent, "--b": study.accent2 } as CSSProperties}
        aria-labelledby="case-title"
      >
        {/* ── Hero ───────────────────────────────────────── */}
        <header className="relative mx-auto w-full max-w-6xl px-5 pt-32 sm:px-8 md:pt-40">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[120%] -translate-x-1/2 opacity-70"
            style={{
              background: `radial-gradient(45% 55% at 30% 30%, color-mix(in oklab, ${study.accent} 22%, transparent), transparent 70%), radial-gradient(35% 45% at 80% 20%, color-mix(in oklab, ${study.accent2} 16%, transparent), transparent 70%)`,
            }}
          />
          <Link
            href="/#work"
            transitionTypes={["nav-back"]}
            className="group inline-flex animate-rise items-center gap-2 rounded-full py-1 pr-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            All work
          </Link>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p
                className="animate-rise font-mono text-[11px] uppercase tracking-[0.22em] text-subtle"
                style={{ animationDelay: "80ms" }}
              >
                {/* The short segments stay whole, so "4 min" and "read" never split. */}
                <span className="whitespace-nowrap">Case study {study.index}</span>
                <span aria-hidden className="mx-2 text-white/20">/</span>
                {study.domain}
                <span aria-hidden className="mx-2 text-white/20">/</span>
                <span className="whitespace-nowrap">{minutes} min read</span>
              </p>
              <ViewTransition name={`title-${study.slug}`} share="morph" default="none">
                <h1
                  id="case-title"
                  className="mt-5 w-fit max-w-full text-[clamp(2.5rem,8.5vw,6.25rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-shine [overflow-wrap:anywhere]"
                >
                  {study.name}
                </h1>
              </ViewTransition>
              <p
                className="mt-7 max-w-2xl animate-rise text-pretty text-xl leading-snug text-muted md:text-2xl"
                style={{ animationDelay: "160ms" }}
              >
                {study.tagline}
              </p>
              <div
                className="glass-subtle mt-8 flex max-w-2xl animate-rise flex-col gap-2 rounded-2xl p-4 sm:flex-row sm:gap-5 sm:p-5"
                style={{ animationDelay: "220ms" }}
              >
                <span
                  className="shrink-0 pt-0.5 font-mono text-[10px] uppercase tracking-[0.2em]"
                  style={{ color: study.accent }}
                >
                  TL;DR
                </span>
                <p className="text-pretty text-[15px] leading-relaxed text-ink/85">{study.summary}</p>
              </div>
            </div>

            <dl
              className="grid animate-rise grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line"
              style={{ animationDelay: "240ms" }}
            >
              {meta.map((m) => (
                <div key={m.label} className="flex flex-col gap-1.5 bg-[#090b11]/90 p-5 backdrop-blur-xl">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">{m.label}</dt>
                  <dd className="text-[14.5px] leading-snug text-ink">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        {/* ── Visual ─────────────────────────────────────── */}
        <div className="mx-auto mt-14 w-full max-w-6xl px-5 sm:px-8">
          <div className="glass rounded-[34px] p-2">
            <ViewTransition name={`visual-${study.slug}`} share="morph" default="none">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[28px]">
                <ProductVisual slug={study.slug} accent={study.accent} accent2={study.accent2} />
              </div>
            </ViewTransition>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-2">
            <p className="text-xs text-subtle">
              Abstract illustration of the product — not a screenshot.
            </p>
            <ExternalButton href={study.url} variant="glass" className="h-10 px-5">
              Visit {study.urlLabel}
            </ExternalButton>
          </div>
        </div>

        {/* ── Body ───────────────────────────────────────── */}
        <div className="mx-auto mt-24 grid w-full max-w-6xl grid-cols-1 gap-16 px-5 sm:px-8 md:mt-32 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-20">
          <aside className="hidden lg:block">
            <Toc items={sections} />
          </aside>

          <div className="flex min-w-0 flex-col gap-24 md:gap-28">
            <CaseSection id="overview" label="Overview">
              <p className="text-pretty text-2xl font-medium leading-[1.45] tracking-[-0.02em] text-ink/90 md:text-[28px]">
                {study.overview}
              </p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Skills and themes">
                {study.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full px-3 py-1 text-xs text-ink/85 ring-1 ring-inset"
                    style={{
                      background: `color-mix(in oklab, ${study.accent} 9%, transparent)`,
                      boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${study.accent} 26%, transparent)`,
                    }}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </CaseSection>

            <CaseSection id="challenge" label="The challenge">
              <blockquote className="relative border-l-2 pl-6 text-pretty text-lg leading-relaxed text-muted md:text-xl" style={{ borderColor: study.accent }}>
                {study.challenge}
              </blockquote>
            </CaseSection>

            <CaseSection id="role" label="My role">
              <p className="text-pretty text-lg leading-relaxed text-muted">{study.myRole}</p>
              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {study.responsibilities.map((r) => (
                  <li key={r} className="glass-subtle flex items-start gap-3 rounded-2xl p-4 text-[15px] leading-snug text-ink/90">
                    <span
                      className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full"
                      style={{ background: `color-mix(in oklab, ${study.accent} 18%, transparent)` }}
                    >
                      <Check aria-hidden className="size-3" strokeWidth={3} style={{ color: study.accent }} />
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </CaseSection>

            <CaseSection id="approach" label="Approach">
              <ol className="relative flex flex-col gap-10 pl-10">
                <span
                  aria-hidden
                  className="absolute bottom-2 left-[9px] top-2 w-px"
                  style={{ background: `linear-gradient(180deg, ${study.accent}, color-mix(in oklab, ${study.accent2} 40%, transparent))` }}
                />
                {study.approach.map((s) => (
                  <li key={s.step} className="relative">
                    <span
                      aria-hidden
                      className="absolute -left-10 top-1 grid size-[19px] place-items-center rounded-full border bg-canvas"
                      style={{ borderColor: `color-mix(in oklab, ${study.accent} 60%, transparent)` }}
                    >
                      <span className="size-1.5 rounded-full" style={{ background: study.accent }} />
                    </span>
                    <p className="font-mono text-xs tabular-nums text-subtle">{s.step}</p>
                    <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-ink">{s.title}</h3>
                    <p className="mt-2.5 max-w-2xl text-pretty text-[15.5px] leading-relaxed text-muted">{s.body}</p>
                  </li>
                ))}
              </ol>
            </CaseSection>

            <CaseSection id="shipped" label={featuresLabel}>
              <SpotlightGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {study.features.map((f, i) => (
                  <div
                    key={f.title}
                    className="spotlight glass rounded-[22px] p-6"
                    style={{ "--spot": `color-mix(in oklab, ${study.accent} 75%, white)` } as CSSProperties}
                  >
                    <span className="font-mono text-[11px] tabular-nums" style={{ color: study.accent }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-[17px] font-semibold tracking-tight text-ink">{f.title}</h3>
                    <p className="mt-2 text-pretty text-[14.5px] leading-relaxed text-muted">{f.body}</p>
                  </div>
                ))}
              </SpotlightGroup>
            </CaseSection>

            {decisions.length > 0 ? (
              <CaseSection id="decisions" label="Key decisions">
                <div className="grid grid-cols-1 gap-4">
                  {decisions.map((d, i) => (
                    <div key={d.title} className="glass rounded-[22px] p-6 sm:p-7">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] tabular-nums" style={{ color: study.accent }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-[17px] font-semibold tracking-tight text-ink">{d.title}</h3>
                      </div>
                      <dl className="mt-5 flex flex-col gap-4">
                        {(
                          [
                            ["Options", d.options, "text-muted"],
                            ["Decision", d.decision, "text-ink"],
                            ["Why", d.why, "text-muted"],
                          ] as const
                        ).map(([term, text, tone]) => (
                          <div key={term} className="grid grid-cols-1 gap-1.5 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-6">
                            <dt className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle sm:pt-[5px]">{term}</dt>
                            <dd className={`text-pretty text-[15px] leading-relaxed ${tone}`}>{text}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </CaseSection>
            ) : null}

            <CaseSection id="glance" label="At a glance">
              <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
                {study.highlights.map((h) => (
                  <div key={h.label} className="flex flex-col gap-2 bg-[#090b11]/90 p-6 backdrop-blur-xl">
                    <dt className="order-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">{h.label}</dt>
                    <dd className="order-1 text-pretty text-2xl font-semibold tracking-[-0.03em] text-ink md:text-[28px]">
                      {h.value}
                    </dd>
                    {h.note ? <p className="order-3 text-xs leading-relaxed text-subtle">{h.note}</p> : null}
                  </div>
                ))}
              </dl>
            </CaseSection>

            <CaseSection id="outcomes" label="Outcomes">
              <ul className="flex flex-col divide-y divide-line border-y border-line">
                {study.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-4 py-5 text-pretty text-[16.5px] leading-relaxed text-ink/90">
                    <ArrowRight aria-hidden className="mt-1 size-4 shrink-0" style={{ color: study.accent }} />
                    {o}
                  </li>
                ))}
              </ul>
            </CaseSection>

            <CaseSection id="learnings" label="What I learned">
              <ol className="grid gap-4">
                {study.learnings.map((l, i) => (
                  <li key={l} className="glass flex items-start gap-5 rounded-[22px] p-6">
                    <span className="font-serif text-4xl italic leading-none text-gradient">
                      {i + 1}
                    </span>
                    <p className="text-pretty text-[16px] leading-relaxed text-ink/90">{l}</p>
                  </li>
                ))}
              </ol>
            </CaseSection>
          </div>
        </div>
      </article>

      <NextCase study={next} />
      <Reveal className="mx-auto mt-10 flex w-full max-w-6xl justify-center px-5 sm:px-8">
        <Link
          href="/#work"
          transitionTypes={["nav-back"]}
          className="link-underline inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
        >
          <ArrowLeft aria-hidden className="size-4" /> Back to all work
        </Link>
      </Reveal>
    </>
  );
}

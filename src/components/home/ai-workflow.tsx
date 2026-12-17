import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { aiWorkflow } from "@/content/ai-workflow";
import { Accent, Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightGroup } from "@/components/ui/spotlight";
import { AiReviewDemo } from "./ai-review-demo";

export function AiWorkflow() {
  const { shippedAi } = aiWorkflow;
  return (
    <section
      id="ai"
      aria-labelledby="ai-title"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32"
    >
      <SectionHeading
        id="ai-title"
        eyebrow={aiWorkflow.eyebrow}
        title={
          <>
            {/* One text node with its trailing space: a separate " " node is dropped
                from the heading's accessible name ("drafts,not"). */}
            {`${aiWorkflow.title} `}
            <Accent>{aiWorkflow.titleAccent}</Accent>
          </>
        }
        description={aiWorkflow.description}
      />

      <Reveal className="mt-14 md:mt-16">
        <AiReviewDemo />
      </Reveal>

      <SpotlightGroup className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Reveal as="article" className="h-full">
          <div className="spotlight glass relative flex h-full flex-col overflow-hidden rounded-[26px] p-7 sm:p-9">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full opacity-60 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, rgb(251 191 36 / 0.3), rgb(251 146 60 / 0.12), transparent)",
              }}
            />
            <Eyebrow className="relative">{shippedAi.eyebrow}</Eyebrow>
            <h3 className="relative mt-5 text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[28px]">
              {shippedAi.title}
            </h3>
            <p className="relative mt-4 text-pretty text-[15px] leading-relaxed text-muted sm:text-base">
              {shippedAi.body}
            </p>
            <figure className="relative mt-7 border-l-2 border-amber-300/60 pl-5">
              <figcaption className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                My takeaway
              </figcaption>
              <blockquote className="mt-2 text-balance font-serif text-[23px] italic leading-snug text-amber-100 sm:text-[26px]">
                {shippedAi.takeaway}
              </blockquote>
            </figure>
            <div className="relative mt-auto pt-8">
              <Link
                href={shippedAi.href}
                prefetch={true}
                transitionTypes={["nav-forward"]}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink"
              >
                <span className="link-underline">{shippedAi.linkLabel}</span>
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal as="article" delay={120} className="h-full">
          <div className="spotlight glass flex h-full flex-col rounded-[26px] p-7 sm:p-9">
            <Eyebrow>Guardrails</Eyebrow>
            <h3 className="mt-5 text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[28px]">
              {aiWorkflow.guardrailsTitle}
            </h3>
            <ul className="mt-7 flex flex-col gap-5">
              {aiWorkflow.guardrails.map((rule) => (
                <li key={rule.title} className="flex items-start gap-3">
                  <span className="mt-[3px] grid size-[18px] shrink-0 place-items-center rounded-full bg-mint/15">
                    <Check aria-hidden className="size-3 text-mint" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="text-[15px] font-medium leading-snug text-ink">{rule.title}</p>
                    <p className="mt-1 text-pretty text-[14px] leading-relaxed text-muted">{rule.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </SpotlightGroup>
    </section>
  );
}

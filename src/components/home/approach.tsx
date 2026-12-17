import { Compass, ListChecks, Rocket, Workflow, type LucideIcon } from "lucide-react";
import { approach } from "@/content/site";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightGroup } from "@/components/ui/spotlight";

// Keyed by step title, so a step added in site.ts without an icon fails type-checking.
const icons = {
  Discover: Compass,
  Define: ListChecks,
  Deliver: Workflow,
  "Launch & learn": Rocket,
} satisfies Record<(typeof approach)[number]["title"], LucideIcon>;

export function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32"
    >
      <SectionHeading
        id="approach-title"
        eyebrow="How I work"
        title={
          <>
            A calm, repeatable path from <Accent>idea to impact.</Accent>
          </>
        }
        description="Every product is different, but the way I earn clarity isn't. Four stages, each with artifacts the whole team can see and challenge."
      />

      <div className="relative mt-16">
        <div
          aria-hidden
          className="absolute left-[12.5%] right-[12.5%] top-[27px] hidden h-px overflow-hidden bg-line lg:block"
        >
          <div className="h-full w-1/3 animate-marquee bg-gradient-to-r from-transparent via-accent/70 to-transparent [animation-duration:6s]" />
        </div>

        <SpotlightGroup className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {approach.map((step, i) => {
            const Icon = icons[step.title];
            return (
              // Each card spans five rows of the shared grid (subgrid), so the chips and
              // the With AI footers line up across a row of cards.
              <Reveal key={step.step} delay={i * 110} as="article" className="row-span-5 grid grid-rows-subgrid gap-y-0">
                <div className="spotlight glass row-span-5 grid grid-rows-subgrid gap-y-0 rounded-[26px] p-6">
                  <div className="flex items-center justify-between">
                    <span className="relative grid size-[54px] place-items-center rounded-2xl border border-white/10 bg-[#0b0d14] text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]">
                      <Icon aria-hidden className="size-[22px] text-accent" strokeWidth={1.6} />
                    </span>
                    <span className="font-mono text-xs tabular-nums text-subtle">{step.step}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{step.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.body}</p>
                  {/* content-start: the list fills its shared row, but the chips keep their height. */}
                  <ul className="mt-6 flex flex-wrap content-start gap-1.5 pt-1" aria-label={`${step.title} outputs`}>
                    {step.outputs.map((o) => (
                      <li
                        key={o}
                        className="rounded-full bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-subtle ring-1 ring-inset ring-white/[0.06]"
                      >
                        {o}
                      </li>
                    ))}
                  </ul>
                  {/* How AI fits this stage. */}
                  <div className="pt-6">
                    <div className="border-t border-line pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">With AI</p>
                      <p className="mt-2 text-[14px] font-medium leading-snug text-ink/90">{step.withAi.title}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </SpotlightGroup>
      </div>
    </section>
  );
}

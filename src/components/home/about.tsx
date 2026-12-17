import { Check } from "lucide-react";
import { capabilities, engineerEdge, journey, toolkit } from "@/content/site";
import { Accent, Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightGroup } from "@/components/ui/spotlight";

function GherkinPanel() {
  const colors: Record<string, string> = {
    "Feature:": "text-[#d8b4fe]",
    "Scenario:": "text-[#d8b4fe]",
    Given: "text-[#7dd3fc]",
    When: "text-[#fbbf24]",
    Then: "text-[#6ee7b7]",
    And: "text-[#a3a9b6]",
  };
  // Steps are every line after the Feature and Scenario headers.
  const steps = engineerEdge.gherkin.filter((l) => l.k !== "Feature:" && l.k !== "Scenario:").length;
  return (
    <figure className="glass relative h-full overflow-hidden rounded-[26px]">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-line px-5 py-3.5">
        <span aria-hidden className="hidden size-2.5 rounded-full bg-white/15 min-[400px]:block" />
        <span aria-hidden className="hidden size-2.5 rounded-full bg-white/15 min-[400px]:block" />
        <span aria-hidden className="hidden size-2.5 rounded-full bg-white/15 min-[400px]:block" />
        <figcaption className="whitespace-nowrap font-mono text-[11px] text-subtle min-[400px]:ml-3">
          find-nearby.feature
        </figcaption>
        <span className="ml-auto whitespace-nowrap rounded-full bg-mint/10 px-2 py-0.5 font-mono text-[10px] text-mint ring-1 ring-inset ring-mint/20">
          {steps} / {steps} passing
        </span>
      </div>
      {/* Phones wrap long lines under their keyword; wider screens keep one line each. */}
      <pre className="whitespace-pre-wrap break-words px-5 py-5 font-mono text-[12.5px] leading-[1.9] sm:overflow-x-auto sm:whitespace-pre sm:text-[13px]">
        <code>
          {engineerEdge.gherkin.map((line, i) => {
            const indent =
              line.k === "Feature:" ? "" : line.k === "Scenario:" ? "pl-[2ch]" : "pl-[4ch]";
            return (
              <span key={i} className="grid grid-cols-[2rem_minmax(0,1fr)]">
                <span aria-hidden className="select-none pr-4 text-right text-white/20">
                  {i + 1}
                </span>
                <span className={indent}>
                  <span className={colors[line.k]}>{line.k}</span>{" "}
                  <span className="text-ink/90">{line.v}</span>
                </span>
              </span>
            );
          })}
          <span aria-hidden className="grid grid-cols-[2rem_minmax(0,1fr)]">
            <span className="select-none pr-4 text-right text-white/20">
              {engineerEdge.gherkin.length + 1}
            </span>
            <span>
              <span className="inline-block h-4 w-2 translate-y-[3px] animate-blink bg-accent/80" />
            </span>
          </span>
        </code>
      </pre>
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(110 231 183 / 0.35), transparent)" }}
      />
    </figure>
  );
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32"
    >
      <SectionHeading
        id="about-title"
        eyebrow="About"
        title={
          <>
            Analyst. Owner. <Accent>Engineer by background.</Accent>
          </>
        }
        description="I'm at my best in the room with clients and stakeholders: running the demo, hearing the objection and deciding what, if anything, it should change. My engineering years mean I can then define that change so the team can build and test it."
      />

      {/* Engineer edge */}
      <div className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Reveal className="h-full">
          <div className="glass flex h-full flex-col rounded-[26px] p-7 sm:p-9">
            <Eyebrow>The engineer&apos;s edge</Eyebrow>
            <h3 className="mt-5 text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[28px]">
              {engineerEdge.title}
            </h3>
            {engineerEdge.body.map((p) => (
              <p key={p} className="mt-4 text-pretty text-[15px] leading-relaxed text-muted sm:text-base">
                {p}
              </p>
            ))}
            <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {engineerEdge.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-snug text-ink/90">
                  <span className="mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full bg-accent/15">
                    <Check aria-hidden className="size-3 text-accent" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={120} className="h-full">
          <GherkinPanel />
        </Reveal>
      </div>

      {/* Capabilities */}
      <SpotlightGroup className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((cap, i) => (
          <Reveal key={cap.title} delay={i * 90} as="article" className="h-full">
            <div className="spotlight glass flex h-full flex-col rounded-[26px] p-6">
              <span className="font-mono text-xs tabular-nums text-subtle">0{i + 1}</span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">{cap.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{cap.body}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {cap.tags.map((t) => (
                  <li key={t} className="rounded-full bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-subtle ring-1 ring-inset ring-white/[0.06]">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </SpotlightGroup>

      {/* Career arc */}
      <Reveal className="mt-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Eyebrow>Career arc</Eyebrow>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
              From writing the code to <Accent>owning the product.</Accent>
            </h3>
          </div>
        </div>
        <ol className="relative mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          <span
            aria-hidden
            className="absolute left-[11px] top-3 h-[calc(100%-24px)] w-px bg-gradient-to-b from-white/5 via-accent/40 to-accent md:left-0 md:right-0 md:top-[11px] md:h-px md:w-auto md:bg-gradient-to-r"
          />
          {journey.map((step, i) => {
            const current = i === journey.length - 1;
            return (
              <li key={step.title} className="relative pl-10 md:pl-0 md:pt-10">
                <span
                  aria-hidden
                  className={`absolute left-0 top-0.5 grid size-[23px] place-items-center rounded-full border md:top-0 ${
                    current
                      ? "border-accent/60 bg-accent/20 shadow-[0_0_24px_rgb(165_180_252/0.6)]"
                      : "border-white/15 bg-canvas"
                  }`}
                >
                  <span className={`size-2 rounded-full ${current ? "bg-accent" : "bg-white/30"}`} />
                </span>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
                  {current ? "Now" : `Step 0${i + 1}`}
                </p>
                <h4 className={`mt-2 text-lg font-semibold tracking-tight ${current ? "text-gradient" : "text-ink"}`}>
                  {step.title}
                </h4>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{step.body}</p>
              </li>
            );
          })}
        </ol>
      </Reveal>

      {/* Toolkit */}
      <Reveal className="mt-24">
        <div className="glass rounded-[26px] p-7 sm:p-9">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[200px_minmax(0,1fr)]">
            <div>
              <Eyebrow>Toolkit</Eyebrow>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                The tools, AI and methods I work with.
              </p>
            </div>
            <div className="flex flex-col gap-7">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-subtle">Tools</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {toolkit.tools.map((t) => (
                    <li key={t} className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-sm text-ink/90 transition-colors hover:border-white/20 hover:bg-white/[0.06]">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-subtle">AI</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {toolkit.ai.named.map((t) => (
                    <li key={t} className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-sm text-ink/90 transition-colors hover:border-white/20 hover:bg-white/[0.06]">
                      {t}
                    </li>
                  ))}
                  {toolkit.ai.practices.map((t) => (
                    <li key={t} className="rounded-full border border-mint/15 bg-mint/[0.05] px-3.5 py-1.5 text-sm text-ink/90 transition-colors hover:border-mint/30 hover:bg-mint/[0.09]">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-subtle">Methods</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {toolkit.methods.map((t) => (
                    <li key={t} className="rounded-full border border-accent/15 bg-accent/[0.05] px-3.5 py-1.5 text-sm text-ink/90 transition-colors hover:border-accent/30 hover:bg-accent/[0.09]">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

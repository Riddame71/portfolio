import { caseStudies } from "@/content/case-studies";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightGroup } from "@/components/ui/spotlight";
import { WorkCard } from "./work-card";

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-40 -z-10 h-[60%] w-[110%] -translate-x-1/2 opacity-60"
        style={{
          background:
            "radial-gradient(40% 40% at 20% 30%, rgb(99 102 241 / 0.16), transparent 70%), radial-gradient(35% 35% at 80% 60%, rgb(34 211 238 / 0.12), transparent 70%), radial-gradient(40% 40% at 40% 90%, rgb(168 85 247 / 0.12), transparent 70%)",
        }}
      />
      <SectionHeading
        id="work-title"
        eyebrow="Selected work"
        title={
          <>
            Six products across <Accent>six domains.</Accent>
          </>
        }
        description="A halal food guide used around the world, a national utility's customer app, enterprise SaaS, AI logistics, life-sciences intelligence and a restaurant back office — each taken from discovery to release."
      />

      <SpotlightGroup className="mt-14 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 md:gap-6">
        {caseStudies.map((study, i) => (
          <Reveal key={study.slug} delay={(i % 2) * 120} className="h-full">
            <WorkCard study={study} />
          </Reveal>
        ))}
      </SpotlightGroup>
    </section>
  );
}

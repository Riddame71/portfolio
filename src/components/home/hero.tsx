import { ArrowDown } from "lucide-react";
import { heroStats, site } from "@/content/site";
import { AnchorButton, ExternalButton } from "@/components/ui/button";
import { StoryCard } from "./story-card";

function Words({
  text,
  start = 0,
  step = 70,
  className,
}: {
  text: string;
  start?: number;
  step?: number;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span
            className={`inline-block animate-word ${className ?? ""}`}
            style={{ animationDelay: `${start + i * step}ms` }}
          >
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 sm:px-8 md:pt-40 lg:pb-24"
    >
      <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-14">
        <div className="flex flex-col items-start">
          <p
            className="glass-subtle inline-flex animate-rise items-center gap-2.5 rounded-full py-1.5 pl-2.5 pr-3.5 text-[13px] text-muted"
            style={{ animationDelay: "0ms" }}
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping-soft rounded-full bg-mint" />
              <span className="relative size-2 rounded-full bg-mint" />
            </span>
            {site.availability}
          </p>

          <h1
            id="hero-title"
            // Below 400px the size follows the width, so the headline stays on three lines.
            className="mt-7 text-[clamp(2rem,10.2vw,2.55rem)] font-semibold leading-[1] tracking-[-0.045em] sm:text-[clamp(2.55rem,5.2vw,4.25rem)]"
          >
            <span className="sr-only">{site.name} — </span>
            <span className="lg:block">
              <Words text="The product person" start={120} className="text-shine" />
            </span>{" "}
            <span className="lg:block">
              <Words text="who speaks" start={330} className="text-shine" />
            </span>{" "}
            <span
              className="inline-block animate-word text-balance font-serif text-[1.1em] font-normal italic leading-[1.02] tracking-[-0.01em] text-gradient pr-[0.08em]"
              style={{ animationDelay: "470ms" }}
            >
              business, code and AI.
            </span>
          </h1>

          <p
            className="mt-7 max-w-xl animate-rise text-pretty text-[17px] leading-relaxed text-muted md:text-lg"
            style={{ animationDelay: "650ms" }}
          >
            I&apos;m <span className="text-ink">{site.name}</span> — a Product Owner and
            Business Analyst who started as a developer and QA automation engineer. On six
            live products, I&apos;ve turned client conversations into clear priorities and
            testable requirements. I use Claude and ChatGPT every day, and nothing they
            draft reaches the team unchecked.
          </p>

          <div
            className="mt-9 flex animate-rise flex-wrap items-center gap-3"
            style={{ animationDelay: "800ms" }}
          >
            {/* Phones get a shorter LinkedIn label, so both fit on one row and the
                contact action stays on the first screen (the nav's "Let's talk" is hidden there). */}
            <AnchorButton href="#work" className="max-sm:px-5">
              View case studies
            </AnchorButton>
            <ExternalButton href={site.linkedin} variant="glass" className="max-sm:px-5">
              <span className="sm:hidden">LinkedIn</span>
              <span className="hidden sm:inline">Connect on LinkedIn</span>
            </ExternalButton>
          </div>

          <a
            href="#ai"
            className="group mt-6 inline-flex animate-rise items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
            style={{ animationDelay: "880ms" }}
          >
            <span className="link-underline">See how I work with AI</span>
            <ArrowDown
              aria-hidden
              className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>
        </div>

        <div className="animate-rise" style={{ animationDelay: "500ms" }}>
          <StoryCard />
        </div>
      </div>

      <dl
        className="mt-20 grid animate-rise grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:mt-24 md:grid-cols-4"
        style={{ animationDelay: "950ms" }}
      >
        {heroStats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-1.5 bg-canvas/80 px-5 py-6 backdrop-blur-xl sm:px-7 sm:py-7">
            <dt className="order-2 text-[13px] leading-snug text-subtle">{stat.label}</dt>
            <dd className="order-1 text-3xl font-semibold tracking-tight text-shine sm:text-4xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

import { testimonials } from "@/content/site";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

/** Renders only when real testimonials are added in src/content/site.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section
      aria-labelledby="testimonials-title"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-28"
    >
      <SectionHeading
        id="testimonials-title"
        eyebrow="Kind words"
        title={
          <>
            What it&apos;s like to <Accent>work with me.</Accent>
          </>
        }
      />
      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={(i % 2) * 120} className="h-full">
            <figure className="glass flex h-full flex-col justify-between gap-8 rounded-[26px] p-7 sm:p-8">
              <blockquote className="text-pretty text-lg leading-relaxed text-ink/90">
                <span aria-hidden className="mr-1 font-serif text-3xl italic text-gradient">
                  “
                </span>
                {t.quote}
              </blockquote>
              <figcaption className="text-sm">
                <span className="font-medium text-ink">{t.name}</span>
                <span className="block text-subtle">
                  {t.title}
                  {t.company ? ` · ${t.company}` : ""}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

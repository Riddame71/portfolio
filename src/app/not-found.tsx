import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Accent, Eyebrow } from "@/components/ui/section-heading";

// Next.js adds the noindex robots tag to 404 responses itself.
export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80dvh] w-full max-w-3xl flex-col items-center justify-center px-5 pb-16 pt-36 text-center sm:px-8">
      <Eyebrow>404 · Out of scope</Eyebrow>
      <h1 className="mt-6 text-balance text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-shine">
        This page didn&apos;t make <Accent>the sprint.</Accent>
      </h1>
      <p className="mt-6 max-w-md text-pretty text-muted">
        The link may be old, or the page has moved. Everything worth seeing is one
        click away.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/#work" variant="glass" icon="none">
          See the work
        </ButtonLink>
      </div>
    </section>
  );
}

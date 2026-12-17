import { Mail } from "lucide-react";
import { site } from "@/content/site";
import { ExternalButton } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Accent, Eyebrow } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function Contact({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id={compact ? undefined : "contact"}
      aria-labelledby={compact ? "cta-title" : "contact-title"}
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32"
    >
      <Reveal>
        <div className="glass relative overflow-hidden rounded-[36px] px-4 py-16 text-center sm:px-12 md:py-24">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="aurora-blob animate-aurora left-[-10%] top-[-40%] h-[120%] w-[60%] bg-[radial-gradient(closest-side,rgb(99_102_241/0.32),transparent)]" />
            <div className="aurora-blob animate-aurora-rev right-[-10%] top-[-20%] h-[120%] w-[55%] bg-[radial-gradient(closest-side,rgb(34_211_238/0.2),transparent)]" />
            <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
          </div>

          <div className="relative flex flex-col items-center">
            <Eyebrow>{compact ? "Like what you see?" : "Contact"}</Eyebrow>
            <h2
              id={compact ? "cta-title" : "contact-title"}
              className="mt-6 max-w-4xl text-balance text-[clamp(2.2rem,5.4vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-shine"
            >
              Have a product that needs an owner? <Accent>Let&apos;s talk.</Accent>
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted md:text-lg">
              I&apos;m open to Product Manager, Product Owner and Business Analyst roles. If you&apos;re
              building something people rely on, I&apos;d love to hear about it.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <ExternalButton href={site.linkedin}>Connect on LinkedIn</ExternalButton>
              {/* One pill, two actions: the address opens a mail app, and the
                  copy button covers desktops where that opens nothing. Below
                  360px the icon goes and the text shrinks, so the address
                  stays on one line. */}
              <div className="glass inline-flex h-12 items-center rounded-full">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-full items-center gap-2 whitespace-nowrap rounded-l-full pl-5 pr-3.5 text-sm font-medium text-ink transition-colors hover:bg-white/[0.07] focus-visible:outline-offset-[-3px] max-[360px]:text-[13px] sm:pl-6 sm:pr-4"
                >
                  <Mail aria-hidden className="size-4 max-[360px]:hidden" />
                  {site.email}
                </a>
                <span aria-hidden className="h-5 w-px bg-white/15" />
                <CopyButton
                  value={site.email}
                  label="Copy email address"
                  done="Email address copied"
                  className="h-full rounded-r-full pl-3 pr-4 text-muted transition-colors hover:bg-white/[0.07] hover:text-ink focus-visible:outline-offset-[-3px]"
                />
              </div>
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-subtle">
              {site.domain}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

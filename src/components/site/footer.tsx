import { cacheLife } from "next/cache";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { Monogram } from "./monogram";

async function getYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();

  return (
    <footer className="relative mx-auto w-full max-w-6xl px-5 pb-10 pt-10 sm:px-8">
      <div className="flex flex-col gap-6 border-t border-line pt-8 text-sm text-subtle md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Monogram className="size-7" />
          <p>
            © {year} {site.name}
            <span aria-hidden className="mx-2 text-white/20">
              /
            </span>
            <span className="text-muted">{site.domain}</span>
          </p>
        </div>
        <div className="flex items-center gap-6">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1 text-muted hover:text-ink"
          >
            LinkedIn <ArrowUpRight aria-hidden className="size-3.5" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={`mailto:${site.email}`}
            className="link-underline inline-flex items-center gap-1 text-muted hover:text-ink"
          >
            Email <Mail aria-hidden className="size-3.5" />
          </a>
          <a
            href="#top"
            className="link-underline inline-flex items-center gap-1 text-muted hover:text-ink"
          >
            Back to top <ArrowUp aria-hidden className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

import { NextResponse, type NextRequest } from "next/server";
import { caseStudySlugs } from "@/content/slugs";

const known = new Set<string>(caseStudySlugs);

/**
 * Sends unknown case-study URLs (e.g. /work/typo) to the one prerendered 404
 * page, with a 404 status.
 *
 * Without this, each junk slug is rendered on demand and stored as its own
 * cache entry, and a notFound() that fires after streaming has started answers
 * 200 with a noindex tag (see "Status codes" in the Next.js loading.js docs).
 *
 * The matcher skips the six known slugs, including Next's own forms of them
 * (".rsc", ".segments/..."), so their pages never pass through here. Keep its
 * list in step with src/content/slugs.ts. If the two drift, the check below
 * still lets every known slug through, so nothing breaks.
 */
export function proxy(request: NextRequest) {
  // "/work/zabihah" -> "zabihah"; also tolerates suffixes like ".rsc".
  const slug = request.nextUrl.pathname.split("/")[2]?.split(".")[0];
  if (slug && !known.has(slug)) {
    return NextResponse.rewrite(new URL("/404", request.url));
  }
}

export const config = {
  matcher: [
    "/work/((?!(?:zabihah|cloudpager|biomedtracker|packagex|saudi-energy|meal-dynamics)(?:[/.]|$)).+)",
  ],
};

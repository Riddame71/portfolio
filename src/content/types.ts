import type { CaseStudySlug } from "./slugs";

export type CaseStudy = {
  slug: CaseStudySlug;
  /** Display order, e.g. "01". */
  index: string;
  name: string;
  /** Organization that owns the product. */
  company: string;
  /** Public product URL. */
  url: string;
  urlLabel: string;
  tagline: string;
  /** Short summary for the work card (≈ 200 chars). */
  summary: string;
  /** Short domain label, e.g. "Food-tech · Marketplace". */
  domain: string;
  /** Short scope label, e.g. "0 → 1 · End-to-end ownership". */
  scope: string;
  role: string;
  platforms: string[];
  duration?: string;
  /** Primary + secondary accent colors used across the case study. */
  accent: string;
  accent2: string;
  tags: string[];
  overview: string;
  challenge: string;
  myRole: string;
  responsibilities: string[];
  approach: { step: string; title: string; body: string }[];
  features: { title: string; body: string }[];
  /**
   * Heading for the features section. Defaults to "What we shipped"; use
   * "Capabilities I owned" for products that existed before you joined.
   */
  featuresLabel?: string;
  /** Facts shown as stat tiles: scope facts, or public facts with a source. */
  highlights: { label: string; value: string; note?: string }[];
  outcomes: string[];
  learnings: string[];
  /** Optional "Key decisions" cards: the options weighed, the call made and why. */
  decisions?: { title: string; options: string; decision: string; why: string }[];
};

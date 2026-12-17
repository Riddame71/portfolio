/**
 * Case-study slugs, in display order. Kept apart from the case-study copy so
 * client components and the proxy can check a URL without bundling every study.
 * Each entry in case-studies.ts must use one of these slugs (the type enforces it).
 */
export const caseStudySlugs = [
  "zabihah",
  "cloudpager",
  "biomedtracker",
  "packagex",
  "saudi-energy",
  "meal-dynamics",
] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];

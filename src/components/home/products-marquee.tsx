import { caseStudies } from "@/content/case-studies";
import { MarqueeTrack } from "./marquee-track";

export function ProductsMarquee() {
  const items = caseStudies.map((c) => ({ name: c.name, domain: c.domain }));

  return (
    <section aria-label="Products I have worked on" className="relative py-6">
      <MarqueeTrack items={items} label="Products I've shipped" />
    </section>
  );
}

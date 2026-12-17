import type { Metadata } from "next";
import { site } from "@/content/site";
import { caseStudies } from "@/content/case-studies";
import { jsonLd } from "@/lib/utils";
import { pageMetadata } from "@/lib/metadata";
import { PageTransition } from "@/components/site/page-transition";
import { Hero } from "@/components/home/hero";
import { ProductsMarquee } from "@/components/home/products-marquee";
import { Work } from "@/components/home/work";
import { AiWorkflow } from "@/components/home/ai-workflow";
import { Approach } from "@/components/home/approach";
import { About } from "@/components/home/about";
import { Testimonials } from "@/components/home/testimonials";
import { Contact } from "@/components/home/contact";

export const metadata: Metadata = pageMetadata({ path: "/" });

const personLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: site.name,
    url: site.url,
    // Current job titles. site.role names a discipline and Product Manager is
    // a target role, so neither belongs in jobTitle.
    jobTitle: "Product Owner & Business Analyst",
    description: site.description,
    email: site.email,
    sameAs: [site.linkedin],
    knowsAbout: [
      "Product ownership",
      "Product management",
      "Product discovery",
      "Business analysis",
      "Agile / Scrum",
      "Requirements engineering",
      "User stories and acceptance criteria",
      "Mobile app development",
      "QA automation",
      "AI-assisted requirements and testing (Claude, ChatGPT)",
      "Human-in-the-loop AI products",
    ],
  },
  hasPart: caseStudies.map((c) => ({
    "@type": "CreativeWork",
    name: `${c.name} case study`,
    url: `${site.url}/work/${c.slug}`,
  })),
};

export default function Home() {
  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(personLd) }}
      />
      <Hero />
      <ProductsMarquee />
      <Work />
      <AiWorkflow />
      <Approach />
      <About />
      <Testimonials />
      <Contact />
    </PageTransition>
  );
}

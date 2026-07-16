import Script from "next/script";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { WhyLeadsMatter } from "@/components/sections/why-leads-matter";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { TechStack } from "@/components/sections/tech-stack";
import { Process } from "@/components/sections/process";
import { Showcase } from "@/components/sections/showcase";
import { Testimonials } from "@/components/sections/testimonials";
import { Stats } from "@/components/sections/stats";
import { Industries } from "@/components/sections/industries";
import { TrustBadges } from "@/components/sections/trust-badges";
import { Faq } from "@/components/sections/faq";
import { Consultation } from "@/components/sections/consultation";
import { FinalCta } from "@/components/sections/final-cta";
import { breadcrumbSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyLeadsMatter />
      <WhyChooseUs />
      <TechStack />
      <Process />
      <Showcase />
      {/* <Testimonials /> */}
      <Stats />
      <Industries />
      <TrustBadges />
      <Faq />
      <Consultation />
      <FinalCta />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}

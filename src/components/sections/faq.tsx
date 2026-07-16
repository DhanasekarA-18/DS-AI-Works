import Script from "next/script";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Accordion } from "@/components/ui/accordion";
import { FAQS } from "@/lib/data";
import { faqSchema } from "@/lib/schema";

export function Faq() {
  return (
    <section id="faq" className="relative bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know before getting started."
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <Accordion items={FAQS} />
        </div>
      </Container>

      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}

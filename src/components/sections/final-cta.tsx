"use client";

import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { CtaButton } from "@/components/ui/cta-button";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <Container>
        <div className="gradient-bg relative overflow-hidden rounded-3xl px-8 py-16 text-center shadow-2xl sm:px-16">
          <div
            className="grid-fade pointer-events-none absolute inset-0 opacity-20"
            aria-hidden="true"
          />
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s Build Something Amazing Together
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 max-w-xl text-balance text-white/80">
              From your first idea to a fully scaled AI-powered platform —
              we&apos;re ready when you are.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CtaButton
                href="#contact"
                variant="ghost"
                size="lg"
                className="bg-white text-brand-navy shadow-lg hover:-translate-y-0.5 hover:bg-white/90"
                ctaName="Book Free Consultation"
                ctaLocation="final_cta"
              >
                Book Free Consultation{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </CtaButton>
              <CtaButton
                href="#services"
                variant="outline"
                size="lg"
                className="border-white/40 text-white hover:border-white hover:text-white"
                ctaName="Explore Services"
                ctaLocation="final_cta"
              >
                Explore Services
              </CtaButton>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

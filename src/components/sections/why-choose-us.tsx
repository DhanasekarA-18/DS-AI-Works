"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, staggerItem } from "@/components/ui/reveal";
import { WHY_CHOOSE_FEATURES } from "@/lib/data";

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title={
            <>
              Why Businesses Choose <span className="gradient-text">DS AI Works</span>
            </>
          }
          description="We combine enterprise engineering discipline with startup speed — so you get quality without the wait."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-brand-purple/40"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-surface-2 text-brand-indigo">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}

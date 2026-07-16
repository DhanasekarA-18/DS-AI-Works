"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, staggerItem } from "@/components/ui/reveal";
import { INDUSTRIES } from "@/lib/data";

export function Industries() {
  return (
    <section className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Industries Served" title="Trusted Across Industries" />

        <StaggerGroup className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {INDUSTRIES.map((industry) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-colors hover:border-brand-blue/40"
              >
                <Icon className="h-7 w-7 text-brand-blue" aria-hidden="true" />
                <p className="text-sm font-medium text-foreground">{industry.name}</p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}

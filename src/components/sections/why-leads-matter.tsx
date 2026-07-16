"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, staggerItem } from "@/components/ui/reveal";
import { LEAD_JOURNEY, WHY_LEADS_STATS } from "@/lib/data";

export function WhyLeadsMatter() {
  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Lead Intelligence"
          title="Why Every Lead Matters"
          description="Businesses lose revenue every day because they fail to respond quickly. A structured lead engine turns that leak into predictable growth."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {WHY_LEADS_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                variants={staggerItem}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl gradient-bg text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-foreground">{stat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stat.description}</p>
              </motion.div>
            );
          })}
        </StaggerGroup>

        <div className="mt-20">
          <h3 className="text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            The Customer Journey
          </h3>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-y-6">
            {LEAD_JOURNEY.map((stage, index) => (
              <div key={stage} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="flex flex-col items-center gap-2 px-2 text-center"
                >
                  <span
                    className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card text-xs font-semibold text-foreground shadow-sm sm:h-20 sm:w-20 sm:text-sm"
                    style={{
                      background: `color-mix(in oklab, var(--brand-blue) ${8 + index * 6}%, var(--color-card))`,
                    }}
                  >
                    {stage}
                  </span>
                </motion.div>
                {index < LEAD_JOURNEY.length - 1 ? (
                  <ArrowRight
                    className="mx-1 hidden h-5 w-5 shrink-0 text-brand-blue sm:block"
                    aria-hidden="true"
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

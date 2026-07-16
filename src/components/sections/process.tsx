"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PROCESS_STEPS } from "@/lib/data";

export function Process() {
  return (
    <section className="relative bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="A Proven Process, From Idea to Launch"
          description="Every engagement follows a transparent, structured process so you always know what's next."
        />

        <div className="relative mt-16">
          <div
            className="absolute left-6 top-0 hidden h-full w-px bg-border lg:left-0 lg:top-7 lg:h-px lg:w-full"
            aria-hidden="true"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-6 top-0 hidden h-full w-px origin-top gradient-bg lg:left-0 lg:top-7 lg:h-px lg:w-full lg:origin-left"
            aria-hidden="true"
          />

          <ol className="relative flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-4">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.li
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="relative flex gap-4 lg:w-[calc(100%/7)] lg:flex-col lg:items-center lg:gap-3 lg:text-center"
                >
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-card text-brand-blue shadow-sm">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full gradient-bg text-[10px] font-bold text-white">
                      {step.step}
                    </span>
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground lg:text-xs">
                      {step.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { StaggerGroup, staggerItem } from "@/components/ui/reveal";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { STATS } from "@/lib/data";

export function Stats() {
  return (
    <section className="relative py-16 sm:py-20">
      <Container>
        <StaggerGroup className="grid grid-cols-2 gap-6 rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-12 lg:grid-cols-4">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.id} variants={staggerItem} className="text-center">
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-surface-2 text-brand-indigo">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                </p>
                <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">{stat.label}</p>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}

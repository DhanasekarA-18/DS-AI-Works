"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, staggerItem } from "@/components/ui/reveal";
import { MessagingFlow } from "@/components/sections/messaging-flow";
import { SERVICES } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Full-Stack Digital Solutions, Under One Roof"
          description="From your first landing page to a full AI-powered growth engine — we build the systems that turn visitors into revenue."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                className={cn(
                  "group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-brand-blue/40",
                  service.id === "hot-lead-tracking" && "sm:col-span-2 lg:col-span-1 lg:row-span-1",
                )}
              >
                <div
                  className={cn(
                    "mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white",
                    service.gradient,
                  )}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="text-lg font-semibold text-foreground">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>

                {service.highlight ? (
                  <p className="mt-3 rounded-lg border border-orange-500/20 bg-orange-500/10 px-3 py-2 text-xs font-medium text-orange-600 dark:text-orange-400">
                    {service.highlight}
                  </p>
                ) : null}

                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Check className="h-3.5 w-3.5 shrink-0 text-brand-blue" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {service.id === "bulk-messaging" ? (
                  <div className="mt-5 border-t border-border pt-5">
                    <MessagingFlow />
                  </div>
                ) : null}

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand-blue opacity-0 transition-opacity group-hover:opacity-100"
                >
                  Get started <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </motion.article>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}

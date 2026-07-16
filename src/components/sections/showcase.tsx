"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerGroup, staggerItem } from "@/components/ui/reveal";
import { SHOWCASE_PROJECTS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Showcase() {
  return (
    <section id="solutions" className="relative py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Project Showcase"
          title="Solutions We've Engineered"
          description="A snapshot of the kinds of enterprise-grade products we design, build and ship."
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SHOWCASE_PROJECTS.map((project) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.id}
                variants={staggerItem}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
              >
                <div className={cn("relative flex h-40 items-center justify-center bg-gradient-to-br", project.gradient)}>
                  <Icon className="h-14 w-14 text-foreground/70 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                  <div className="absolute inset-0 grid-fade opacity-40" aria-hidden="true" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    {project.category}
                  </span>
                  <h3 className="mt-2 font-semibold text-foreground">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}

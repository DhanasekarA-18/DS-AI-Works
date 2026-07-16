import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TECH_STACK } from "@/lib/data";

export function TechStack() {
  const loopItems = [...TECH_STACK, ...TECH_STACK];

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Technologies We Use"
          title="Built on a Modern, Battle-Tested Stack"
          description="We use the same technologies powering the world's fastest-growing products."
        />
      </Container>

      <div className="group relative mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
          {loopItems.map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              className={
                tech.highlight
                  ? "glow-border flex shrink-0 items-center gap-2.5 rounded-full border border-transparent bg-card px-5 py-3 shadow-md"
                  : "flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-card px-5 py-3 shadow-sm"
              }
            >
              <span
                className={
                  tech.highlight
                    ? "h-2 w-2 shrink-0 animate-pulse rounded-full gradient-bg"
                    : "h-2 w-2 shrink-0 rounded-full gradient-bg"
                }
                aria-hidden="true"
              />
              <span
                className={
                  tech.highlight
                    ? "gradient-text whitespace-nowrap text-sm font-semibold"
                    : "whitespace-nowrap text-sm font-medium text-foreground"
                }
              >
                {tech.name}
              </span>
              <span className="whitespace-nowrap text-xs text-muted-foreground">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TRUST_SECTION_BADGES } from "@/lib/data";

export function TrustBadges() {
  return (
    <section className="relative bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Why Businesses Trust Us" title="Trusted, Secure, Reliable" />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST_SECTION_BADGES.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-bg text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-foreground">{label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

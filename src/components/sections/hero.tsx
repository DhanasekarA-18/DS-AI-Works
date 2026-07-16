import { Check, ShieldCheck, Sparkles, Timer, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/ui/cta-button";
import { Reveal } from "@/components/ui/reveal";
import { ChatWidget } from "@/components/sections/chat-widget";
import { HERO_TRUST_BADGES } from "@/lib/data";

const SATISFACTION_ITEMS = [
  { icon: Users, label: "100% Customer Satisfaction" },
  { icon: Timer, label: "Fast Delivery" },
  { icon: ShieldCheck, label: "Dedicated Support" },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20">
      <div className="grid-fade absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-brand-blue/10 blur-[120px]"
        aria-hidden="true"
      />

      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold text-brand-blue">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              AI-Powered Digital Solutions
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Build <span className="gradient-text">AI Powered</span> Business Solutions That Scale
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
              We help startups and enterprises build modern websites, AI chatbots, CRM platforms,
              dashboard applications and lead automation systems — engineered to scale.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#contact" size="lg">
                Get Started
              </Button>
              <CtaButton href="#contact" variant="secondary" size="lg" ctaName="Book Free Consultation" ctaLocation="hero">
                Book Free Consultation
              </CtaButton>
              <Button href="#services" variant="outline" size="lg">
                View Our Services
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5" aria-label="Trust highlights">
              {HERO_TRUST_BADGES.map((badge) => (
                <li key={badge} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  {badge}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-8 flex flex-wrap items-center gap-5 rounded-2xl border border-border bg-surface px-5 py-4">
              {SATISFACTION_ITEMS.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-brand-purple" aria-hidden="true" />
                  <span className="text-xs font-medium text-foreground sm:text-sm">{label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal direction="left" delay={0.15} className="flex justify-center lg:justify-end">
          <ChatWidget />
        </Reveal>
      </Container>
    </section>
  );
}

import { Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/layout/logo";
import { GitHubIcon, InstagramIcon, LinkedInIcon, TwitterIcon } from "@/components/layout/social-icons";
import { NAV_LINKS, SERVICES } from "@/lib/data";

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ds-ai-works", icon: LinkedInIcon },
  { label: "Twitter", href: "https://twitter.com/dsaiworks", icon: TwitterIcon },
  { label: "GitHub", href: "https://github.com/ds-ai-works", icon: GitHubIcon },
  { label: "Instagram", href: "https://www.instagram.com/dsaiworks", icon: InstagramIcon },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid grid-cols-2 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="col-span-2 flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Building intelligent digital solutions that drive real business impact — websites, AI
            chatbots, CRMs and lead automation for modern businesses.
          </p>
          <div className="flex items-center gap-2">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-brand-blue/50 hover:text-brand-blue"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
          <ul className="mt-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-muted-foreground hover:text-brand-blue">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="text-sm font-semibold text-foreground">Services</h3>
          <ul className="mt-4 space-y-3">
            {SERVICES.slice(0, 6).map((service) => (
              <li key={service.id}>
                <a href="#services" className="text-sm text-muted-foreground hover:text-brand-blue">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Company</h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a href="#why-choose-us" className="text-sm text-muted-foreground hover:text-brand-blue">
                About Us
              </a>
            </li>
            <li>
              <a href="#contact" className="text-sm text-muted-foreground hover:text-brand-blue">
                Contact
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@dsaiworks.com"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-brand-blue"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                hello@dsaiworks.com
              </a>
            </li>
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-sm text-muted-foreground hover:text-brand-blue">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-border py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {year} DS AI Works. All rights reserved.</p>
          <p>Building Intelligent Digital Solutions for Modern Businesses.</p>
        </Container>
      </div>
    </footer>
  );
}

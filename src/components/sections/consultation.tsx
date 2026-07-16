"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation/lead";
import { cn } from "@/lib/utils";

const PERKS = [
  { icon: Wallet, label: "No hidden charges" },
  { icon: Sparkles, label: "Free consultation" },
  { icon: ShieldCheck, label: "Business analysis included" },
];

type Status = "idle" | "success" | "error";

export function Consultation() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: "onBlur",
  });

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source: "contact-form" }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setServerError(data?.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      reset();
      setStatus("success");
    } catch {
      setServerError("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div
        className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-purple/10 blur-[140px]"
        aria-hidden="true"
      />
      <Container>
        <div className="grid gap-12 rounded-3xl border border-border bg-card p-8 shadow-xl sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
          <div>
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-blue">
                Free Consultation
              </span>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Need Help Growing Your Business?
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-4 text-balance text-base leading-relaxed text-muted-foreground">
                Book a FREE 1:1 consultation and let&apos;s map out exactly how DS AI Works can help you
                scale.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <ul className="mt-8 space-y-3">
                {PERKS.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2.5 text-sm text-foreground">
                    <Icon className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal direction="left" delay={0.15}>
            {status === "success" ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-500" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold text-foreground">Request received!</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Thanks for reaching out — our team will get back to you within one business day.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-6"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    id="name"
                    label="Name"
                    type="text"
                    autoComplete="name"
                    required
                    registration={register("name")}
                    error={errors.name?.message}
                  />
                  <Field
                    id="company"
                    label="Company"
                    type="text"
                    autoComplete="organization"
                    registration={register("company")}
                    error={errors.company?.message}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    autoComplete="email"
                    required
                    registration={register("email")}
                    error={errors.email?.message}
                  />
                  <Field
                    id="phone"
                    label="Phone"
                    type="tel"
                    autoComplete="tel"
                    registration={register("phone")}
                    error={errors.phone?.message}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className={cn(
                      "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-blue focus:outline-none",
                      errors.message && "border-red-400/60",
                    )}
                    placeholder="Tell us a bit about your project…"
                    {...register("message")}
                  />
                  {errors.message ? (
                    <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
                  ) : null}
                </div>

                {status === "error" && serverError ? (
                  <div className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-500/5 p-3 text-sm text-red-500">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                ) : null}

                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Loader2 className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  ) : null}
                  {isSubmitting ? "Sending…" : "Request Callback"}
                </Button>
              </form>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Field({
  id,
  label,
  type,
  autoComplete,
  required,
  registration,
  error,
}: {
  id: string;
  label: string;
  type: string;
  autoComplete?: string;
  required?: boolean;
  registration: ReturnType<ReturnType<typeof useForm<ContactFormValues>>["register"]>;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label} {required ? <span className="text-brand-blue">*</span> : null}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        className={cn(
          "h-11 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-blue focus:outline-none",
          error && "border-red-400/60",
        )}
        {...registration}
      />
      {error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null}
    </div>
  );
}

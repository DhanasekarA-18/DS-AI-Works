import { z } from "zod";

export const LEAD_SOURCES = ["contact-form", "chatbot"] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

const optionalText = (max: number) => z.string().trim().max(max).optional();

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(200, "Email is too long"),
  phone: optionalText(30),
  company: optionalText(100),
  message: optionalText(2000),
  source: z.enum(LEAD_SOURCES),
});

export type LeadFormValues = z.infer<typeof leadSchema>;

// The contact form never lets the user set `source` — it's fixed to
// "contact-form" client-side — so the resolver only needs to validate
// the fields the user actually fills in.
export const contactFormSchema = leadSchema.omit({ source: true });
export type ContactFormValues = z.infer<typeof contactFormSchema>;

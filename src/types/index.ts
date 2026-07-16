import type { LucideIcon } from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  highlight?: string;
  gradient: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TechItem {
  name: string;
  category: string;
  highlight?: boolean;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  icon: LucideIcon;
}

export interface IndustryItem {
  name: string;
  icon: LucideIcon;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  gradient: string;
  icon: LucideIcon;
}

export interface TrustBadge {
  label: string;
  icon: LucideIcon;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
  status?: "error";
  streaming?: boolean;
}

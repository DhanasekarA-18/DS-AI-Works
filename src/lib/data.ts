import {
  Globe,
  LayoutDashboard,
  Bot,
  Users,
  Target,
  Flame,
  Send,
  Code2,
  ShieldCheck,
  Search,
  Sparkles,
  Cloud,
  Layers,
  Lock,
  Headset,
  Rocket,
  MessageSquareText,
  Wallet,
  Cpu,
  Compass,
  ClipboardList,
  PenTool,
  Hammer,
  FlaskConical,
  UploadCloud,
  LifeBuoy,
  BarChart3,
  UserCog,
  KanbanSquare,
  Building2,
  Landmark,
  GraduationCap,
  ShoppingCart,
  Truck,
  Home,
  Factory,
  Rocket as RocketIcon,
  HeartPulse,
  FolderKanban,
  TrendingUp,
  MessagesSquare,
  Gauge,
  Star,
  Zap,
  Handshake,
  DollarSign,
} from "lucide-react";
import type {
  NavLink,
  Service,
  TestimonialItem,
  FaqItem,
  ProcessStep,
  TechItem,
  StatItem,
  IndustryItem,
  ShowcaseProject,
  TrustBadge,
  FeatureItem,
} from "@/types";

export const SITE_URL = "https://ds-ai-works.vercel.app/";
export const SITE_NAME = "DS AI Works";
export const SITE_TAGLINE =
  "Building Intelligent Digital Solutions for Modern Businesses";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  // { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const HERO_TRUST_BADGES: string[] = [
  "Modern Technology",
  "Secure Development",
  "Enterprise Ready",
  "SEO Optimized",
  "AI Powered",
];

export const SERVICES: Service[] = [
  {
    id: "static-websites",
    icon: Globe,
    title: "Static Websites",
    description:
      "Blazing-fast marketing sites engineered to convert visitors into leads.",
    features: [
      "Business websites",
      "Portfolio sites",
      "Landing pages",
      "SEO friendly",
      "Fast loading",
    ],
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    id: "dynamic-web-apps",
    icon: Code2,
    title: "Dynamic Web Applications",
    description:
      "Full-stack applications built on modern frameworks with rock-solid architecture.",
    features: ["Next.js", "React", "Authentication", "Admin panels", "CMS"],
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    id: "dashboard-apps",
    icon: LayoutDashboard,
    title: "Dashboard Applications",
    description: "Real-time dashboards that turn raw data into decisions.",
    features: [
      "Analytics",
      "Reports",
      "Role based access",
      "Charts",
      "Enterprise dashboards",
    ],
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    id: "ai-chatbots",
    icon: Bot,
    title: "AI Chatbots (RAG)",
    description: "Custom AI assistants trained on your own knowledge base.",
    features: [
      "Custom AI assistant",
      "Knowledge base",
      "PDF chat",
      "Website chatbot",
      "Customer support",
    ],
    gradient: "from-violet-500 to-purple-500",
  },
  {
    id: "crm-development",
    icon: Users,
    title: "CRM Development",
    description:
      "Purpose-built CRMs that keep every deal and customer moving forward.",
    features: [
      "Lead management",
      "Sales pipeline",
      "Customer tracking",
      "Task management",
      "Automation",
      "Follow ups",
    ],
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    id: "lead-capture",
    icon: Target,
    title: "Lead Capture System",
    description:
      "Capture, qualify and route leads the moment they land on your site.",
    features: [
      "Website forms",
      "Landing pages",
      "Lead qualification",
      "Auto assignment",
      "Instant notifications",
    ],
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    id: "hot-lead-tracking",
    icon: Flame,
    title: "Hot Lead Tracking",
    description:
      "Every missed lead is a missed opportunity. Convert visitors into customers using intelligent lead management.",
    features: [
      "Lead score",
      "Priority leads",
      "Sales alerts",
      "Follow-up reminder",
      "Pipeline status",
    ],
    highlight: "Every missed lead is a missed opportunity.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    id: "bulk-messaging",
    icon: Send,
    title: "Bulk Messaging Platform",
    description:
      "Enterprise-scale messaging with automatic fallback so your message always lands.",
    features: [
      "WhatsApp",
      "SMS",
      "Email",
      "Campaign management",
      "Scheduling",
      "Analytics",
      "Delivery reports",
    ],
    gradient: "from-purple-500 to-blue-500",
  },
];

export const MESSAGING_FALLBACK = ["WhatsApp", "SMS", "Email", "Voice Call"];

export const WHY_LEADS_STATS: FeatureItem[] = [
  {
    icon: Zap,
    title: "Fast response increases conversion",
    description:
      "Leads contacted within 5 minutes are up to 9x more likely to convert than those contacted an hour later.",
  },
  {
    icon: MessagesSquare,
    title: "Automated follow-ups improve sales",
    description:
      "Automated sequences keep prospects warm without adding manual work for your sales team.",
  },
  {
    icon: Handshake,
    title: "Lead nurturing builds trust",
    description:
      "Consistent, timely communication builds the trust that turns prospects into loyal customers.",
  },
];

export const LEAD_JOURNEY: string[] = [
  "Visitor",
  "Lead",
  "Qualified Lead",
  "Hot Lead",
  "Customer",
  "Loyal Customer",
];

export const WHY_CHOOSE_FEATURES: FeatureItem[] = [
  {
    icon: Building2,
    title: "Enterprise Architecture",
    description:
      "Systems designed to scale from day one, built on proven architectural patterns.",
  },
  {
    icon: Sparkles,
    title: "Modern UI",
    description:
      "Interfaces that feel premium, intuitive and unmistakably modern.",
  },
  {
    icon: Search,
    title: "SEO Friendly",
    description:
      "Structured, fast and semantic markup that ranks and performs.",
  },
  {
    icon: Cpu,
    title: "AI First Approach",
    description:
      "We build AI into the core of your product, not as an afterthought.",
  },
  {
    icon: Cloud,
    title: "Cloud Ready",
    description: "Deploy anywhere — AWS, Vercel, or your own infrastructure.",
  },
  {
    icon: Layers,
    title: "Scalable Systems",
    description:
      "Architecture that grows with your business without a rebuild.",
  },
  {
    icon: Lock,
    title: "Secure Development",
    description: "Security best practices baked into every layer of the stack.",
  },
  {
    icon: Headset,
    title: "Dedicated Support",
    description: "A real team behind your product, long after launch.",
  },
  {
    icon: Rocket,
    title: "Fast Delivery",
    description: "Agile delivery cycles that ship value every sprint.",
  },
  {
    icon: MessageSquareText,
    title: "Transparent Communication",
    description: "Clear updates, honest timelines, zero surprises.",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description: "Enterprise quality without the enterprise price tag.",
  },
  {
    icon: Zap,
    title: "Latest Technologies",
    description:
      "We build with the same stack used by the world's best product teams.",
  },
];

export const TECH_STACK: TechItem[] = [
  { name: "Next.js", category: "Framework" },
  { name: "React", category: "Framework" },
  { name: "Node.js", category: "Backend" },
  { name: "Express", category: "Backend" },
  { name: "TypeScript", category: "Language" },
  { name: "MongoDB", category: "Database" },
  { name: "MySQL", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Redis", category: "Database" },
  { name: "RabbitMQ", category: "Messaging" },
  { name: "AWS", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "Kubernetes", category: "DevOps" },
  { name: "Razorpay", category: "Payments", highlight: true },
  { name: "OpenAI", category: "AI" },
  { name: "LangChain", category: "AI" },
  { name: "Qdrant", category: "AI" },
  { name: "Pinecone", category: "AI" },
  { name: "Google Analytics", category: "Analytics" },
  { name: "Vercel", category: "Cloud" },
  { name: "Nginx", category: "DevOps" },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discovery",
    step: "01",
    title: "Discovery",
    description: "We dig into your business goals, users and constraints.",
    icon: Compass,
  },
  {
    id: "planning",
    step: "02",
    title: "Planning",
    description:
      "Scope, architecture and roadmap defined before a line of code is written.",
    icon: ClipboardList,
  },
  {
    id: "design",
    step: "03",
    title: "Design",
    description: "Premium, on-brand UI/UX designed for conversion.",
    icon: PenTool,
  },
  {
    id: "development",
    step: "04",
    title: "Development",
    description: "Clean, tested, production-grade code built in agile sprints.",
    icon: Hammer,
  },
  {
    id: "testing",
    step: "05",
    title: "Testing",
    description: "Rigorous QA across devices, browsers and edge cases.",
    icon: FlaskConical,
  },
  {
    id: "deployment",
    step: "06",
    title: "Deployment",
    description: "Zero-downtime releases to secure, scalable infrastructure.",
    icon: UploadCloud,
  },
  {
    id: "support",
    step: "07",
    title: "Support",
    description: "Ongoing monitoring, iteration and dedicated support.",
    icon: LifeBuoy,
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "dashboard",
    title: "Enterprise Dashboard",
    category: "Dashboard Applications",
    description:
      "Real-time analytics dashboard with role-based access for a logistics enterprise.",
    tags: ["Next.js", "Charts", "RBAC"],
    gradient: "from-blue-500/20 to-indigo-500/20",
    icon: LayoutDashboard,
  },
  {
    id: "crm",
    title: "Sales CRM Platform",
    category: "CRM Development",
    description: "Custom CRM with pipeline automation for a B2B sales team.",
    tags: ["Automation", "Pipelines", "Reporting"],
    gradient: "from-indigo-500/20 to-purple-500/20",
    icon: UserCog,
  },
  {
    id: "chatbot",
    title: "AI Support Chatbot",
    category: "AI Chatbots (RAG)",
    description:
      "RAG-powered chatbot trained on product docs, deflecting 60% of tickets.",
    tags: ["RAG", "OpenAI", "LangChain"],
    gradient: "from-purple-500/20 to-violet-500/20",
    icon: Bot,
  },
  {
    id: "lead-management",
    title: "Lead Management Suite",
    category: "Lead Management",
    description:
      "End-to-end lead capture, scoring and routing system for real estate.",
    tags: ["Automation", "Scoring", "Alerts"],
    gradient: "from-blue-500/20 to-cyan-500/20",
    icon: Target,
  },
  {
    id: "analytics",
    title: "Analytics Command Center",
    category: "Analytics",
    description:
      "Unified analytics workspace consolidating marketing and product data.",
    tags: ["GA4", "BI", "Reporting"],
    gradient: "from-cyan-500/20 to-blue-500/20",
    icon: BarChart3,
  },
  {
    id: "admin-panel",
    title: "Admin Control Panel",
    category: "Admin Panel",
    description:
      "Multi-tenant admin panel powering an enterprise SaaS product.",
    tags: ["Multi-tenant", "Auth", "CMS"],
    gradient: "from-violet-500/20 to-indigo-500/20",
    icon: KanbanSquare,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Ananya Sharma",
    role: "Founder & CEO",
    company: "Northwind Retail",
    initials: "AS",
    rating: 5,
    quote:
      "DS AI Works rebuilt our entire lead pipeline. Response times dropped from hours to minutes and conversions jumped almost overnight.",
  },
  {
    id: "t2",
    name: "Michael Torres",
    role: "VP Engineering",
    company: "Vertex Logistics",
    initials: "MT",
    rating: 5,
    quote:
      "The dashboard they built gives our ops team a single source of truth. Genuinely enterprise-grade work.",
  },
  {
    id: "t3",
    name: "Priya Nair",
    role: "Head of Growth",
    company: "Lumen Health",
    initials: "PN",
    rating: 5,
    quote:
      "Their AI chatbot deflected over half our support tickets in the first month. The RAG setup is scary accurate.",
  },
  {
    id: "t4",
    name: "Daniel Kim",
    role: "COO",
    company: "Brightpath Finance",
    initials: "DK",
    rating: 5,
    quote:
      "From discovery to deployment, communication was transparent and the delivery was right on schedule.",
  },
  {
    id: "t5",
    name: "Sara Ahmed",
    role: "Marketing Director",
    company: "Orbit Realty",
    initials: "SA",
    rating: 5,
    quote:
      "The bulk messaging platform with automatic fallback has been a game changer for our campaign delivery rates.",
  },
  {
    id: "t6",
    name: "James Walker",
    role: "Founder",
    company: "Craftly Studio",
    initials: "JW",
    rating: 5,
    quote:
      "Premium design, clean code, and a team that actually understands business goals — not just tickets.",
  },
];

export const TRUST_SECTION_BADGES: TrustBadge[] = [
  { label: "100% Customer Satisfaction", icon: Star },
  { label: "Enterprise Ready", icon: Building2 },
  { label: "Secure Development", icon: ShieldCheck },
  { label: "SEO Optimized", icon: Search },
  { label: "Modern Technology", icon: Sparkles },
  { label: "Performance Optimized", icon: Gauge },
  { label: "AI Powered", icon: Cpu },
  { label: "Fast Support", icon: Headset },
  { label: "Reliable Partner", icon: Handshake },
  { label: "Transparent Pricing", icon: DollarSign },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What services does DS AI Works provide?",
    answer:
      "We build static and dynamic websites, dashboard applications, AI chatbots (RAG), CRM platforms, lead capture and hot-lead tracking systems, and bulk messaging platforms — plus logo design, branding, and Google Analytics/SEO.",
  },
  {
    id: "faq-2",
    question: "How long does a typical project take?",
    answer:
      "Most landing pages ship in 1-2 weeks, dashboards and CRMs in 4-8 weeks, and complex AI or multi-module platforms in 8-14 weeks, depending on scope. We share a detailed timeline after discovery.",
  },
  {
    id: "faq-3",
    question: "Do you build custom AI chatbots trained on our own data?",
    answer:
      "Yes. We build Retrieval-Augmented Generation (RAG) chatbots trained on your documents, product data or knowledge base, so answers are accurate and grounded in your business context.",
  },
  {
    id: "faq-4",
    question: "Can you integrate with our existing CRM or tools?",
    answer:
      "Absolutely. We regularly integrate with tools like HubSpot, Salesforce, WhatsApp Business API, Twilio, Stripe, and custom internal systems via REST or webhook integrations.",
  },
  {
    id: "faq-5",
    question: "Is the free consultation really free?",
    answer:
      "Yes, no hidden charges. The 1:1 consultation includes a business analysis and recommendations, with zero obligation to proceed.",
  },
  {
    id: "faq-6",
    question: "What technologies do you use?",
    answer:
      "Our core stack includes Next.js, React, Node.js, TypeScript, PostgreSQL/MongoDB, AWS, Docker, and AI tooling like OpenAI, LangChain, Pinecone and Qdrant.",
  },
  {
    id: "faq-7",
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes. Every project includes a support window post-launch, with optional retainer plans for monitoring, iteration and feature development.",
  },
  {
    id: "faq-8",
    question: "How do you handle data security?",
    answer:
      "We follow secure development best practices — encrypted data in transit and at rest, role-based access control, and regular security reviews across every project.",
  },
  {
    id: "faq-9",
    question: "Can you help with SEO and analytics too?",
    answer:
      "Yes, every site we build is SEO-optimized from the ground up, and we set up Google Analytics and reporting so you can track real business impact.",
  },
  {
    id: "faq-10",
    question: "What industries do you work with?",
    answer:
      "We've delivered projects across healthcare, finance, education, retail, logistics, real estate, manufacturing, and early-stage startups.",
  },
];

export const STATS: StatItem[] = [
  {
    id: "projects",
    label: "Projects Delivered",
    value: 10,
    suffix: "+",
    icon: FolderKanban,
  },
  {
    id: "clients",
    label: "Happy Clients",
    value: 15,
    suffix: "+",
    icon: Handshake,
  },
  { id: "uptime", label: "Uptime", value: 99.9, suffix: "%", icon: TrendingUp },
  {
    id: "messages",
    label: "Messages Processed",
    value: 1,
    suffix: "M+",
    icon: Send,
  },
];

export const INDUSTRIES: IndustryItem[] = [
  { name: "Healthcare", icon: HeartPulse },
  { name: "Finance", icon: Landmark },
  { name: "Education", icon: GraduationCap },
  { name: "Retail", icon: ShoppingCart },
  { name: "Logistics", icon: Truck },
  { name: "Real Estate", icon: Home },
  { name: "Manufacturing", icon: Factory },
  { name: "Startups", icon: RocketIcon },
];

export const CHAT_RECOMMENDED_QUESTIONS: string[] = [
  "Build a website for my business",
  "I need an AI chatbot",
  "Tell me about CRM solutions",
];

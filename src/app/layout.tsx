import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "DS AI Works | Building Intelligent Digital Solutions for Modern Businesses",
    template: "%s | DS AI Works",
  },
  description:
    "DS AI Works helps startups and enterprises build modern websites, AI chatbots, CRM platforms, dashboard applications and lead automation systems. Enterprise-grade, AI-first, delivered fast.",
  keywords: [
    "AI development company",
    "AI chatbot development",
    "RAG chatbot",
    "CRM development",
    "dashboard application development",
    "Next.js development agency",
    "lead automation system",
    "bulk messaging platform",
    "enterprise web development",
  ],
  authors: [{ name: "DS AI Works" }],
  creator: "DS AI Works",
  publisher: "DS AI Works",
  applicationName: "DS AI Works",
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "DS AI Works",
    title:
      "DS AI Works | Building Intelligent Digital Solutions for Modern Businesses",
    description:
      "We help startups and enterprises build modern websites, AI chatbots, CRM platforms, dashboard applications and lead automation systems.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "DS AI Works | Building Intelligent Digital Solutions for Modern Businesses",
    description:
      "We help startups and enterprises build modern websites, AI chatbots, CRM platforms, dashboard applications and lead automation systems.",
  },
  icons: {
    icon: "/favicon.svg",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-brand-purple selection:text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-md focus:bg-brand-blue focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </body>
    </html>
  );
}

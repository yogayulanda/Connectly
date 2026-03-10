import type { Metadata } from "next";
import { LandingNav } from "@/components/layout/LandingNav";
import { LandingFooter } from "@/components/layout/LandingFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { ProductPreviewSection } from "@/components/sections/ProductPreviewSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Connectly — Capture Leads. Convert Customers. Grow Faster.",
  description:
    "Connectly is the all-in-one SaaS platform to capture leads, manage conversations, and grow your business. Start free for 14 days — no credit card required.",
  keywords: ["lead capture", "SaaS", "CRM", "analytics", "Connectly", "lead generation"],
  openGraph: {
    title: "Connectly — Capture Leads. Convert Customers. Grow Faster.",
    description: "The all-in-one platform to capture leads and grow your business.",
    type: "website",
  },
};

export default function LandingPage() {
  return (
    <>
      <LandingNav />
      <main id="main-content">
        <HeroSection />
        <ProblemSection />
        <HowItWorksSection />
        <FeaturesSection />
        <ProductPreviewSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <LandingFooter />
    </>
  );
}

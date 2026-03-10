import React from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const STATS = [
  { label: "Active users",           value: "12K+" },
  { label: "Leads captured",         value: "2.4M" },
  { label: "Avg conversion boost",   value: "+38%" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 pt-32 pb-24 sm:pt-44 sm:pb-32">
      {/* Background decorations */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-52 left-1/2 -translate-x-1/2 h-[700px] w-[700px] rounded-full bg-primary-500/10 blur-3xl" />
        <div className="absolute top-1/3 right-0 h-[400px] w-[400px] rounded-full bg-secondary-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-grid" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <Badge
          variant="outline"
          className="mb-6 inline-flex items-center gap-1.5 border-primary-400/40 bg-primary-500/10 text-primary-300 px-3 py-1"
        >
          <Star className="h-3 w-3 fill-current" />
          Trusted by 2,000+ growing companies
        </Badge>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
          Capture leads.
          <br />
          <span className="gradient-text">Convert customers.</span>
          <br />
          Grow faster.
        </h1>

        {/* Subheadline */}
        <p className="mt-6 mx-auto max-w-2xl text-lg sm:text-xl text-slate-400 leading-relaxed">
          Connectly turns your website visitors into paying customers — with intelligent lead
          capture, automated conversations, and actionable analytics. All in one platform.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            id="hero-cta-primary"
            size="xl"
            asChild
            className="w-full sm:w-auto gap-2 shadow-xl shadow-primary-500/30"
          >
            <Link href="/dashboard">
              Start free — no credit card
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button
            id="hero-cta-secondary"
            size="xl"
            variant="outline"
            asChild
            className="w-full sm:w-auto bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="#how-it-works">See how it works</Link>
          </Button>
        </div>

        {/* Star rating */}
        <div className="mt-8 flex items-center justify-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
          ))}
          <span className="ml-2 text-sm text-slate-400">4.9 / 5 from 800+ reviews</span>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-10">
          {STATS.map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-white">{value}</div>
              <div className="mt-1 text-sm text-slate-400">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

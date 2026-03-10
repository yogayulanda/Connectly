import React from "react";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-secondary-500 py-24 sm:py-32">
      {/* Background decorations */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-black/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
          <Zap className="h-8 w-8 text-white" strokeWidth={2.5} />
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Ready to grow faster?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">
          Join 12,000+ businesses using Connectly to capture leads, automate conversations,
          and close more deals. Setup takes 5 minutes.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            id="cta-final-primary"
            size="xl"
            asChild
            className="w-full gap-2 bg-white text-primary-600 shadow-xl hover:bg-white/90 sm:w-auto"
          >
            <Link href="/dashboard">
              Start your free trial
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button
            id="cta-final-secondary"
            size="xl"
            variant="outline"
            asChild
            className="w-full border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white sm:w-auto"
          >
            <Link href="#pricing">View pricing</Link>
          </Button>
        </div>

        <p className="mt-6 text-sm text-white/60">
          No credit card required · 14-day free trial · Cancel anytime
        </p>
      </div>
    </section>
  );
}

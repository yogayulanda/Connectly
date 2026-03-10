"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Starter",
    monthly: 29,
    annual: 23,
    description: "Perfect for solo founders and small teams getting started.",
    features: ["1 website", "500 leads / month", "Basic analytics", "Email support", "3 integrations"],
    cta: "Get started",
    popular: false,
    href: "/dashboard",
  },
  {
    name: "Pro",
    monthly: 79,
    annual: 63,
    description: "For growing businesses that need power and automation.",
    features: ["5 websites", "5,000 leads / month", "Advanced analytics", "AI conversations", "Priority support", "All integrations"],
    cta: "Start Pro trial",
    popular: true,
    href: "/dashboard",
  },
  {
    name: "Business",
    monthly: 199,
    annual: 159,
    description: "Enterprise-grade for teams managing multiple brands.",
    features: ["Unlimited websites", "Unlimited leads", "Custom analytics", "AI + custom flows", "Dedicated support", "SSO & audit logs"],
    cta: "Contact sales",
    popular: false,
    href: "/dashboard",
  },
];

export function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-12">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-500">
            Pricing
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No hidden fees. Cancel anytime. 14-day free trial on every plan.
          </p>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center gap-1 rounded-xl bg-muted p-1">
            <button
              onClick={() => setAnnual(false)}
              className={cn(
                "rounded-lg px-5 py-2 text-sm font-medium transition-all",
                !annual ? "bg-white shadow text-foreground" : "text-muted-foreground"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={cn(
                "flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-medium transition-all",
                annual ? "bg-white shadow text-foreground" : "text-muted-foreground"
              )}
            >
              Annual
              <Badge variant="success" className="px-1.5 py-0.5 text-[10px]">
                Save 20%
              </Badge>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid gap-8 sm:grid-cols-3 items-start">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-2xl border p-8 shadow-sm",
                plan.popular
                  ? "border-primary-500 bg-primary-50 shadow-lg shadow-primary-500/10 sm:scale-105"
                  : "border-border bg-white"
              )}
            >
              {plan.popular && (
                <Badge className="absolute -top-3.5 left-1/2 -translate-x-1/2 gap-1 shadow">
                  <Zap className="h-3 w-3" />
                  Most popular
                </Badge>
              )}

              {/* Plan name & price */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-foreground">
                    ${annual ? plan.annual : plan.monthly}
                  </span>
                  <span className="mb-1 text-muted-foreground">/ mo</span>
                </div>
                {annual && (
                  <p className="mt-1 text-xs text-secondary-600">Billed annually</p>
                )}
              </div>

              {/* Features */}
              <ul className="mb-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        plan.popular ? "text-primary-500" : "text-secondary-500"
                      )}
                    />
                    <span className="text-foreground">{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "default" : "outline"}
                className={cn("w-full", plan.popular && "shadow-md shadow-primary-500/30")}
                asChild
              >
                <Link href={plan.href}>{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

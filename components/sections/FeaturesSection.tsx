import React from "react";
import { Zap, BarChart3, MessageSquare, Globe, Shield, Puzzle } from "lucide-react";

const FEATURES = [
  {
    icon: Zap,
    iconClass: "text-amber-500",
    bgClass:   "bg-amber-50",
    title:       "Instant lead capture",
    description: "Smart widgets fire at the right moment — exit intent, scroll depth, or time on page — to maximise conversions without annoying visitors.",
  },
  {
    icon: MessageSquare,
    iconClass: "text-primary-500",
    bgClass:   "bg-primary-50",
    title:       "AI-powered conversations",
    description: "Qualify and nurture leads automatically with intelligent chat that feels personal — running 24/7, completely hands-off.",
  },
  {
    icon: BarChart3,
    iconClass: "text-secondary-500",
    bgClass:   "bg-secondary-50",
    title:       "Real-time analytics",
    description: "Track every lead source, page, and campaign. See exactly what's driving revenue and where to double down.",
  },
  {
    icon: Globe,
    iconClass: "text-violet-500",
    bgClass:   "bg-violet-50",
    title:       "Multi-site management",
    description: "Manage all your websites from a single dashboard. Separate pipelines, shared insights — scaling made simple.",
  },
  {
    icon: Shield,
    iconClass: "text-rose-500",
    bgClass:   "bg-rose-50",
    title:       "GDPR & privacy ready",
    description: "Built-in consent management, data encryption, and compliant storage so you never have to worry about privacy regulations.",
  },
  {
    icon: Puzzle,
    iconClass: "text-teal-500",
    bgClass:   "bg-teal-50",
    title:       "Native integrations",
    description: "Connects to HubSpot, Salesforce, Slack, Zapier, and 50+ tools. Supercharge your existing workflow — no migration needed.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-500">
            Features
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Everything you need to grow
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A complete toolkit for capturing, qualifying, and converting leads at scale.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, iconClass, bgClass, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-border bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl ${bgClass} transition-transform duration-200 group-hover:scale-110`}
              >
                <Icon className={`h-5 w-5 ${iconClass}`} />
              </div>
              <h3 className="mb-2 text-base font-semibold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

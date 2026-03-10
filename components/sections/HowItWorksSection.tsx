import React from "react";
import { Cable, MessageSquare, TrendingUp } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Cable,
    title: "Connect your website",
    description:
      "Drop one line of code on your site — no developer required. Works with any stack: WordPress, Webflow, React, or plain HTML.",
    iconClass:   "text-primary-500",
    bgClass:     "bg-primary-50",
    ringClass:   "ring-primary-100",
    lineClass:   "from-primary-200",
  },
  {
    number: "02",
    icon: MessageSquare,
    title: "Capture & qualify automatically",
    description:
      "Intelligent forms and chat widgets engage visitors at the right moment. Leads are scored and routed to your CRM automatically.",
    iconClass:   "text-secondary-500",
    bgClass:     "bg-secondary-50",
    ringClass:   "ring-secondary-100",
    lineClass:   "to-violet-200",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Convert and grow",
    description:
      "Real-time analytics, deal tracking, and AI-powered insights — everything you need to close more and optimise your funnel.",
    iconClass:   "text-violet-500",
    bgClass:     "bg-violet-50",
    ringClass:   "ring-violet-100",
    lineClass:   "",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-500">
            How it works
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Up and running in minutes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Three simple steps to start converting visitors into customers.
          </p>
        </div>

        {/* Steps grid */}
        <div className="relative grid gap-10 sm:grid-cols-3">
          {/* Connector line — desktop only */}
          <div
            aria-hidden
            className="absolute top-[38px] left-[calc(16.667%+40px)] right-[calc(16.667%+40px)] h-0.5 hidden sm:block
                       bg-gradient-to-r from-primary-200 via-secondary-200 to-violet-200"
          />

          {STEPS.map(({ number, icon: Icon, title, description, iconClass, bgClass, ringClass }) => (
            <div key={number} className="relative flex flex-col items-center text-center">
              {/* Icon bubble */}
              <div
                className={`relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-2xl ${bgClass} ring-8 ${ringClass}`}
              >
                <Icon className={`h-9 w-9 ${iconClass}`} />
                {/* Step badge */}
                <span className="absolute -right-3 -top-3 flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-[11px] font-bold text-background">
                  {number.slice(-1)}
                </span>
              </div>

              <h3 className="mb-3 text-xl font-semibold text-foreground">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

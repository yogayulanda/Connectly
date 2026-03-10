import React from "react";
import { XCircle, Clock, AlertCircle } from "lucide-react";

const PAINS = [
  {
    icon: XCircle,
    iconClass: "text-red-500",
    bgClass: "bg-red-50",
    title: "Leads fall through the cracks",
    description:
      "Visitors land on your site, look around, and leave. Without an active capture system, you never get a second chance to engage them.",
  },
  {
    icon: Clock,
    iconClass: "text-orange-500",
    bgClass: "bg-orange-50",
    title: "Hours wasted on manual follow-up",
    description:
      "Your team spends more time chasing dead-end leads than having real conversations with people who are ready to buy right now.",
  },
  {
    icon: AlertCircle,
    iconClass: "text-rose-500",
    bgClass: "bg-rose-50",
    title: "No visibility into what converts",
    description:
      "You pump money into campaigns but have no idea which sources, pages, or messages are actually driving revenue and which aren't.",
  },
];

export function ProblemSection() {
  return (
    <section className="bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-500">
            The problem
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Sound familiar?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Most businesses lose 79% of potential revenue because they can't engage leads fast
            enough. Here's why:
          </p>
        </div>

        {/* Pain point cards */}
        <div className="grid gap-6 sm:grid-cols-3">
          {PAINS.map(({ icon: Icon, iconClass, bgClass, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <div
                className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl ${bgClass}`}
              >
                <Icon className={`h-6 w-6 ${iconClass}`} />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
              <p className="text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        {/* Bridge to solution */}
        <p className="mt-16 text-center text-lg font-medium text-foreground">
          Connectly fixes all of this —{" "}
          <span className="text-primary-500">automatically.</span>
        </p>
      </div>
    </section>
  );
}

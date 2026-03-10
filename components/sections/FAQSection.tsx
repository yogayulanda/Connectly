"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    question: "How quickly can I get started?",
    answer:
      "You can have Connectly capturing leads on your website in under 5 minutes. Just add one line of code — no developer required. We have step-by-step guides for every major platform.",
  },
  {
    question: "Does Connectly work with my existing CRM?",
    answer:
      "Yes. Connectly natively integrates with HubSpot, Salesforce, Pipedrive, and Zoho CRM. We also support Zapier and Make to connect to thousands of other tools.",
  },
  {
    question: "What happens after my 14-day trial?",
    answer:
      "After your trial you'll be prompted to choose a plan. If you don't upgrade, your account moves to a read-only mode — your data is safe and you can reactivate anytime.",
  },
  {
    question: "Is Connectly GDPR compliant?",
    answer:
      "Absolutely. Connectly includes built-in cookie consent, configurable data retention, and a Data Processing Agreement. Your visitors' privacy is our top priority.",
  },
  {
    question: "Can I use Connectly on multiple websites?",
    answer:
      "Yes — depending on your plan. Starter includes 1 website, Pro includes 5, and Business gives you unlimited websites all managed from one dashboard.",
  },
  {
    question: "How does the AI conversation feature work?",
    answer:
      "Our AI is trained on your content and product details. It qualifies leads, answers common questions, and books meetings — automatically, around the clock — and escalates to a human when needed.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section id="faq" className="bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-500">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have a different question?{" "}
            <a
              href="mailto:hello@connectly.io"
              className="text-primary-500 hover:underline"
            >
              We're here to help.
            </a>
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-border bg-white shadow-sm"
              >
                <button
                  id={`faq-trigger-${i}`}
                  onClick={() => toggle(i)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`faq-content-${i}`}
                >
                  <span className="pr-4 text-base font-semibold text-foreground">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 rounded-full p-1 transition-colors",
                      isOpen
                        ? "bg-primary-100 text-primary-500"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-content-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    className="border-t border-border px-6 pb-5 pt-4"
                  >
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

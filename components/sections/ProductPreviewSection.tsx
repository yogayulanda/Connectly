import React from "react";
import { BarChart3, Users, MessageSquare, TrendingUp } from "lucide-react";

const SIDEBAR_ICONS = [BarChart3, Users, MessageSquare, TrendingUp];

const STAT_CARDS = [
  { label: "Total Leads",   value: "2,847",  valueClass: "text-primary-600" },
  { label: "Websites",      value: "14",     valueClass: "text-violet-600" },
  { label: "Conversations", value: "384",    valueClass: "text-secondary-600" },
  { label: "Conversion",    value: "18.4%",  valueClass: "text-amber-600" },
];

const BAR_HEIGHTS = [40, 62, 45, 78, 58, 90, 72, 86, 68, 94, 80, 100];

const SOURCE_ROWS = [
  { label: "Organic", pct: 42 },
  { label: "Direct",  pct: 28 },
  { label: "Social",  pct: 18 },
];

export function ProductPreviewSection() {
  return (
    <section className="overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-500">
            Product
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Your mission control for growth
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A clean, intuitive dashboard that gives you complete visibility into your lead
            pipeline and revenue — all in one place.
          </p>
        </div>

        {/* Browser mockup */}
        <div className="relative mx-auto max-w-4xl">
          {/* Glow halo */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-r from-primary-500/20 to-secondary-500/20 blur-3xl"
          />

          {/* Browser chrome */}
          <div className="overflow-hidden rounded-2xl border border-border bg-slate-900 shadow-2xl">
            {/* URL bar */}
            <div className="flex items-center gap-2 border-b border-slate-700 bg-slate-800 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-amber-500" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
              </div>
              <div className="mx-4 flex-1">
                <div className="rounded-md bg-slate-700 px-3 py-1 font-mono text-xs text-slate-400">
                  app.connectly.io/dashboard
                </div>
              </div>
            </div>

            {/* App UI */}
            <div className="flex h-[420px] bg-slate-50">
              {/* Mini sidebar */}
              <div className="flex w-14 shrink-0 flex-col items-center gap-3 bg-slate-900 py-5">
                {SIDEBAR_ICONS.map((Icon, i) => (
                  <div
                    key={i}
                    className={`rounded-lg p-2.5 ${i === 0 ? "bg-primary-500" : "bg-slate-800"}`}
                  >
                    <Icon className={`h-4 w-4 ${i === 0 ? "text-white" : "text-slate-400"}`} />
                  </div>
                ))}
              </div>

              {/* Content */}
              <div className="flex-1 overflow-hidden p-5">
                {/* Top bar skeleton */}
                <div className="mb-5 flex items-center justify-between">
                  <div className="h-5 w-28 animate-pulse rounded-md bg-slate-200" />
                  <div className="h-7 w-24 animate-pulse rounded-lg bg-primary-400/60" />
                </div>

                {/* Stat cards */}
                <div className="mb-5 grid grid-cols-4 gap-3">
                  {STAT_CARDS.map(({ label, value, valueClass }) => (
                    <div key={label} className="rounded-xl border border-border bg-white p-3 shadow-sm">
                      <div className="mb-1 text-[10px] text-muted-foreground">{label}</div>
                      <div className={`text-lg font-bold ${valueClass}`}>{value}</div>
                    </div>
                  ))}
                </div>

                {/* Charts row */}
                <div className="grid grid-cols-3 gap-3">
                  {/* Bar chart */}
                  <div className="col-span-2 h-36 rounded-xl border border-border bg-white p-4">
                    <div className="mb-3 text-xs font-semibold text-foreground">Lead Activity</div>
                    <div className="flex h-20 items-end gap-1">
                      {BAR_HEIGHTS.map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t bg-primary-500 opacity-80"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Source breakdown */}
                  <div className="h-36 rounded-xl border border-border bg-white p-4">
                    <div className="mb-3 text-xs font-semibold text-foreground">Top Sources</div>
                    <div className="space-y-2.5">
                      {SOURCE_ROWS.map(({ label, pct }) => (
                        <div key={label}>
                          <div className="mb-0.5 flex justify-between text-[10px]">
                            <span className="text-muted-foreground">{label}</span>
                            <span className="font-semibold">{pct}%</span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-primary-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

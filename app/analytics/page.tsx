import type { Metadata } from "next";
import { BarChart3, Users, TrendingUp, Globe } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { StatCard } from "@/components/sections/StatCard";
import { TrafficChart } from "@/components/sections/TrafficChart";

export const metadata: Metadata = {
  title: "Analytics",
  description: "Deep-dive into your traffic, lead sources, and conversion performance.",
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const MONTH_STATS = [
  { title: "Leads This Month",   value: 1847, icon: Users,     iconColor: "text-primary-500",   iconBg: "bg-primary-50",   trend: { value: 14.2, direction: "up"   as const, label: "vs last month" } },
  { title: "Unique Visitors",    value: 28940, icon: Globe,    iconColor: "text-violet-500",    iconBg: "bg-violet-50",    trend: { value: 9.8,  direction: "up"   as const, label: "vs last month" } },
  { title: "Conversion Rate",    value: "6.4%", icon: TrendingUp, iconColor: "text-secondary-500", iconBg: "bg-secondary-50", trend: { value: 1.2, direction: "up"   as const, label: "vs last month" } },
  { title: "Avg. Session (min)", value: "3:24", icon: BarChart3, iconColor: "text-amber-500",   iconBg: "bg-amber-50",     trend: { value: 0.8,  direction: "down" as const, label: "vs last month" } },
];

const TOP_PAGES = [
  { path: "/pricing",       visitors: 8241, leads: 312, rate: "3.8%" },
  { path: "/features",      visitors: 6180, leads: 198, rate: "3.2%" },
  { path: "/",              visitors: 5920, leads: 156, rate: "2.6%" },
  { path: "/how-it-works",  visitors: 3450, leads: 143, rate: "4.1%" },
  { path: "/blog/saas-tips",visitors: 2890, leads: 89,  rate: "3.1%" },
];

const SOURCES = [
  { label: "Organic Search", pct: 42, color: "bg-primary-500" },
  { label: "Direct",         pct: 28, color: "bg-violet-500" },
  { label: "Social Media",   pct: 18, color: "bg-secondary-500" },
  { label: "Referral",       pct: 8,  color: "bg-amber-500" },
  { label: "Email",          pct: 4,  color: "bg-rose-500" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <Container className="py-8">
        <PageHeader
          title="Analytics"
          description="March 2026 — your performance at a glance."
          breadcrumbs={[{ label: "Connectly" }, { label: "Analytics" }]}
        />

        {/* Month stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {MONTH_STATS.map((s) => <StatCard key={s.title} {...s} />)}
        </div>

        {/* Charts row */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {/* Traffic chart */}
          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-base font-semibold text-foreground">Traffic Overview</h2>
              <span className="text-xs text-muted-foreground">Today (2-hour intervals)</span>
            </div>
            <TrafficChart />
          </div>

          {/* Lead sources */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-5 text-base font-semibold text-foreground">Lead Sources</h2>
            <div className="flex flex-col gap-4">
              {SOURCES.map(({ label, pct, color }) => (
                <div key={label}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${color}`} />
                      <span className="text-muted-foreground">{label}</span>
                    </div>
                    <span className="font-semibold text-foreground">{pct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className={`h-full rounded-full ${color} transition-all duration-700`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top pages table */}
        <div className="mt-6 rounded-xl border border-border bg-card p-6">
          <h2 className="mb-5 text-base font-semibold text-foreground">Top Performing Pages</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Page", "Visitors", "Leads", "Conv. Rate"].map((h) => (
                    <th key={h} className="pb-3 pr-6 text-left font-semibold text-foreground last:pr-0">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TOP_PAGES.map(({ path, visitors, leads, rate }) => (
                  <tr key={path} className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                    <td className="py-3 pr-6 font-mono text-sm text-foreground">{path}</td>
                    <td className="py-3 pr-6 text-muted-foreground">{visitors.toLocaleString()}</td>
                    <td className="py-3 pr-6 text-muted-foreground">{leads}</td>
                    <td className="py-3 font-semibold text-secondary-600">{rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </DashboardLayout>
  );
}

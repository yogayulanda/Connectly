import type { Metadata } from "next";
import Link from "next/link";
import { Eye, Users, MessageSquare, TrendingUp, ArrowUpRight, Plus } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { StatCard } from "@/components/sections/StatCard";
import { TrafficChart } from "@/components/sections/TrafficChart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_LEADS } from "@/lib/mock-data";
import type { LeadStatus } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Overview of your Connectly workspace — visitors, leads, messages, and conversion.",
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const STATS = [
  { title: "Visitors Today",    value: 1248, icon: Eye,          iconColor: "text-violet-500",     iconBg: "bg-violet-50",     trend: { value: 8.2,  direction: "up"   as const, label: "vs yesterday" } },
  { title: "Leads Generated",   value: 84,   icon: Users,        iconColor: "text-primary-500",    iconBg: "bg-primary-50",    trend: { value: 12.5, direction: "up"   as const, label: "vs yesterday" } },
  { title: "Messages Received", value: 327,  icon: MessageSquare,iconColor: "text-secondary-500",  iconBg: "bg-secondary-50",  trend: { value: 3.1,  direction: "down" as const, label: "vs yesterday" } },
  { title: "Conversion Rate",   value: "6.7%", icon: TrendingUp, iconColor: "text-amber-500",      iconBg: "bg-amber-50",      trend: { value: 1.4,  direction: "up"   as const, label: "vs last week" } },
];

const SOURCES = [
  { label: "Organic Search", pct: 42 },
  { label: "Direct",         pct: 28 },
  { label: "Social Media",   pct: 18 },
  { label: "Referral",       pct: 12 },
];

const STATUS_STYLE: Record<LeadStatus, string> = {
  New:       "bg-primary-100 text-primary-700",
  Contacted: "bg-amber-100 text-amber-700",
  Closed:    "bg-secondary-100 text-secondary-700",
};

const RECENT = MOCK_LEADS.slice(0, 5);

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <Container className="py-8">
        <PageHeader
          title="Dashboard"
          description="Welcome back! Here's what's happening today."
          breadcrumbs={[{ label: "Connectly" }, { label: "Dashboard" }]}
          actions={
            <Button id="dashboard-new-lead" size="sm" className="gap-2" asChild>
              <Link href="/leads"><Plus className="h-4 w-4" /> New Lead</Link>
            </Button>
          }
        />

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {STATS.map((s) => <StatCard key={s.title} {...s} />)}
        </div>

        {/* Charts row */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-base font-semibold text-foreground">Traffic — Today</h2>
              <span className="text-xs text-muted-foreground">Last 12 hours</span>
            </div>
            <TrafficChart />
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-5 text-base font-semibold text-foreground">Top Sources</h2>
            <div className="flex flex-col gap-4">
              {SOURCES.map(({ label, pct }) => (
                <div key={label}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="font-semibold text-foreground">{pct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary-500 transition-all duration-700" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent leads */}
        <div className="mt-6 rounded-xl border border-border bg-card p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground">Recent Leads</h2>
            <Link href="/leads" className="flex items-center gap-1 text-sm font-medium text-primary-500 transition-colors hover:text-primary-600">
              View all <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Name", "Phone", "Website", "Date", "Status"].map((h) => (
                    <th key={h} className="pb-3 pr-4 text-left text-sm font-semibold text-foreground last:pr-0">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RECENT.map((lead) => (
                  <tr key={lead.id} className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-100 text-[10px] font-bold text-primary-600">
                          {lead.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                        </div>
                        <span className="font-medium text-foreground">{lead.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-muted-foreground">{lead.phone}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{lead.website}</td>
                    <td className="py-3 pr-4 whitespace-nowrap text-muted-foreground">
                      {new Date(lead.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </td>
                    <td className="py-3">
                      <Badge variant={lead.status === "New" ? "info" : lead.status === "Contacted" ? "warning" : "success"}>
                        {lead.status}
                      </Badge>
                    </td>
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

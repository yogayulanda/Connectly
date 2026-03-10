import type { Metadata } from "next";
import { Plus, Search } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { LeadsTable } from "@/components/sections/LeadsTable";
import { Button } from "@/components/ui/button";
import { MOCK_LEADS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Leads",
  description: "Manage and track all your captured leads across every website.",
};

export default function LeadsPage() {
  return (
    <DashboardLayout>
      <Container className="py-8">
        <PageHeader
          title="Leads"
          description={`${MOCK_LEADS.length} leads captured across all your websites.`}
          breadcrumbs={[{ label: "Connectly" }, { label: "Leads" }]}
          actions={
            <Button id="leads-new-lead" size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              New Lead
            </Button>
          }
        />

        {/* Summary badges */}
        <div className="mt-6 flex flex-wrap gap-4">
          {[
            { label: "Total",     count: MOCK_LEADS.length,                                           color: "bg-slate-100 text-slate-700" },
            { label: "New",       count: MOCK_LEADS.filter((l) => l.status === "New").length,       color: "bg-primary-100 text-primary-700" },
            { label: "Contacted", count: MOCK_LEADS.filter((l) => l.status === "Contacted").length, color: "bg-amber-100 text-amber-700" },
            { label: "Closed",    count: MOCK_LEADS.filter((l) => l.status === "Closed").length,    color: "bg-secondary-100 text-secondary-700" },
          ].map(({ label, count, color }) => (
            <div key={label} className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium ${color}`}>
              <span>{label}</span>
              <span className="font-bold">{count}</span>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="mt-6">
          <LeadsTable leads={MOCK_LEADS} />
        </div>
      </Container>
    </DashboardLayout>
  );
}

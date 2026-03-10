import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { WebsiteCard } from "@/components/sections/WebsiteCard";
import { Button } from "@/components/ui/button";
import { MOCK_WEBSITES } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Websites",
  description: "Manage all your connected websites and their lead capture settings.",
};

export default function WebsitesPage() {
  const active = MOCK_WEBSITES.filter((w) => w.status === "Active").length;

  return (
    <DashboardLayout>
      <Container className="py-8">
        <PageHeader
          title="Websites"
          description={`${MOCK_WEBSITES.length} sites connected · ${active} active.`}
          breadcrumbs={[{ label: "Connectly" }, { label: "Websites" }]}
          actions={
            <Button id="websites-add" size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Add Website
            </Button>
          }
        />

        {/* Total stats bar */}
        <div className="mt-6 grid gap-4 grid-cols-2 sm:grid-cols-4">
          {[
            { label: "Connected",    value: MOCK_WEBSITES.length },
            { label: "Active",       value: active },
            { label: "Total Leads",  value: MOCK_WEBSITES.reduce((s, w) => s + w.leads, 0).toLocaleString() },
            { label: "Total Visitors", value: MOCK_WEBSITES.reduce((s, w) => s + w.visitors, 0).toLocaleString() },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-xl border border-border bg-card px-5 py-4">
              <p className="text-2xl font-bold text-foreground">{value}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        {/* Website cards grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {MOCK_WEBSITES.map((website) => (
            <WebsiteCard key={website.id} website={website} />
          ))}

          {/* Add new website placeholder card */}
          <button
            id="websites-add-card"
            className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-white text-muted-foreground transition-all hover:border-primary-400 hover:bg-primary-50/30 hover:text-primary-500"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <Plus className="h-6 w-6" />
            </div>
            <div className="text-center">
              <p className="font-medium">Add a website</p>
              <p className="mt-0.5 text-xs">Connect a new site in seconds</p>
            </div>
          </button>
        </div>
      </Container>
    </DashboardLayout>
  );
}

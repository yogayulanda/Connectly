"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Lead, LeadStatus } from "@/lib/mock-data";

// ─── Status config ───────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  LeadStatus,
  { variant: "info" | "warning" | "success" }
> = {
  New:       { variant: "info" },
  Contacted: { variant: "warning" },
  Closed:    { variant: "success" },
};

const FILTERS = ["All", "New", "Contacted", "Closed"] as const;
type Filter = (typeof FILTERS)[number];

// ─── Initials avatar ─────────────────────────────────────────────────────────

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-[11px] font-bold text-primary-600">
      {initials}
    </div>
  );
}

// ─── LeadsTable ──────────────────────────────────────────────────────────────

interface LeadsTableProps {
  leads: Lead[];
}

export function LeadsTable({ leads }: LeadsTableProps) {
  const [filter, setFilter]   = useState<Filter>("All");
  const [search, setSearch]   = useState("");

  const visible = leads.filter((l) => {
    const matchStatus = filter === "All" || l.status === filter;
    const matchSearch =
      search === "" ||
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.phone.includes(search);
    return matchStatus && matchSearch;
  });

  return (
    <div>
      {/* Filter / search bar */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Status filters */}
        <div className="flex items-center gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-all",
                filter === f
                  ? "bg-primary-500 text-white shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Search */}
        <input
          type="search"
          placeholder="Search by name or phone…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring sm:w-56"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[680px] text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              <th className="px-4 py-3 text-left font-semibold text-foreground">Name</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Phone</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Message</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Date</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
                  No leads match your filters.
                </td>
              </tr>
            ) : (
              visible.map((lead, i) => (
                <tr
                  key={lead.id}
                  className={cn(
                    "border-b border-border last:border-0 transition-colors hover:bg-muted/30",
                    i % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                  )}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={lead.name} />
                      <div>
                        <p className="font-medium text-foreground">{lead.name}</p>
                        <p className="text-xs text-muted-foreground">{lead.website}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                    {lead.phone}
                  </td>
                  <td className="px-4 py-3 max-w-[220px]">
                    <p className="truncate text-muted-foreground">{lead.message}</p>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                    {new Date(lead.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={STATUS_CONFIG[lead.status].variant}>
                      {lead.status}
                    </Badge>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Count */}
      <p className="mt-3 text-xs text-muted-foreground">
        Showing {visible.length} of {leads.length} leads
      </p>
    </div>
  );
}

import React from "react";
import { Globe, ExternalLink, Pencil, Users, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCompactNumber } from "@/lib/utils";
import type { Website } from "@/lib/mock-data";

interface WebsiteCardProps {
  website: Website;
}

/**
 * Card displaying a single website's name, domain, key metrics,
 * status badge, and action buttons (preview + edit).
 */
export function WebsiteCard({ website }: WebsiteCardProps) {
  return (
    <div className="group relative flex flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Header row */}
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {/* Color dot / favicon placeholder */}
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${website.color} text-white transition-transform duration-200 group-hover:scale-105`}
          >
            <Globe className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-semibold text-foreground">{website.name}</h3>
            <p className="truncate text-sm text-muted-foreground">{website.domain}</p>
          </div>
        </div>

        <Badge
          variant={website.status === "Active" ? "success" : "muted"}
          className="shrink-0"
        >
          {website.status}
        </Badge>
      </div>

      {/* Metrics */}
      <div className="mb-5 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-50 p-3">
          <div className="mb-1 flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Leads</span>
          </div>
          <p className="text-xl font-bold text-foreground">
            {formatCompactNumber(website.leads)}
          </p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <div className="mb-1 flex items-center gap-1.5">
            <Eye className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Visitors</span>
          </div>
          <p className="text-xl font-bold text-foreground">
            {formatCompactNumber(website.visitors)}
          </p>
        </div>
      </div>

      {/* Added date */}
      <p className="mb-4 text-xs text-muted-foreground">
        Added {new Date(website.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
      </p>

      {/* Actions */}
      <div className="mt-auto flex gap-2">
        <Button
          id={`website-preview-${website.id}`}
          variant="outline"
          size="sm"
          className="flex-1 gap-1.5"
          asChild
        >
          <a
            href={`https://${website.domain}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Preview
          </a>
        </Button>

        <Button
          id={`website-edit-${website.id}`}
          variant="ghost"
          size="sm"
          className="flex-1 gap-1.5"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </Button>
      </div>
    </div>
  );
}

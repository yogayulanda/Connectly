import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn, formatCompactNumber } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { StatCardProps, TrendDirection } from "@/lib/types";

// ─── Trend badge ──────────────────────────────────────────────────────────────

const trendConfig: Record<
  TrendDirection,
  { icon: React.ElementType; badgeVariant: "success" | "destructive" | "muted"; label: string }
> = {
  up: { icon: TrendingUp, badgeVariant: "success", label: "increase" },
  down: { icon: TrendingDown, badgeVariant: "destructive", label: "decrease" },
  neutral: { icon: Minus, badgeVariant: "muted", label: "no change" },
};

// ─── StatCard ─────────────────────────────────────────────────────────────────

/**
 * `StatCard` displays a single KPI metric with an icon, value, trend badge,
 * and optional description. Used in dashboard grids.
 */
export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  className,
  iconColor = "text-primary-500",
  iconBg = "bg-primary-50",
}: StatCardProps) {
  const displayValue =
    typeof value === "number" ? formatCompactNumber(value) : value;

  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-200",
        "hover:shadow-md hover:-translate-y-0.5",
        className
      )}
    >
      {/* Subtle gradient overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 gradient-card"
      />

      <CardContent className="px-5 py-4">
        <div className="flex items-start justify-between">
          {/* Left: text content */}
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-muted-foreground">
              {title}
            </span>
            <span className="text-3xl font-bold tracking-tight text-foreground">
              {displayValue}
            </span>
            {description && (
              <span className="text-xs text-muted-foreground">{description}</span>
            )}
            {trend && (
              <div className="flex items-center gap-1.5 mt-1">
                {(() => {
                  const cfg = trendConfig[trend.direction];
                  const TrendIcon = cfg.icon;
                  return (
                    <Badge variant={cfg.badgeVariant} className="gap-1 px-1.5 py-0.5 text-[11px]">
                      <TrendIcon className="h-3 w-3" aria-hidden />
                      <span>
                        {trend.value > 0 ? "+" : ""}
                        {trend.value}%
                      </span>
                      <span className="sr-only">{cfg.label}</span>
                    </Badge>
                  );
                })()}
                {trend.label && (
                  <span className="text-xs text-muted-foreground">
                    {trend.label}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Right: icon */}
          <div
            aria-hidden
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
              "transition-transform duration-200 group-hover:scale-110",
              iconBg
            )}
          >
            <Icon className={cn("h-5 w-5", iconColor)} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

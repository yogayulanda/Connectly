import React from "react";
import { cn } from "@/lib/utils";
import { TRAFFIC_DATA } from "@/lib/mock-data";

interface TrafficChartProps {
  className?: string;
}

const MAX_VISITORS = Math.max(...TRAFFIC_DATA.map((d) => d.visitors));
const MAX_LEADS    = Math.max(...TRAFFIC_DATA.map((d) => d.leads));

/**
 * CSS-only dual bar chart for visitor + lead traffic over time.
 * No external chart library required.
 */
export function TrafficChart({ className }: TrafficChartProps) {
  return (
    <div className={cn("w-full select-none", className)}>
      {/* Legend */}
      <div className="mb-5 flex items-center gap-5">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-sm bg-primary-500" />
          <span className="text-xs text-muted-foreground">Visitors</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-sm bg-secondary-500" />
          <span className="text-xs text-muted-foreground">Leads</span>
        </div>
      </div>

      {/* Chart area */}
      <div className="flex items-end gap-1.5 h-36">
        {TRAFFIC_DATA.map(({ hour, visitors, leads }) => (
          <div key={hour} className="group flex flex-1 flex-col items-center gap-1">
            {/* Paired bars */}
            <div className="flex w-full items-end gap-0.5 h-28">
              {/* Visitor bar */}
              <div
                className="flex-1 min-h-[2px] rounded-t bg-primary-400 opacity-80 transition-all duration-500 group-hover:opacity-100"
                style={{ height: `${(visitors / MAX_VISITORS) * 100}%` }}
                role="img"
                aria-label={`${hour}: ${visitors} visitors`}
              />
              {/* Lead bar */}
              <div
                className="flex-1 min-h-[2px] rounded-t bg-secondary-400 opacity-80 transition-all duration-500 group-hover:opacity-100"
                style={{ height: `${(leads / MAX_LEADS) * 100}%` }}
                role="img"
                aria-label={`${hour}: ${leads} leads`}
              />
            </div>

            {/* Hover tooltip */}
            <div className="pointer-events-none absolute -top-12 z-10 hidden rounded-lg bg-slate-800 px-2 py-1.5 text-[11px] text-white shadow-xl group-hover:block whitespace-nowrap">
              <div className="font-semibold">{hour}</div>
              <div className="text-blue-300">{visitors} visitors</div>
              <div className="text-green-300">{leads} leads</div>
            </div>

            {/* Hour label — every other tick to avoid crowding */}
            <span className="text-[9px] text-muted-foreground mt-1">
              {hour.endsWith("00:00") || hour === "08:00" || hour === "16:00" ? hour : ""}
            </span>
          </div>
        ))}
      </div>

      {/* X-axis labels row */}
      <div className="flex items-start gap-1.5 mt-1">
        {TRAFFIC_DATA.map(({ hour }) => (
          <div key={hour} className="flex-1 text-center">
            <span className="text-[9px] text-muted-foreground">
              {["00:00", "06:00", "12:00", "18:00"].includes(hour) ? hour : ""}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

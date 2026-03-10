import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { NavItem } from "@/lib/types";

export interface NavLinkProps {
  item: NavItem;
  collapsed: boolean;
  isActive: boolean;
}

/**
 * A single sidebar navigation link.
 * Renders icon + label when expanded, icon-only with tooltip when collapsed.
 */
export function SidebarNavLink({ item, collapsed, isActive }: NavLinkProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      title={collapsed ? item.label : undefined}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
        "hover:bg-sidebar-hover hover:text-white",
        isActive
          ? "bg-primary-600 text-white shadow-lg shadow-primary-500/20"
          : "text-sidebar-foreground",
        item.disabled && "pointer-events-none opacity-50"
      )}
    >
      {/* Active indicator bar */}
      {isActive && (
        <span
          className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-white"
          aria-hidden
        />
      )}

      <Icon
        className={cn(
          "shrink-0 transition-transform duration-200",
          collapsed ? "h-5 w-5" : "h-[18px] w-[18px]",
          isActive ? "text-white" : "text-sidebar-foreground group-hover:text-white"
        )}
      />

      {!collapsed && (
        <>
          <span className="flex-1 truncate">{item.label}</span>
          {item.badge !== undefined && (
            <Badge
              variant={isActive ? "outline" : "info"}
              className={cn(
                "ml-auto h-5 min-w-[20px] px-1.5 text-[10px] font-semibold leading-none",
                isActive && "border-white/30 bg-white/20 text-white"
              )}
            >
              {item.badge}
            </Badge>
          )}
        </>
      )}

      {/* Tooltip shown only in collapsed state */}
      {collapsed && (
        <span
          className={cn(
            "pointer-events-none absolute left-full ml-3 z-50",
            "rounded-md bg-slate-800 px-2 py-1 text-xs text-white shadow-xl",
            "opacity-0 transition-opacity group-hover:opacity-100",
            "whitespace-nowrap"
          )}
        >
          {item.label}
          {item.badge !== undefined && (
            <span className="ml-1.5 rounded-full bg-primary-500 px-1.5 py-0.5 text-[10px]">
              {item.badge}
            </span>
          )}
        </span>
      )}
    </Link>
  );
}

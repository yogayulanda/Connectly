"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Globe,
  Users,
  MessageSquare,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react";
import { cn, getInitials } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { SidebarNavLink } from "./SidebarNavLink";
import type { NavItem, SidebarProps } from "@/lib/types";

// ─── Default nav items ────────────────────────────────────────────────────────

export const defaultNavItems: NavItem[] = [
  { label: "Dashboard",     href: "/dashboard",     icon: LayoutDashboard },
  { label: "Websites",      href: "/websites",      icon: Globe },
  { label: "Leads",         href: "/leads",         icon: Users,         badge: "12" },
  { label: "Conversations", href: "/conversations", icon: MessageSquare, badge: "3" },
  { label: "Analytics",     href: "/analytics",     icon: BarChart3 },
  { label: "Settings",      href: "/settings",      icon: Settings },
];

// ─── Sidebar ──────────────────────────────────────────────────────────────────

export function Sidebar({
  navItems = defaultNavItems,
  user,
  collapsed = false,
  onToggle,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      id="main-sidebar"
      aria-label="Main navigation"
      className={cn(
        "relative flex h-full flex-col bg-sidebar overflow-hidden",
        "transition-all duration-300 ease-in-out",
        collapsed ? "w-sidebar-collapsed" : "w-sidebar"
      )}
    >
      {/* ── Logo ──────────────────────────────────── */}
      <div
        className={cn(
          "flex h-16 items-center gap-2.5 px-4 shrink-0",
          collapsed && "justify-center px-0"
        )}
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg gradient-primary shadow-md">
          <Zap className="h-4 w-4 text-white" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <span className="text-lg font-bold text-white tracking-tight">
            Connectly
          </span>
        )}
      </div>

      <Separator className="bg-sidebar-border" />

      {/* ── Nav items ─────────────────────────────── */}
      <nav
        className="flex-1 overflow-y-auto sidebar-scroll px-3 py-4"
        aria-label="Sidebar navigation"
      >
        <ul className="flex flex-col gap-1" role="list">
          {navItems.map((item) => (
            <li key={item.href}>
              <SidebarNavLink
                item={item}
                collapsed={collapsed}
                isActive={
                  pathname === item.href ||
                  pathname.startsWith(item.href + "/")
                }
              />
            </li>
          ))}
        </ul>
      </nav>

      <Separator className="bg-sidebar-border" />

      {/* ── User footer ───────────────────────────── */}
      {user && (
        <div
          className={cn(
            "flex items-center gap-3 px-3 py-4 shrink-0",
            collapsed && "justify-center"
          )}
        >
          <Avatar className="h-8 w-8 shrink-0">
            {user.avatarUrl && (
              <AvatarImage src={user.avatarUrl} alt={user.name} />
            )}
            <AvatarFallback className="text-xs">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-sm font-medium text-white">
                {user.name}
              </p>
              <p className="truncate text-xs text-sidebar-foreground">
                {user.role ?? user.email}
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── Collapse toggle ───────────────────────── */}
      <button
        id="sidebar-toggle"
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={cn(
          "absolute -right-3 top-[72px] z-10",
          "flex h-6 w-6 items-center justify-center rounded-full",
          "border border-sidebar-border bg-sidebar text-sidebar-foreground shadow-md",
          "transition-all duration-200 hover:bg-primary-600 hover:text-white hover:border-primary-600"
        )}
      >
        {collapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </button>
    </aside>
  );
}

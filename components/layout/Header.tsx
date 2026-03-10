"use client";

import React from "react";
import { Menu, Bell, Search, Settings } from "lucide-react";
import { cn, getInitials } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { HeaderProps } from "@/lib/types";

// ─── NotificationBell ─────────────────────────────────────────────────────────

interface NotificationBellProps {
  count?: number;
}

function NotificationBell({ count = 0 }: NotificationBellProps) {
  return (
    <button
      id="header-notifications"
      aria-label={count > 0 ? `${count} unread notifications` : "Notifications"}
      className={cn(
        "relative flex h-9 w-9 items-center justify-center rounded-lg",
        "text-muted-foreground transition-all duration-200",
        "hover:bg-accent hover:text-foreground"
      )}
    >
      <Bell className="h-[18px] w-[18px]" />
      {count > 0 && (
        <span
          aria-hidden
          className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary-500 text-[9px] font-bold text-white"
        >
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────

export function Header({ title, onMenuToggle, user }: HeaderProps) {
  return (
    <header
      id="main-header"
      className={cn(
        "flex h-16 shrink-0 items-center gap-4 px-6",
        "border-b border-border bg-background/80 backdrop-blur-sm",
        "sticky top-0 z-30"
      )}
    >
      {/* Mobile menu toggle */}
      <Button
        id="header-menu-toggle"
        variant="ghost"
        size="icon"
        onClick={onMenuToggle}
        aria-label="Toggle navigation menu"
        className="lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Page title */}
      {title && (
        <h1 className="hidden text-lg font-semibold text-foreground sm:block">
          {title}
        </h1>
      )}

      {/* Search bar */}
      <div className="relative ml-auto flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        <Input
          id="header-search"
          type="search"
          placeholder="Search…"
          className="pl-9 pr-4 bg-muted/50 border-transparent focus-visible:border-input focus-visible:bg-background"
          aria-label="Global search"
        />
      </div>

      {/* Right section */}
      <div className="flex items-center gap-1 shrink-0">
        <NotificationBell count={3} />

        <button
          id="header-settings"
          aria-label="Settings"
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg",
            "text-muted-foreground transition-all duration-200",
            "hover:bg-accent hover:text-foreground"
          )}
        >
          <Settings className="h-[18px] w-[18px]" />
        </button>

        {/* User avatar */}
        {user && (
          <button
            id="header-user-menu"
            aria-label="Open user menu"
            className="ml-2 flex items-center gap-2 rounded-lg px-2 py-1.5 transition-all duration-200 hover:bg-accent"
          >
            <Avatar className="h-7 w-7">
              {user.avatarUrl && (
                <AvatarImage src={user.avatarUrl} alt={user.name} />
              )}
              <AvatarFallback className="text-[11px]">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            <div className="hidden text-left md:block">
              <p className="text-sm font-medium leading-none">{user.name}</p>
              <p className="mt-0.5 text-xs text-muted-foreground leading-none">
                {user.role ?? "Member"}
              </p>
            </div>
          </button>
        )}
      </div>
    </header>
  );
}

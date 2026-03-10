"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Sidebar, defaultNavItems } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import type { DashboardLayoutProps, User } from "@/lib/types";

// ─── Default demo user ────────────────────────────────────────────────────────

const demoUser: User = {
  id: "1",
  name: "Alex Johnson",
  email: "alex@connectly.io",
  role: "Admin",
};

// ─── Mobile overlay ───────────────────────────────────────────────────────────

interface MobileOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

function MobileOverlay({ isOpen, onClose }: MobileOverlayProps) {
  if (!isOpen) return null;
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
      onClick={onClose}
    />
  );
}

// ─── DashboardLayout ──────────────────────────────────────────────────────────

export function DashboardLayout({
  children,
  navItems = defaultNavItems,
  user = demoUser,
}: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);
  const toggleMobileSidebar = () => setMobileSidebarOpen((prev) => !prev);
  const closeMobileSidebar = () => setMobileSidebarOpen(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* ── Mobile overlay ────────────────────────── */}
      <MobileOverlay isOpen={mobileSidebarOpen} onClose={closeMobileSidebar} />

      {/* ── Sidebar (desktop: inline, mobile: overlay) ── */}
      <div
        className={cn(
          // Mobile: fixed overlay
          "fixed inset-y-0 left-0 z-30 lg:relative lg:z-auto",
          "transition-transform duration-300 ease-in-out",
          mobileSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        )}
      >
        <Sidebar
          navItems={navItems}
          user={user}
          collapsed={sidebarCollapsed}
          onToggle={toggleSidebar}
        />
      </div>

      {/* ── Main content area ─────────────────────── */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          user={user}
          onMenuToggle={toggleMobileSidebar}
        />

        <main
          id="main-content"
          className={cn(
            "flex-1 overflow-y-auto content-scroll",
            "bg-slate-50/50 animate-fade-in"
          )}
          aria-label="Main content"
        >
          {children}
        </main>
      </div>
    </div>
  );
}

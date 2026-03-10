import { LucideIcon } from "lucide-react";

// ─────────────────────────────────────────────
// Navigation
// ─────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string | number;
  disabled?: boolean;
}

export interface NavGroup {
  label?: string;
  items: NavItem[];
}

// ─────────────────────────────────────────────
// User / Auth
// ─────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role?: string;
}

// ─────────────────────────────────────────────
// Layout Component Props
// ─────────────────────────────────────────────

export interface SidebarProps {
  navItems: NavItem[];
  user?: User;
  collapsed?: boolean;
  onToggle?: () => void;
}

export interface HeaderProps {
  title?: string;
  onMenuToggle?: () => void;
  user?: User;
}

export interface DashboardLayoutProps {
  children: React.ReactNode;
  navItems?: NavItem[];
  user?: User;
}

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "2xl" | "full";

export interface ContainerProps {
  children: React.ReactNode;
  size?: ContainerSize;
  className?: string;
  as?: React.ElementType;
}

// ─────────────────────────────────────────────
// Section Component Props
// ─────────────────────────────────────────────

export interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
  className?: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

// ─────────────────────────────────────────────
// Dashboard / Data
// ─────────────────────────────────────────────

export type TrendDirection = "up" | "down" | "neutral";

export interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    direction: TrendDirection;
    label?: string;
  };
  className?: string;
  iconColor?: string;
  iconBg?: string;
}

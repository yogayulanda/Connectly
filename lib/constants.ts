// ─────────────────────────────────────────────
// App / Brand
// ─────────────────────────────────────────────

export const APP_NAME = "Connectly" as const;
export const APP_DESCRIPTION =
  "Connectly — the all-in-one SaaS platform to capture leads, manage conversations, and grow your business.";
export const APP_URL = "https://connectly.io";

// ─────────────────────────────────────────────
// Design tokens (runtime references)
// ─────────────────────────────────────────────

export const BRAND = {
  primary: "#3B82F6",
  secondary: "#22C55E",
} as const;

// ─────────────────────────────────────────────
// Layout
// ─────────────────────────────────────────────

export const SIDEBAR_WIDTH = 260; // px
export const SIDEBAR_COLLAPSED_WIDTH = 72; // px
export const HEADER_HEIGHT = 64; // px

// ─────────────────────────────────────────────
// Routes
// ─────────────────────────────────────────────

export const ROUTES = {
  home: "/",
  dashboard: "/dashboard",
  websites: "/websites",
  leads: "/leads",
  conversations: "/conversations",
  analytics: "/analytics",
  settings: "/settings",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

// ─────────────────────────────────────────────
// Pagination
// ─────────────────────────────────────────────

export const DEFAULT_PAGE_SIZE = 20;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

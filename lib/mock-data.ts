// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

export type LeadStatus = "New" | "Contacted" | "Closed";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  message: string;
  date: string;
  status: LeadStatus;
  source: string;
  website: string;
}

export interface Website {
  id: string;
  name: string;
  domain: string;
  leads: number;
  visitors: number;
  status: "Active" | "Paused";
  createdAt: string;
  color: string;
}

export interface TrafficPoint {
  hour: string;
  visitors: number;
  leads: number;
}

// ─────────────────────────────────────────────
// Leads
// ─────────────────────────────────────────────

export const MOCK_LEADS: Lead[] = [
  { id: "1", name: "Sarah Johnson",   phone: "+1 (555) 012-3456", message: "Interested in the Pro plan, need more details about integrations.", date: "2026-03-09", status: "New",       source: "Organic",  website: "acme.com" },
  { id: "2", name: "Marcus Chen",     phone: "+1 (555) 234-5678", message: "Can we schedule a demo call for next week?",                    date: "2026-03-09", status: "Contacted", source: "Direct",    website: "getflow.io" },
  { id: "3", name: "Emily Rodriguez", phone: "+1 (555) 345-6789", message: "Our team is looking for a lead management solution for 5 sites.", date: "2026-03-08", status: "New",       source: "Social",    website: "acme.com" },
  { id: "4", name: "David Kim",       phone: "+1 (555) 456-7890", message: "Already using a competitor. What makes Connectly different?",   date: "2026-03-08", status: "Contacted", source: "Referral",  website: "brandco.store" },
  { id: "5", name: "Priya Patel",     phone: "+1 (555) 567-8901", message: "Ready to upgrade from Starter to Pro. Please contact me.",      date: "2026-03-07", status: "Closed",    source: "Email",     website: "getflow.io" },
  { id: "6", name: "Tom Williams",    phone: "+1 (555) 678-9012", message: "How quickly can I get set up? Need this running this week.",    date: "2026-03-07", status: "New",       source: "Organic",   website: "brandco.store" },
  { id: "7", name: "Alice Foster",    phone: "+1 (555) 789-0123", message: "Looking for enterprise pricing on 10+ sites.",                  date: "2026-03-06", status: "Contacted", source: "Direct",    website: "acme.com" },
  { id: "8", name: "James Park",      phone: "+1 (555) 890-1234", message: "Great product! Already signed up. Just saying thanks.",         date: "2026-03-06", status: "Closed",    source: "Organic",   website: "getflow.io" },
  { id: "9", name: "Nina Taylor",     phone: "+1 (555) 901-2345", message: "Saw you at TechConf. Interested in the analytics features.",    date: "2026-03-05", status: "New",       source: "Event",     website: "acme.com" },
  { id: "10", name: "Carlos Reyes",   phone: "+1 (555) 012-3457", message: "Need help migrating from our old tool. Is there an import?",    date: "2026-03-05", status: "Contacted", source: "Social",    website: "devblog.co" },
];

// ─────────────────────────────────────────────
// Websites
// ─────────────────────────────────────────────

export const MOCK_WEBSITES: Website[] = [
  { id: "1", name: "Acme Corp",     domain: "acme.com",      leads: 1203, visitors: 18240, status: "Active", createdAt: "2025-11-12", color: "bg-primary-500" },
  { id: "2", name: "GetFlow App",   domain: "getflow.io",    leads: 874,  visitors: 11890, status: "Active", createdAt: "2025-12-01", color: "bg-violet-500" },
  { id: "3", name: "BrandCo Store", domain: "brandco.store", leads: 512,  visitors: 9320,  status: "Active", createdAt: "2026-01-08", color: "bg-secondary-500" },
  { id: "4", name: "Dev Blog",      domain: "devblog.co",    leads: 258,  visitors: 4210,  status: "Paused", createdAt: "2026-02-03", color: "bg-slate-400" },
];

// ─────────────────────────────────────────────
// Traffic (last 12 hours, 2-hour intervals)
// ─────────────────────────────────────────────

export const TRAFFIC_DATA: TrafficPoint[] = [
  { hour: "00:00", visitors: 24,  leads: 2  },
  { hour: "02:00", visitors: 18,  leads: 1  },
  { hour: "04:00", visitors: 14,  leads: 0  },
  { hour: "06:00", visitors: 36,  leads: 3  },
  { hour: "08:00", visitors: 91,  leads: 7  },
  { hour: "10:00", visitors: 145, leads: 11 },
  { hour: "12:00", visitors: 182, leads: 15 },
  { hour: "14:00", visitors: 204, leads: 18 },
  { hour: "16:00", visitors: 168, leads: 13 },
  { hour: "18:00", visitors: 137, leads: 10 },
  { hour: "20:00", visitors: 99,  leads: 8  },
  { hour: "22:00", visitors: 68,  leads: 5  },
];

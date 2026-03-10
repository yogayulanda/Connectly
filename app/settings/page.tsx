import type { Metadata } from "next";
import { User, Bell, Lock, CreditCard, Zap, Check } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your Connectly account settings, notifications, and billing.",
};

// ─── Section wrapper ──────────────────────────────────────────────────────────

function SettingsSection({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-start gap-4 p-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50">
          <Icon className="h-5 w-5 text-primary-500" />
        </div>
        <div>
          <h2 className="font-semibold text-foreground">{title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <Separator />
      <div className="p-6">{children}</div>
    </div>
  );
}

// ─── Toggle row ───────────────────────────────────────────────────────────────

function ToggleRow({ label, description, defaultOn }: { label: string; description: string; defaultOn?: boolean }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <div
        className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors ${defaultOn ? "bg-primary-500" : "bg-muted"}`}
        role="switch"
        aria-checked={defaultOn}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${defaultOn ? "translate-x-5" : "translate-x-0.5"}`}
        />
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <Container size="lg" className="py-8">
        <PageHeader
          title="Settings"
          description="Manage your profile, notifications, and billing preferences."
          breadcrumbs={[{ label: "Connectly" }, { label: "Settings" }]}
        />

        <div className="mt-8 flex flex-col gap-6">
          {/* Profile */}
          <SettingsSection icon={User} title="Profile" description="Update your personal information and account details.">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Full name</label>
                <Input id="settings-name" defaultValue="Alex Johnson" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Email address</label>
                <Input id="settings-email" type="email" defaultValue="alex@connectly.io" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Company name</label>
                <Input id="settings-company" defaultValue="Connectly Inc." />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Timezone</label>
                <Input id="settings-timezone" defaultValue="America/New_York (UTC-5)" readOnly className="bg-muted/30 cursor-not-allowed" />
              </div>
            </div>
            <div className="mt-5">
              <Button id="settings-profile-save" size="sm">Save changes</Button>
            </div>
          </SettingsSection>

          {/* Notifications */}
          <SettingsSection icon={Bell} title="Notifications" description="Choose which events trigger email and in-app alerts.">
            <div className="divide-y divide-border">
              <ToggleRow label="New lead captured"      description="Get notified whenever a new lead is captured on any site." defaultOn />
              <ToggleRow label="Lead status changed"    description="Alert when a lead moves from New → Contacted → Closed."    defaultOn />
              <ToggleRow label="Weekly digest"          description="Summary of leads, visitors, and performance every Monday."  defaultOn />
              <ToggleRow label="Website goes offline"   description="Immediate alert if any connected site stops responding."    />
              <ToggleRow label="Product announcements"  description="News about new Connectly features and updates."            defaultOn />
            </div>
          </SettingsSection>

          {/* Security */}
          <SettingsSection icon={Lock} title="Security" description="Manage your password and two-factor authentication.">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label className="mb-1.5 block text-sm font-medium text-foreground">Current password</label>
                <Input id="settings-current-password" type="password" placeholder="••••••••" />
              </div>
              <div className="flex-1">
                <label className="mb-1.5 block text-sm font-medium text-foreground">New password</label>
                <Input id="settings-new-password" type="password" placeholder="Min. 8 characters" />
              </div>
              <Button id="settings-change-password" variant="outline" size="sm" className="shrink-0">
                Update password
              </Button>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-lg bg-muted/40 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-foreground">Two-factor authentication</p>
                <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
              </div>
              <Button id="settings-2fa" variant="outline" size="sm">Enable 2FA</Button>
            </div>
          </SettingsSection>

          {/* Billing */}
          <SettingsSection icon={CreditCard} title="Billing" description="Your current plan and payment details.">
            <div className="flex items-center justify-between rounded-xl bg-primary-50 border border-primary-200 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-primary">
                  <Zap className="h-5 w-5 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-foreground">Pro Plan</p>
                    <Badge variant="default" className="text-[10px]">Active</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">$79 / month · renews Apr 9, 2026</p>
                </div>
              </div>
              <Button id="settings-upgrade" size="sm" variant="outline">Upgrade to Business</Button>
            </div>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {["5 websites", "5,000 leads / month", "AI conversations", "Priority support", "All integrations", "Advanced analytics"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-secondary-500 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <Button id="settings-billing-portal" variant="ghost" size="sm" className="text-muted-foreground">
                Manage billing & invoices →
              </Button>
            </div>
          </SettingsSection>
        </div>
      </Container>
    </DashboardLayout>
  );
}

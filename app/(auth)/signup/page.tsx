import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = { title: "Create Account" };

// ─── Google icon ──────────────────────────────────────────────────────────────

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden>
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

// ─── Trial perks ──────────────────────────────────────────────────────────────

const PERKS = [
  "14-day free trial — no credit card required",
  "Set up in under 5 minutes",
  "Cancel anytime, no questions asked",
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SignupPage() {
  return (
    <div className="w-full max-w-md animate-fade-in">
      {/* Card */}
      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-xl shadow-slate-200/60">
        {/* Brand top bar */}
        <div className="h-1 w-full gradient-primary" />

        <div className="p-8">
          {/* Heading */}
          <div className="mb-5 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Create your account</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Start capturing leads in under 5 minutes
            </p>
          </div>

          {/* Trial perks */}
          <div className="mb-5 flex flex-col gap-1.5 rounded-xl bg-secondary-50 px-4 py-3.5">
            {PERKS.map((perk) => (
              <div key={perk} className="flex items-center gap-2 text-sm text-secondary-700">
                <Check className="h-3.5 w-3.5 shrink-0 text-secondary-500" />
                {perk}
              </div>
            ))}
          </div>

          {/* Google SSO */}
          <button
            id="signup-google"
            type="button"
            className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-border py-2.5 text-sm font-medium text-foreground transition-all hover:bg-muted hover:shadow-sm active:scale-[0.98]"
          >
            <GoogleIcon />
            Sign up with Google
          </button>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">or with email</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Form */}
          <form className="flex flex-col gap-4" noValidate>
            {/* Name + Business side by side on sm+ */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="signup-name" className="mb-1.5 block text-sm font-medium text-foreground">
                  Full name
                </label>
                <Input
                  id="signup-name"
                  type="text"
                  placeholder="Alex Johnson"
                  autoComplete="name"
                  required
                />
              </div>
              <div>
                <label htmlFor="signup-business" className="mb-1.5 block text-sm font-medium text-foreground">
                  Business name
                </label>
                <Input
                  id="signup-business"
                  type="text"
                  placeholder="Acme Corp"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="signup-email" className="mb-1.5 block text-sm font-medium text-foreground">
                Email address
              </label>
              <Input
                id="signup-email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                required
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="mb-1.5 block text-sm font-medium text-foreground">
                Password
              </label>
              <Input
                id="signup-password"
                type="password"
                placeholder="Min. 8 characters"
                autoComplete="new-password"
                required
              />
              <p className="mt-1.5 text-xs text-muted-foreground">
                Must be at least 8 characters long.
              </p>
            </div>

            <Button id="signup-submit" type="submit" size="default" className="mt-1 w-full gap-2">
              Create free account
              <ArrowRight className="h-4 w-4" />
            </Button>

            {/* Legal */}
            <p className="text-center text-xs leading-relaxed text-muted-foreground">
              By creating an account you agree to our{" "}
              <Link href="#" className="text-primary-500 hover:underline">Terms of Service</Link>
              {" "}and{" "}
              <Link href="#" className="text-primary-500 hover:underline">Privacy Policy</Link>.
            </p>
          </form>
        </div>
      </div>

      {/* Login link */}
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary-500 hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}

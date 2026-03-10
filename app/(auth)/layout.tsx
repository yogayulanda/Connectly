import type { Metadata } from "next";
import Link from "next/link";
import { Zap } from "lucide-react";

export const metadata: Metadata = {
  title: { template: "%s | Connectly", default: "Connectly" },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/40">
      {/* Decorative glow orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary-500/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-secondary-500/5 blur-3xl" />
      </div>

      {/* Top nav */}
      <header className="relative z-10 flex h-16 shrink-0 items-center px-6 sm:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary shadow-md">
            <Zap className="h-4 w-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">Connectly</span>
        </Link>
      </header>

      {/* Page content */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-12">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex h-14 shrink-0 items-center justify-center gap-3">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Connectly, Inc.
        </p>
        <span className="text-muted-foreground/40">·</span>
        <Link href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">Privacy</Link>
        <span className="text-muted-foreground/40">·</span>
        <Link href="#" className="text-xs text-muted-foreground transition-colors hover:text-foreground">Terms</Link>
      </footer>
    </div>
  );
}

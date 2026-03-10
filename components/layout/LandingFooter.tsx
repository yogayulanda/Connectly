import React from "react";
import Link from "next/link";
import { Zap } from "lucide-react";

const FOOTER_LINKS: Record<string, string[]> = {
  Product:  ["Features", "Pricing", "How it works", "Changelog"],
  Company:  ["About", "Blog", "Careers", "Press"],
  Legal:    ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
  Support:  ["Help Centre", "Status", "Contact", "Community"],
};

export function LandingFooter() {
  return (
    <footer className="bg-slate-950 py-16 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                <Zap className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold text-white">Connectly</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed">
              The all-in-one platform to capture leads, manage conversations, and grow your
              business — faster than ever before.
            </p>
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} Connectly, Inc. All rights reserved.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3 className="mb-4 text-sm font-semibold text-white">{section}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm transition-colors hover:text-white"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            Built with ❤️ for growing businesses worldwide.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-600">
            <Link href="#" className="hover:text-slate-400 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-slate-400 transition-colors">Terms</Link>
            <Link href="#" className="hover:text-slate-400 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

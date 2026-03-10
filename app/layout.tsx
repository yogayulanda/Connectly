import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Connectly",
    template: "%s | Connectly",
  },
  description:
    "Connectly — the all-in-one SaaS platform to capture leads, manage conversations, and grow your business.",
  keywords: ["SaaS", "leads", "conversations", "analytics", "Connectly"],
  authors: [{ name: "Connectly Team" }],
  metadataBase: new URL("https://connectly.io"),
  openGraph: {
    title: "Connectly",
    description: "Capture leads, manage conversations, grow your business.",
    type: "website",
    locale: "en_US",
    siteName: "Connectly",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

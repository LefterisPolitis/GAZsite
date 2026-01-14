import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GoogleAdsense from "@/components/GoogleAdsense";
import SiteFooter from "@/components/SiteFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "GAZ — Gaming Reviews",
    template: "%s | GAZ",
  },
  description:
    "GAZ (Project Z): Game reviews, Backlog αναλύσεις, 2025 κυκλοφορίες και προσωπικές απόψεις.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"),
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "GAZ — Gaming Reviews",
    description:
      "Game reviews με έμφαση στο περιεχόμενο: Most Recent, Backlog, 2025, Γνώμη μου.",
    url: "/",
    siteName: "GAZ",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-zinc-950 text-zinc-100 min-h-screen antialiased selection:bg-indigo-500/20 selection:text-indigo-100 flex flex-col`}
      >
        {/* AdSense Placeholder */}
        <GoogleAdsense pId="ca-pub-XXXXXXXXXXXXXXXX" />
        
        {/* Background glow */}
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(80rem_40rem_at_50%_-10%,rgba(99,102,241,0.12),transparent)]" />
        
        {/* Main Content grows to fill space */}
        <div className="flex-1">
          {children}
        </div>

        {/* Footer is always at the bottom */}
        <SiteFooter />
      </body>
    </html>
  );
}
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Toast from "@/components/ui/Toast";
import InkSpill from "@/components/ui/InkSpill";
import Controller from "@/components/Controller";
import SessionGuard from "@/components/SessionGuard";
import { profile, site } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s | Fandy Ahmad",
  },
  description: site.description,
  applicationName: profile.fullName,
  authors: [{ name: profile.fullName }],
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.title,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f1ece0",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="antialiased">
      <body>
        <InkSpill />

        <a href="#main" className="skip-link">
          Skip to content
        </a>

        {children}

        <Controller />
        <SessionGuard />
        <Toast />
      </body>
    </html>
  );
}

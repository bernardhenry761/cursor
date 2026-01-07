import type { Metadata } from "next";
import "./globals.css";
import { SiteNav } from "@/components/SiteNav";

export const metadata: Metadata = {
  title: "FocusVault — Clarity that compounds",
  description:
    "A daily check-in app that turns tiny reflections into momentum. Freemium, with Premium at $5/month.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen text-white antialiased">
        <SiteNav />
        <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10">
          {children}
        </main>
      </body>
    </html>
  );
}


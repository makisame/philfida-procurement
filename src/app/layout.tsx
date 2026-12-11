import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PhilFIDA RO IX — Procurement",
  description:
    "Procurement monitoring for PhilFIDA Regional Office IX, FY 2026",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
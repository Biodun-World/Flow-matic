import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flowmatic — Automate Everything",
  description: "The B2B SaaS platform that supercharges your team's workflow.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
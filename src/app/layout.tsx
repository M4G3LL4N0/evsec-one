import "./globals.css";
import { VentureSignature } from "@/components/VentureSignature";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EvSec-One | Personal Security Prototype",
  description:
    "An early personal-security prototype with a local sample review. No live scans, monitoring, removal services, accounts, or billing are connected.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}
        <VentureSignature tone="dark" variant="default" />
      </body>
    </html>
  );
}

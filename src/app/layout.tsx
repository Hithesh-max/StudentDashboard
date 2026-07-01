import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Opportunity Dashboard",
  description: "Manage upcoming hackathons, internships, scholarships, calendar deadlines, and seek advice from your Opportunity Copilot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

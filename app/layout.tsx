import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sam Orouji",
  description: "Computer Engineering at Georgia Tech",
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

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TAXIMETER PRO",
  description: "Transparent cooperative taxi marketplace with H3 balancing and fair pricing."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="cyber-shell scanline antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "PCGO admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}

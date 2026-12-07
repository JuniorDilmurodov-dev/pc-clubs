import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { ALLOW_INDEX, THEME_BG } from "@/config";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Suspense } from "react";
import Track from "@/components/analytics/Track";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// viewportFit "cover": standalone (black-translucent) rejimda env(safe-area-inset-*) ishlashi uchun
export const viewport: Viewport = {
  themeColor: THEME_BG,
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    appleWebApp: { capable: true, title: "PCGO", statusBarStyle: "black-translucent" },
    robots: ALLOW_INDEX ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html suppressHydrationWarning
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Suspense fallback={null}>
          <Track />
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}

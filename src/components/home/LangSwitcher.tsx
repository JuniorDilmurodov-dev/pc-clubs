"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { track } from "@/lib/track";
import { locales, type Locale } from "@/i18n/config";

export default function LangSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  const rest = pathname.split("/").slice(2).join("/");
  return (
    <nav aria-label={label} className="flex h-9 shrink-0 rounded-lg border border-line bg-surface p-1 lg:h-12 lg:rounded-xl">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest ? `/${rest}` : ""}`}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => l !== lang && track("lang", l)}
          // Mobilda ixcham (h-9), lekin bosish maydoni ≥44px: ko'rinmas ::before kengaytma
          className={`relative flex min-w-10 items-center justify-center rounded-md px-2 text-xs font-bold uppercase before:absolute before:-inset-x-0.5 before:-inset-y-2.5 before:content-[''] lg:min-w-11 lg:rounded-lg lg:text-sm lg:before:hidden ${
            l === lang ? "bg-accent text-accent-ink" : "text-muted hover:text-foreground"
          }`}
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}

import Image from "next/image";
import Link from "next/link";
import { BRAND_NAME } from "@/config";
import type { Locale } from "@/i18n/config";

/**
 * Sayt logotipi (rasm): public/brand/pcgo_logo_transparent.png, 156×76.
 * Balandlik className orqali (default h-8 mobil / lg:h-13 = 52px, desktop'da LangSwitcher h-12 dan biroz katta). Eslatma: 3x retina uchun manba ≥96px balandlik bo'lishi kerak —
 * hozirgi 76px, shuning uchun SVG yoki kattaroq PNG kutilmoqda.
 */
export default function Logo({ lang, className = "h-8 lg:h-13" }: { lang: Locale; className?: string }) {
  return (
    <Link href={`/${lang}`} className="inline-flex min-h-11 items-center">
      <Image
        src="/brand/pcgo_logo_transparent.png"
        alt={BRAND_NAME}
        width={156}
        height={76}
        preload
        className={`w-auto ${className}`}
      />
    </Link>
  );
}

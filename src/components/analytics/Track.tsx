"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track, type TrackEvent } from "@/lib/track";

// Har sahifa o'tishida bitta anonim hisob (cookie yo'q, IP saqlanmaydi).
export default function Track() {
  const pathname = usePathname();
  useEffect(() => {
    let ref = "";
    try {
      const u = new URL(document.referrer);
      if (u.host !== location.host) ref = u.hostname.replace(/^www\./, "");
    } catch {}
    navigator.sendBeacon(
      "/api/track",
      new Blob([JSON.stringify({ path: pathname, ref: ref || "direct" })], { type: "application/json" }),
    );
  }, [pathname]);
  // Server komponentlardagi havolalar: data-track="call" data-track-label="<clubId>"
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (el) track(el.dataset.track as TrackEvent, el.dataset.trackLabel ?? "");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

// Anonim hodisa yuborish (client). Server tomonda oq ro'yxat bo'yicha tekshiriladi: /api/track
export type TrackEvent =
  | "call" | "telegram" | "directions" | "google" | "owner" | "feedback"
  | "search" | "filter" | "sort" | "view" | "geo" | "lang";

export function track(name: TrackEvent, label = ""): void {
  if (typeof navigator === "undefined" || !navigator.sendBeacon) return;
  navigator.sendBeacon(
    "/api/track",
    new Blob([JSON.stringify({ event: name, label })], { type: "application/json" }),
  );
}

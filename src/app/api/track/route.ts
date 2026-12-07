import { createHash } from "node:crypto";
import { recordHit } from "@/lib/analytics-store";

const BOT_RE = /bot|crawl|spider|preview|headless|lighthouse|monitor/i;
const EVENTS = new Set([
  "call", "telegram", "directions", "google", "owner", "feedback",
  "search", "filter", "sort", "view", "geo", "lang",
]);
const CLUB_EVENTS = new Set(["call", "telegram", "directions", "google", "feedback"]);
const ENUMS: Record<string, string[]> = {
  filter: ["24h", "240hz", "500hz", "night", "ps5", "cs2"],
  sort: ["near", "price"],
  view: ["map", "list"],
  geo: ["granted", "denied", "error"],
  lang: ["uz", "ru"],
};
const PATH_RE = /^\/(uz|ru)(\/club\/[a-z0-9-]{1,60})?$/;

export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  if (!ua || BOT_RE.test(ua)) return new Response(null, { status: 204 });

  let body: { path?: unknown; ref?: unknown; event?: unknown; label?: unknown };
  try {
    body = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }

  const day = new Date().toISOString().slice(0, 10);
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
  // IP saqlanmaydi: faqat kunlik tuz bilan hash (HyperLogLog'ga)
  const visitor = createHash("sha256").update(`${ip}|${ua}|${day}|pcgo`).digest("hex").slice(0, 16);

  // Hodisa (bosish/qidiruv): faqat oq ro'yxatdagi nom va qiymatlar
  if (body.event !== undefined) {
    const name = typeof body.event === "string" ? body.event : "";
    const label = typeof body.label === "string" ? body.label.trim().toLowerCase() : "";
    if (!EVENTS.has(name)) return new Response(null, { status: 400 });
    let value = "";
    if (CLUB_EVENTS.has(name)) value = /^[a-z0-9-]{1,60}$/.test(label) ? label : "";
    else if (name === "search") value = label.replace(/[^\p{L}\p{N} .'-]/gu, "").slice(0, 40);
    else if (name in ENUMS) value = ENUMS[name].includes(label) ? label : "";
    const fields = [`e:${name}`];
    if (value) fields.push(`e:${name}:${value}`);
    try {
      await recordHit(day, fields, visitor);
    } catch {}
    return new Response(null, { status: 204 });
  }

  const rawPath = typeof body.path === "string" ? body.path.replace(/\/$/, "") : "";
  const page = PATH_RE.test(rawPath) ? rawPath : "other";
  const lang = rawPath.startsWith("/ru") ? "ru" : "uz";
  const ref =
    typeof body.ref === "string" && /^[a-z0-9.-]{1,50}$/i.test(body.ref) ? body.ref.toLowerCase() : "direct";
  const country = (request.headers.get("x-vercel-ip-country") ?? "").toUpperCase();
  const device = /mobile|android|iphone|ipad/i.test(ua) ? "mobile" : "desktop";

  // Toshkent vaqti (UTC+5): soat va hafta kuni
  const local = new Date(Date.now() + 5 * 36e5);
  const os = /iphone|ipad|ios/i.test(ua) ? "iOS" : /android/i.test(ua) ? "Android" : /windows/i.test(ua) ? "Windows" : /mac/i.test(ua) ? "macOS" : "other";
  let city = "";
  try { city = decodeURIComponent(request.headers.get("x-vercel-ip-city") ?? ""); } catch {}
  city = city.replace(/[^\p{L} .'-]/gu, "").slice(0, 40);

  const fields = [`h:${String(local.getUTCHours()).padStart(2, "0")}`, `w:${local.getUTCDay()}`, `o:${os}`, "views", `p:${page}`, `l:${lang}`, `d:${device}`, `r:${ref}`];
  if (/^[A-Z]{2}$/.test(country)) fields.push(`c:${country}`);
  if (city) fields.push(`t:${city}`);

  try {
    await recordHit(day, fields, visitor);
  } catch {
    // statistika sayt ishiga xalaqit bermasin
  }
  return new Response(null, { status: 204 });
}

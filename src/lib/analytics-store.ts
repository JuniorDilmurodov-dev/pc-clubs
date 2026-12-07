import { promises as fs } from "node:fs";
import path from "node:path";

// Anonim hisoblagichlar: kuniga bitta "hash" (maydon → son) + noyob tashrif buyuruvchilar.
// Prod: Upstash Redis (KV_REST_API_URL/TOKEN yoki UPSTASH_REDIS_REST_URL/TOKEN). Dev: .data/analytics.json. Env yo'q prod'da — yozilmaydi.

export interface DayStats {
  day: string; // YYYY-MM-DD
  fields: Record<string, number>; // "views", "p:/uz", "c:UZ", "d:mobile", "r:t.me", "l:uz"
  uv: number;
}

// Vercel Marketplace KV_REST_API_* nomi bilan qo'shadi; qo'lda ulansa UPSTASH_REDIS_REST_*
const REDIS_URL = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const TTL = 60 * 60 * 24 * 100;
const FILE = path.join(process.cwd(), ".data", "analytics.json");

export const storageMode = (): "redis" | "file" | "none" =>
  REDIS_URL && REDIS_TOKEN ? "redis" : process.env.NODE_ENV !== "production" ? "file" : "none";

async function redis(commands: (string | number)[][]): Promise<{ result: unknown }[]> {
  const res = await fetch(`${REDIS_URL}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  return res.json();
}

type FileDB = Record<string, { fields: Record<string, number>; uv: string[] }>;

async function readFile(): Promise<FileDB> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return {};
  }
}

export async function recordHit(day: string, fields: string[], visitor: string): Promise<void> {
  const mode = storageMode();
  if (mode === "redis") {
    const h = `pcgo:h:${day}`;
    const u = `pcgo:uv:${day}`;
    await redis([
      ...fields.map((f) => ["HINCRBY", h, f, 1]),
      ["PFADD", u, visitor],
      ["EXPIRE", h, TTL],
      ["EXPIRE", u, TTL],
    ]);
  } else if (mode === "file") {
    const db = await readFile();
    const d = (db[day] ??= { fields: {}, uv: [] });
    for (const f of fields) d.fields[f] = (d.fields[f] ?? 0) + 1;
    if (!d.uv.includes(visitor)) d.uv.push(visitor);
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(db));
  }
}

export async function readDays(days: string[]): Promise<DayStats[]> {
  const mode = storageMode();
  if (mode === "redis") {
    const out = await redis(days.flatMap((d) => [["HGETALL", `pcgo:h:${d}`], ["PFCOUNT", `pcgo:uv:${d}`]]));
    return days.map((day, i) => {
      const flat = (out[i * 2].result as string[] | null) ?? [];
      const fields: Record<string, number> = {};
      for (let j = 0; j < flat.length; j += 2) fields[flat[j]] = Number(flat[j + 1]);
      return { day, fields, uv: Number(out[i * 2 + 1].result ?? 0) };
    });
  }
  if (mode === "file") {
    const db = await readFile();
    return days.map((day) => ({ day, fields: db[day]?.fields ?? {}, uv: db[day]?.uv.length ?? 0 }));
  }
  return days.map((day) => ({ day, fields: {}, uv: 0 }));
}

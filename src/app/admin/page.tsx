import { Suspense } from "react";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isValidSession } from "@/lib/admin-auth";
import { getBranches } from "@/lib/data";
import { branchTitle } from "@/lib/branches";
import { readDays, storageMode, type DayStats } from "@/lib/analytics-store";
import LoginForm from "./LoginForm";
import { logout } from "./actions";

export default function AdminPage() {
  return (
    <Suspense fallback={null}>
      <Gate />
    </Suspense>
  );
}

async function Gate() {
  const store = await cookies();
  if (!isValidSession(store.get(ADMIN_COOKIE)?.value)) return <LoginForm />;
  return <Dashboard />;
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="text-2xl font-semibold tabular-nums">{value}</div>
      <div className="mt-1 text-sm text-white/70">{label}</div>
    </div>
  );
}

async function Dashboard() {
  const all = await getBranches();
  const total = all.length;
  const count = (fn: (b: (typeof all)[number]) => boolean) => all.filter(fn).length;

  const noCoords = all.filter((b) => b.lat === null || b.lng === null);
  const noImage = all.filter((b) => !b.image);
  const noPhone = all.filter((b) => !b.phone && !b.brand.phone);
  const unverified = count((b) => !b.verified);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">PCGO admin</h1>
        <form action={logout}>
          <button className="min-h-11 rounded-lg border border-white/20 px-3 text-sm">Chiqish</button>
        </form>
      </div>

      <Analytics names={Object.fromEntries(all.map((b) => [b.id, branchTitle(b)]))} />

      <h2 className="mt-8 mb-3 text-sm font-medium uppercase tracking-wide text-white/60">
        Ma&apos;lumotlar holati
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Stat label="Filiallar" value={total} />
        <Stat label="Tasdiqlanmagan" value={unverified} />
        <Stat label="Koordinatasiz" value={noCoords.length} />
        <Stat label="Rasmsiz" value={noImage.length} />
        <Stat label="Telefonsiz" value={noPhone.length} />
      </div>

      {noCoords.length > 0 && (
        <p className="mt-4 text-sm text-white/70">
          Koordinatasiz: {noCoords.map((b) => branchTitle(b)).join(", ")}
        </p>
      )}
    </main>
  );
}

const DAYS = 14;

const lastDays = () =>
  Array.from({ length: DAYS }, (_, i) =>
    new Date(Date.now() - (DAYS - 1 - i) * 864e5).toISOString().slice(0, 10),
  );

function sumFields(stats: DayStats[], prefix: string, limit = 8): [string, number][] {
  const m = new Map<string, number>();
  for (const d of stats)
    for (const [k, v] of Object.entries(d.fields))
      if (k.startsWith(prefix)) m.set(k.slice(prefix.length), (m.get(k.slice(prefix.length)) ?? 0) + v);
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit);
}

const WD = ["Yak", "Dush", "Sesh", "Chor", "Pay", "Jum", "Shan"];

function Bars({ title, values, labels }: { title: string; values: number[]; labels: (i: number) => string }) {
  const max = Math.max(1, ...values);
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <h3 className="mb-3 text-sm font-medium text-white/70">{title}</h3>
      <div className="flex h-24 items-end gap-0.5" role="img" aria-label={title}>
        {values.map((v, i) => (
          <div key={i} className="flex-1" title={`${labels(i)}: ${v}`}>
            <div className="w-full rounded-t bg-emerald-500" style={{ height: `${(v / max) * 100}%`, minHeight: v ? 2 : 0 }} />
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-xs text-white/50">
        <span>{labels(0)}</span>
        <span>{labels(values.length - 1)}</span>
      </div>
    </div>
  );
}

function TopList({ title, rows }: { title: string; rows: [string, number][] }) {
  const max = rows[0]?.[1] ?? 1;
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <h3 className="mb-3 text-sm font-medium text-white/70">{title}</h3>
      {rows.length === 0 && <p className="text-sm text-white/50">Hozircha yo&apos;q</p>}
      <ul className="space-y-2">
        {rows.map(([k, v]) => (
          <li key={k} className="text-sm">
            <div className="flex justify-between gap-3">
              <span className="truncate">{k}</span>
              <span className="tabular-nums text-white/70">{v}</span>
            </div>
            <div className="mt-1 h-1 rounded bg-white/10">
              <div className="h-1 rounded bg-emerald-500" style={{ width: `${(v / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

async function Analytics({ names }: { names: Record<string, string> }) {
  const days = lastDays();
  const stats = await readDays(days);
  const views = stats.map((d) => d.fields.views ?? 0);
  const total = views.reduce((a, b) => a + b, 0);
  const today = stats[stats.length - 1];
  const week = stats.slice(-7);
  const max = Math.max(1, ...views);
  const mode = storageMode();
  const ev = (n: string) => stats.reduce((a, d) => a + (d.fields[`e:${n}`] ?? 0), 0);
  const byClub = new Map<string, number>();
  for (const n of ["call", "telegram", "directions", "google"])
    for (const [id, v] of sumFields(stats, `e:${n}:`, 1000)) byClub.set(id, (byClub.get(id) ?? 0) + v);
  const clubRows = [...byClub.entries()]
    .map(([id, v]): [string, number] => [names[id] ?? id, v])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const clubRows2 = sumFields(stats, "e:feedback:", 1000).map(([id, v]): [string, number] => [names[id] ?? id, v]).slice(0, 8);
  const slot = (prefix: string, n: number) =>
    Array.from({ length: n }, (_, i) =>
      stats.reduce((a, d) => a + (d.fields[`${prefix}${prefix === "h:" ? String(i).padStart(2, "0") : i}`] ?? 0), 0),
    );
  const hours = slot("h:", 24);
  const weekdays = slot("w:", 7);

  return (
    <section>
      <h2 className="mt-8 mb-3 text-sm font-medium uppercase tracking-wide text-white/60">
        Tashrif buyuruvchilar ({DAYS} kun)
      </h2>
      {mode === "none" && (
        <p className="mb-3 rounded-lg border border-amber-400/40 p-3 text-sm text-amber-300">
          Statistika saqlanmayapti: Vercel&apos;da UPSTASH_REDIS_REST_URL va UPSTASH_REDIS_REST_TOKEN
          qo&apos;shing (Storage → Upstash Redis).
        </p>
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Bugun: ko'rishlar" value={today.fields.views ?? 0} />
        <Stat label="Bugun: noyob" value={today.uv} />
        <Stat label="7 kun: ko'rishlar" value={week.reduce((a, d) => a + (d.fields.views ?? 0), 0)} />
        <Stat label={`${DAYS} kun: ko'rishlar`} value={total} />
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="flex h-28 items-end gap-1" role="img" aria-label="Kunlik ko'rishlar">
          {stats.map((d, i) => (
            <div key={d.day} className="flex flex-1 flex-col items-center justify-end" title={`${d.day}: ${views[i]}`}>
              <div className="w-full rounded-t bg-emerald-500" style={{ height: `${(views[i] / max) * 100}%`, minHeight: views[i] ? 2 : 0 }} />
            </div>
          ))}
        </div>
        <div className="mt-1 flex justify-between text-xs text-white/50">
          <span>{days[0].slice(5)}</span>
          <span>{days[DAYS - 1].slice(5)}</span>
        </div>
      </div>

      <h2 className="mt-8 mb-3 text-sm font-medium uppercase tracking-wide text-white/60">Bosishlar</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Qo'ng'iroq" value={ev("call")} />
        <Stat label="Telegram" value={ev("telegram")} />
        <Stat label="Yo'nalish" value={ev("directions") + ev("google")} />
        <Stat label="Club egasi" value={ev("owner")} />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <TopList title="Eng ko'p aloqa (qo'ng'iroq + Telegram + yo'nalish)" rows={clubRows} />
        <TopList title="Qidiruv so'zlari" rows={sumFields(stats, "e:search:")} />
        <TopList title="Filtrlar" rows={sumFields(stats, "e:filter:")} />
        <TopList title="Saralash" rows={sumFields(stats, "e:sort:")} />
        <TopList title="Xarita / Ro'yxat" rows={sumFields(stats, "e:view:")} />
        <TopList title="Geolokatsiya" rows={sumFields(stats, "e:geo:")} />
        <TopList title="Til almashtirish" rows={sumFields(stats, "e:lang:")} />
        <TopList title="Ma'lumot noto'g'ri deb belgilangan" rows={clubRows2} />
      </div>

      <h2 className="mt-8 mb-3 text-sm font-medium uppercase tracking-wide text-white/60">Qachon va kim</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <Bars title="Soat bo'yicha (Toshkent)" values={hours} labels={(i) => String(i)} />
        <Bars title="Hafta kuni" values={weekdays} labels={(i) => WD[i]} />
        <TopList title="Shaharlar" rows={sumFields(stats, "t:")} />
        <TopList title="OS" rows={sumFields(stats, "o:")} />
      </div>

      <h2 className="mt-8 mb-3 text-sm font-medium uppercase tracking-wide text-white/60">Sahifalar va manbalar</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <TopList title="Sahifalar" rows={sumFields(stats, "p:")} />
        <TopList title="Manbalar" rows={sumFields(stats, "r:")} />
        <TopList title="Davlatlar" rows={sumFields(stats, "c:")} />
        <TopList title="Qurilma" rows={sumFields(stats, "d:")} />
        <TopList title="Til" rows={sumFields(stats, "l:")} />
      </div>
    </section>
  );
}

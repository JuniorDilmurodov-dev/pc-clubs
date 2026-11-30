# PC Club Finder

Toshkentdagi gamerlar uchun PC club'larni bir joyda topish web-app'i: kompyuter specs, narxlar, joylashuv va yo'nalish.

🔗 Sayt: https://pc.juniordilmurodov.uz

## Imkoniyatlar

- Xarita va ro'yxat ko'rinishi (mobil-first, ro'yxatdan o'tish yo'q)
- Filtrlar: 24/7, 240Hz+, 500Hz+, Tungi paket, PS5, CS2 top
- Saralash: eng yaqin (geolokatsiya) yoki eng arzon
- Club sahifasi: zonalar, specs, narxlar jadvali, aloqa, Yandex/Google yo'nalish
- Taxminiy yetib borish vaqti (piyoda / mashinada)
- Ikki til: o'zbek (`/uz`) va rus (`/ru`)
- PWA: telefonga o'rnatish mumkin

## Texnologiyalar

- [Next.js 16](https://nextjs.org) (App Router, TypeScript)
- Tailwind CSS 4
- Leaflet / react-leaflet (xarita)
- Vitest (testlar)
- Vercel (deploy)

## Ishga tushirish

```bash
npm install
cp .env.example .env.local
npm run dev
```

[http://localhost:3000](http://localhost:3000) ni oching.

## Buyruqlar

| Buyruq | Vazifasi |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm start` | Build'ni ishga tushirish |
| `npm test` | Testlar (vitest) |
| `npm run lint` | ESLint |
| `npm run icons` | PWA ikonkalari va favicon'ni `public/brand/logo-source.png` dan qayta yaratish |

## Muhit o'zgaruvchilari

| O'zgaruvchi | Default | Tavsif |
| --- | --- | --- |
| `NEXT_PUBLIC_ALLOW_INDEX` | `false` | `true` bo'lsa qidiruv tizimlari saytni indekslaydi |

## Loyiha tuzilishi

```
src/
  app/[lang]/          sahifalar (bosh sahifa, club/[id])
  components/          UI komponentlar (home/, club/)
  data/clubs.ts        club'lar ma'lumoti (seed)
  types/club.ts        tiplar: Brand → Branch → Zone → Price
  lib/data.ts          data-access qatlami (ma'lumot faqat shu orqali olinadi)
  lib/                 filtrlar, saralash, formatlash yordamchilari
  i18n/dictionaries/   uz.json, ru.json — barcha matnlar
  proxy.ts             til bo'yicha yo'naltirish
public/clubs/          club rasmlari
```

## Ma'lumot

Hozircha club'lar `src/data/clubs.ts` faylida saqlanadi; keyinroq Supabase'ga ko'chiriladi (faqat `src/lib/data.ts` o'zgaradi). Faqat haqiqiy ma'lumot kiritiladi, noma'lum maydonlar bo'sh qoladi.

Club ma'lumoti noto'g'rimi yoki o'z club'ingizni qo'shmoqchimisiz? Telegram: [@junior_dilmurodov](https://t.me/junior_dilmurodov)

import type { Branch, Brand, Localized, Price, Zone, ZoneType } from "@/types/club";

// Seed ma'lumot. Keyinroq Supabase'ga ko'chiriladi.
// Soxta/taxminiy ma'lumot kiritilmaydi — noma'lum maydonlar bo'sh qoldiriladi.

export const brands: Brand[] = [
  {
    id: "bezone",
    name: "Bezone Gaming",
    telegram: "@BezoneGaming_Esports",
    instagram: "https://www.instagram.com/bezone.gaming",
    phone: "+998955150500",
  },
  { id: "mvp", name: "MVP Gaming Club", phone: "+998555147773", telegram: "", instagram: "https://www.instagram.com/mvp_uz/" },
  { id: "meta", name: "Meta Gaming", phone: "+998330333363", telegram: "https://t.me/metagaming_uz", instagram: "https://www.instagram.com/meta_gaming.uz/" },
  { id: "fox", name: "Fox Gaming", phone: "+998900371905", telegram: "https://t.me/FoxGamingClub", instagram: "https://www.instagram.com/foxgaminguz/" },
  { id: "yota", name: "Yota Premium Game Club", phone: "+998884598888", telegram: "https://t.me/+998884598888", instagram: "https://www.instagram.com/yota_gameclub/" },
  { id: "octazone", name: "OctaZone", phone: "+998555202202", telegram: "https://t.me/octazonetashkent", instagram: "https://www.instagram.com/octazone.tashkent/" },
  { id: "cyberfront", name: "Cyber Front Gaming", phone: "+998200179449", telegram: "", instagram: "" },
  { id: "xcore", name: "XCORE", phone: "+998888870070", telegram: "https://t.me/Xcore_cyberarena2", instagram: "" },
  // 2026-12-01: aloqa ma'lumotlari brend darajasida noma'lum — filial darajasida (bor bo'lsa) kiritilgan.
  { id: "blvck", name: "Blvck Gaming", phone: "", telegram: "", instagram: "" },
  { id: "invis", name: "INVIS", phone: "", telegram: "", instagram: "" },
  { id: "zeno", name: "Zeno Gaming", phone: "", telegram: "", instagram: "" },
  { id: "blizz", name: "Blizz Gaming", phone: "", telegram: "", instagram: "" },
  { id: "dunks", name: "Dunks Gaming", phone: "", telegram: "", instagram: "" },
  { id: "texnoplov", name: "Texnoplov Gaming", phone: "", telegram: "", instagram: "" },
  { id: "orden", name: "Orden", phone: "", telegram: "", instagram: "" },
  { id: "quick", name: "Quick Cyber Arena", phone: "", telegram: "", instagram: "" },
  { id: "ducky", name: "Ducky Gaming Club", phone: "", telegram: "", instagram: "" },
  { id: "gamer", name: "Gamer Cybersport", phone: "", telegram: "", instagram: "" },
  { id: "tokyo", name: "Tokyo.PC", phone: "", telegram: "", instagram: "" },
  { id: "bushido", name: "Bushido Gaming", phone: "", telegram: "", instagram: "" },
  { id: "dopa", name: "DOPA Gaming", phone: "", telegram: "", instagram: "" },
  { id: "sodda", name: "Sodda Gaming", phone: "", telegram: "", instagram: "" },
];

const c1Branches: Branch[] = [
  {
    id: "bezone-c1",
    brandId: "bezone",
    name: "C1",
    district: { uz: "Mirzo Ulug'bek", ru: "Мирзо-Улугбекский" },
    address: { uz: "Shahrisabz ko'chasi, 1", ru: "ул. Шахрисабз, 1" },
    lat: 41.313308,
    lng: 69.287073,
    yandexUrl: "https://yandex.uz/maps/-/CXSeRRNi",
    googleUrl: "https://maps.app.goo.gl/1Rgoz7KZHAC4K65e8",
    is24_7: true,
    payments: ["cash", "card", "click", "payme"],
    hasBar: true,
    verified: false,
    image: "/clubs/bezone.jpg",
    updatedAt: "2026-11-16",
  },
];

const B = "bezone-c1";

const c1Zones: Zone[] = [
  {
    id: "bezone-c1-mid", branchId: B, name: "Mid", type: "pc",
    pcCount: 60, pcCountApprox: true,
    cpu: "Intel Core i5-12400F", gpu: "RTX 3060",
    monitors: "Alienware / Zowie BenQ 240Hz / 144Hz", maxHz: 240,
    keyboard: "DarkProject KD87A", mouse: "Razer Cobra",
    headset: ["HyperX Cloud Alpha 3"],
  },
  {
    id: "bezone-c1-top", branchId: B, name: "Top", type: "pc",
    pcCount: 20, pcCountApprox: true,
    cpu: "Intel Core i7-12700", gpu: "RTX 4060 Ti",
    monitors: "Alienware / Zowie BenQ 360Hz", maxHz: 360,
    keyboard: "DarkProject KD83A", mouse: "Logitech G Pro X Superlight",
    headset: ["HyperX Cloud Alpha 3"],
  },
  {
    id: "bezone-c1-pro", branchId: B, name: "Pro", type: "pc",
    pcCount: 20, pcCountApprox: true,
    cpu: "Intel Core i7-13700K", gpu: "RTX 4070 Ti SUPER",
    monitors: "Alienware / Zowie BenQ 500Hz / 540Hz", maxHz: 540,
    keyboard: "DarkProject KD83A", mouse: "Logitech G Pro X Superlight 2",
    headset: ["Logitech Pro X2 Lightspeed", "HyperX Cloud Alpha Wireless"],
  },
  {
    id: "bezone-c1-twix", branchId: B, name: "Twix", type: "pc",
    pcCount: 10, pcCountApprox: true,
    cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 4070 SUPER",
    monitors: "Zowie BenQ 360Hz", maxHz: 360,
    keyboard: "Logitech G Pro Keyboard (wireless)", mouse: "Logitech G Pro X Superlight",
    headset: ["Logitech G Pro X (wireless)"],
  },
  {
    id: "bezone-c1-cinema", branchId: B, name: "Cinema", type: "cinema",
    pcCount: null, pcCountApprox: false,
    cpu: "", gpu: "", monitors: "", maxHz: null, keyboard: "", mouse: "", headset: [],
  },
  {
    id: "bezone-c1-ps5", branchId: B, name: "PS5", type: "ps",
    pcCount: null, pcCountApprox: false,
    cpu: "", gpu: "", monitors: "", maxHz: null, keyboard: "", mouse: "", headset: [],
  },
];

const c1Prices: Price[] = [
  { zoneId: "bezone-c1-mid", label: "1h", hours: 1, price: 20000 },
  { zoneId: "bezone-c1-mid", label: "1h-day", hours: 1, price: 15000, timeWindow: "09:00–16:00" },
  { zoneId: "bezone-c1-mid", label: "3h", hours: 3, price: 45000 },
  { zoneId: "bezone-c1-mid", label: "5h", hours: 5, price: 75000 },
  { zoneId: "bezone-c1-mid", label: "night", hours: 8, price: 120000, timeWindow: "00:00–08:00" },

  { zoneId: "bezone-c1-top", label: "1h", hours: 1, price: 30000 },
  { zoneId: "bezone-c1-top", label: "3h", hours: 3, price: 70000 },
  { zoneId: "bezone-c1-top", label: "7h", hours: 7, price: 140000 },
  { zoneId: "bezone-c1-top", label: "night", hours: 8, price: 140000, timeWindow: "00:00–08:00" },

  { zoneId: "bezone-c1-pro", label: "1h", hours: 1, price: 35000 },
  { zoneId: "bezone-c1-pro", label: "3h", hours: 3, price: 85000 },
  { zoneId: "bezone-c1-pro", label: "5h", hours: 5, price: 135000 },

  { zoneId: "bezone-c1-twix", label: "1h", hours: 1, price: 40000 },
  { zoneId: "bezone-c1-twix", label: "3h", hours: 3, price: 100000 },
  { zoneId: "bezone-c1-twix", label: "5h", hours: 5, price: 150000 },

  { zoneId: "bezone-c1-cinema", label: "1h", hours: 1, price: 150000 },
  { zoneId: "bezone-c1-ps5", label: "1h", hours: 1, price: 75000 },
];

// ---------------------------------------------------------------------------
// Yangi filiallar (2026-11-24/26). Faqat manbada bor qiymatlar; noma'lum maydonlar bo'sh.
// Zona id: `<branchId>-<zona-slug>`. Narx: [label, hours, price, timeWindow?]; hours 0 — soatlari noma'lum tungi paket.

const D = {
  chilonzor: { uz: "Chilonzor", ru: "Чиланзарский" },
  mirobod: { uz: "Mirobod", ru: "Мирабадский" },
  shayxontohur: { uz: "Shayxontohur", ru: "Шайхантахурский" },
  uchtepa: { uz: "Uchtepa", ru: "Учтепинский" },
  yashnobod: { uz: "Yashnobod", ru: "Яшнабадский" },
  yunusobod: { uz: "Yunusobod", ru: "Юнусабадский" },
} satisfies Record<string, Localized>;
const NO_DISTRICT: Localized = { uz: "", ru: "" };

type P = [label: string, hours: number, price: number, timeWindow?: string];

interface ZoneDef {
  name: string;
  type?: ZoneType;
  /** Aniq PC soni (pcCountApprox: false) */
  pcCount?: number;
  cpu?: string;
  gpu?: string;
  monitors?: string;
  maxHz?: number;
  keyboard?: string;
  mouse?: string;
  headset?: string;
  prices?: P[];
}

type BranchDef = Omit<Branch, "googleUrl" | "payments" | "hasBar" | "verified" | "is24_7"> &
  Partial<Pick<Branch, "payments" | "hasBar" | "is24_7">> & { zones: ZoneDef[] };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const ps = (name: string, prices: P[] = []): ZoneDef => ({ name, type: "ps", prices });

const defs: BranchDef[] = [
  // ---- Bezone: yangi filiallar ----
  {
    id: "bezone-universam", brandId: "bezone", image: "/clubs/bezone.jpg", name: "Universam", district: D.yunusobod,
    address: { uz: "Amir Temur shoh ko'chasi, 4/2A", ru: "пр-т Амира Темура, 4/2A" },
    lat: 41.366031, lng: 69.285414, yandexUrl: "https://yandex.uz/maps/org/bezone_gaming/54153955954/",
    phone: "+998770970500", telegram: "@bezoneuniversam", instagram: "https://www.instagram.com/bezone.universam/",
    updatedAt: "2026-11-24",
    zones: [
      { name: "Mid", gpu: "RTX 5060", monitors: "Asus 280Hz", maxHz: 280, keyboard: "Dark Project", mouse: "SteelSeries", headset: "HyperX",
        prices: [["1h", 1, 18000], ["3h", 3, 40000], ["5h", 5, 60000], ["night", 0, 100000]] },
      { name: "VIP", gpu: "RTX 5060", monitors: "Asus 280Hz", maxHz: 280, keyboard: "Dark Project", mouse: "SteelSeries", headset: "HyperX",
        prices: [["1h", 1, 25000], ["3h", 3, 60000], ["5h", 5, 100000], ["night", 0, 100000]] },
      { name: "Space", gpu: "RTX 5060 Ti", monitors: "Alienware 360Hz", maxHz: 360, keyboard: "Dark Project", mouse: "Logitech Superlight 2", headset: "Logitech G Pro",
        prices: [["1h", 1, 25000], ["3h", 3, 60000], ["5h", 5, 100000], ["night", 0, 100000]] },
      { name: "Palace", gpu: "RTX 5060 Ti", monitors: "Alienware 500Hz", maxHz: 500, keyboard: "Gravastar", mouse: "Logitech Superlight 2", headset: "Logitech G Pro",
        prices: [["1h", 1, 30000], ["3h", 3, 75000], ["5h", 5, 125000], ["night", 0, 100000]] },
      { name: "Top", gpu: "RTX 5060 Ti", monitors: "BenQ Zowie 400Hz", maxHz: 400, keyboard: "Logitech G Pro", mouse: "Logitech Superlight 2", headset: "Logitech G Pro 2",
        prices: [["1h", 1, 30000], ["3h", 3, 75000], ["5h", 5, 125000], ["night", 0, 150000]] },
      { name: "Pro",
        prices: [["1h", 1, 35000], ["3h", 3, 90000], ["5h", 5, 150000], ["night", 0, 150000]] },
      { name: "Squad", gpu: "RTX 5060 Ti", monitors: "BenQ Zowie 500Hz", maxHz: 500, keyboard: "Logitech G Pro", mouse: "Logitech Superlight 2", headset: "Logitech G Pro 2",
        prices: [["1h", 1, 35000], ["3h", 3, 90000], ["5h", 5, 150000], ["night", 0, 100000]] },
      ps("PS5", [["1h", 1, 80000]]),
    ],
  },
  {
    // Manba ~3 yil eski.
    id: "bezone-alpomish", brandId: "bezone", image: "/clubs/bezone.jpg", name: "Alpomish", district: NO_DISTRICT,
    address: { uz: "Beruniy ko'chasi, 41", ru: "ул. Беруни, 41" },
    lat: 41.344913, lng: 69.205195, yandexUrl: "https://yandex.uz/maps/org/bezone_gaming/84412710599/",
    phone: "+998770950500", instagram: "https://www.instagram.com/bezone.alpomish/",
    updatedAt: "2026-11-24",
    zones: [
      { name: "VIP", gpu: "RTX 4060", monitors: "Alienware 27\" 240Hz", maxHz: 240, keyboard: "Dark Project", mouse: "SteelSeries Prime", headset: "HyperX Cloud Alpha 3",
        prices: [["1h", 1, 20000], ["3h", 3, 50000], ["5h", 5, 80000], ["night", 0, 100000]] },
      { name: "Top", gpu: "RTX 4070", monitors: "Alienware 27\" 360Hz", maxHz: 360, keyboard: "Dark Project", mouse: "Logitech Superlight", headset: "HyperX Cloud Alpha 3",
        prices: [["1h", 1, 24000]] },
      { name: "Pro", gpu: "RTX 4070", monitors: "Alienware 25\" 360Hz", maxHz: 360, keyboard: "Dark Project", mouse: "Logitech Superlight", headset: "Logitech G Pro",
        prices: [["1h", 1, 24000]] },
      ps("PS5"),
    ],
  },
  {
    // Manba ~2.7 yil eski.
    id: "bezone-xamza", brandId: "bezone", image: "/clubs/bezone.jpg", name: "Xamza", district: D.chilonzor,
    address: { uz: "Bunyodkor shoh ko'chasi, 1A", ru: "пр-т Бунёдкор, 1A" },
    lat: 41.291235, lng: 69.223844, yandexUrl: "https://yandex.uz/maps/org/bezone_gaming/130915122015/",
    phone: "+998951750500", instagram: "https://www.instagram.com/bezone_xamza/",
    updatedAt: "2026-11-24",
    zones: [
      { name: "Mid", gpu: "RTX 4060", monitors: "Asus TUF 280Hz", maxHz: 280, keyboard: "Dark Project", mouse: "SteelSeries", headset: "HyperX Cloud",
        prices: [["1h", 1, 15000], ["3h", 3, 35000], ["5h", 5, 60000], ["night", 9, 100000, "00:00–09:00"]] },
      { name: "Pro", gpu: "RTX 4070", monitors: "Alienware 360Hz", maxHz: 360, keyboard: "Varmilo", mouse: "Logitech G Pro Superlight", headset: "Logitech G Pro",
        prices: [["1h", 1, 25000], ["3h", 3, 60000], ["5h", 5, 100000], ["night", 9, 100000, "00:00–09:00"]] },
      { name: "Top", gpu: "RTX 4070", monitors: "Alienware 360Hz", maxHz: 360, keyboard: "Dark Project", mouse: "Logitech G Pro Superlight", headset: "HyperX Cloud",
        prices: [["1h", 1, 25000], ["3h", 3, 60000], ["5h", 5, 100000], ["night", 9, 100000, "00:00–09:00"]] },
      { name: "Open Space",
        prices: [["1h", 1, 25000], ["night", 9, 100000, "00:00–09:00"]] },
    ],
  },

  // ---- MVP Gaming Club (narxlar Yandex'dan, faqat 1 soat) ----
  {
    id: "mvp-minor", brandId: "mvp", image: "/clubs/mvp.jpg", name: "Minor", district: D.yunusobod,
    address: { uz: "Minor massivi, 116", ru: "массив Минор, 116" },
    lat: 41.330892, lng: 69.282567, yandexUrl: "https://yandex.uz/maps/org/m_v_p_minor/242378564348/",
    phone: "+998957777773", telegram: "https://t.me/mvp_uz",
    updatedAt: "2026-11-24",
    zones: [
      { name: "Space", cpu: "Intel Core i5-10400F", gpu: "RTX 3060 12GB", monitors: "BenQ XL2711 144Hz", maxHz: 144,
        keyboard: "HyperX Alloy Origins TKL", mouse: "XTRFY M4", headset: "HyperX Cloud II", prices: [["1h", 1, 18000]] },
      { name: "Silent", cpu: "Intel Core i5-11400F", gpu: "RTX 3060 12GB", monitors: "BenQ XL2740 240Hz", maxHz: 240,
        keyboard: "Glorious GMMK TKL", mouse: "XTRFY M4", headset: "HyperX Cloud Alpha S", prices: [["1h", 1, 20000]] },
      { name: "Arcana", cpu: "Intel Core i7-11700", gpu: "RTX 3060", monitors: "Dell Alienware 27\" 240Hz", maxHz: 240,
        keyboard: "Glorious GMMK Full", mouse: "XTRFY M4 Wireless", headset: "SteelSeries Arctis 5", prices: [["1h", 1, 25000]] },
      { name: "Red Rock", cpu: "Intel Core i7-11700", gpu: "RTX 3060 Ti", monitors: "Dell G2723H 280Hz", maxHz: 280,
        keyboard: "Logitech G Pro X", mouse: "XTRFY M4 Wireless", headset: "Logitech G Pro X", prices: [["1h", 1, 25000]] },
      { name: "Warzone", cpu: "Intel Core i5-14600KF", gpu: "RTX 3060 12GB", monitors: "Lenovo Legion 25\" 320Hz", maxHz: 320,
        keyboard: "DarkProject KD87A", mouse: "Logitech G Pro Superlight 2 SE", headset: "HyperX Cloud III", prices: [["1h", 1, 30000]] },
    ],
  },
  {
    id: "mvp-badamzar", brandId: "mvp", image: "/clubs/mvp.jpg", name: "Badamzar", district: NO_DISTRICT,
    address: { uz: "Mirzo Ulug'bek ko'chasi, 32", ru: "ул. Мирзо Улугбека, 32" },
    lat: 41.327139, lng: 69.308445, yandexUrl: "https://yandex.uz/maps/org/m_v_p_badamzar/128825208371/",
    phone: "+998950787773", telegram: "https://t.me/mvp_uz2",
    updatedAt: "2026-11-24",
    zones: [
      { name: "Space", cpu: "Intel Core i5-12400", gpu: "RTX 4060 8GB", monitors: "Dell G2723H 280Hz", maxHz: 280,
        keyboard: "Dark Project Fuji v2", mouse: "Logitech G Pro Superlight 2 SE", headset: "HyperX Cloud III", prices: [["1h", 1, 25000]] },
      { name: "Midnight", cpu: "Intel Core i5-14600KF", gpu: "RTX 4060 Ti 8GB", monitors: "Dell G2723H 280Hz", maxHz: 280,
        keyboard: "Dark Project ALU87 Midnight", mouse: "Logitech G Pro Superlight 2 SE", headset: "Logitech G Pro X SE", prices: [["1h", 1, 30000]] },
      { name: "Sunrise", cpu: "Intel Core i5-14600KF", gpu: "RTX 4060 Ti 8GB", monitors: "Dell Alienware 360Hz", maxHz: 360,
        keyboard: "Dark Project ALU87 Midnight", mouse: "Logitech G Pro SE", headset: "Logitech G Pro X SE", prices: [["1h", 1, 35000]] },
      { name: "Arcana", cpu: "AMD Ryzen 7 9800X3D", gpu: "RTX 4070", monitors: "Dell Alienware 500Hz", maxHz: 500,
        keyboard: "Dark Project ALU87", mouse: "Logitech G Pro", headset: "Lunacy Louder", prices: [["1h", 1, 45000]] },
    ],
  },
  {
    id: "mvp-kadysheva", brandId: "mvp", image: "/clubs/mvp.jpg", name: "Kadysheva", district: NO_DISTRICT,
    address: { uz: "Aviasozlar 3-tor ko'chasi, 50", ru: "3-й проезд Авиасозлар, 50" },
    lat: 41.284486, lng: 69.34199, yandexUrl: "https://yandex.uz/maps/org/m_v_p_kadysheva/138079584114/",
    phone: "+998997677773", telegram: "https://t.me/mvp_uz3",
    updatedAt: "2026-11-24",
    zones: [
      { name: "Main", cpu: "Intel Core i5-12400F", gpu: "RTX 4060 8GB", monitors: "Gigabyte G27F 144Hz", maxHz: 144,
        keyboard: "Dark Project One KD87A", mouse: "SteelSeries Prime", headset: "HyperX Cloud II", prices: [["1h", 1, 17000]] },
      { name: "Lite", cpu: "Intel Core i5-12400F", gpu: "RTX 4060 8GB", monitors: "ASUS TUF VG259QM 280Hz", maxHz: 280,
        keyboard: "Royal Kludge M75", mouse: "SteelSeries Rival 3", headset: "Logitech G Pro X LoL Edition", prices: [["1h", 1, 25000]] },
      { name: "Arcana", cpu: "Intel Core i5-12400F", gpu: "RTX 4060 8GB", monitors: "Dell AW2523HF 360Hz", maxHz: 360,
        keyboard: "Royal Kludge M75", mouse: "SteelSeries Rival 3", headset: "Logitech G Pro X LoL Edition", prices: [["1h", 1, 25000]] },
    ],
  },

  // ---- Meta Gaming (manba ~3 yil eski, CPU yo'q) ----
  {
    id: "meta-main", brandId: "meta", image: "/clubs/meta.jpg", name: "", district: NO_DISTRICT,
    address: { uz: "Sayilgoh ko'chasi, 7", ru: "ул. Сайилгох, 7" },
    lat: 41.311407, lng: 69.276157, yandexUrl: "https://yandex.uz/maps/org/meta_gaming/61493942677/",
    hasBar: true, updatedAt: "2026-11-24",
    zones: [
      { name: "Main", gpu: "RTX 3060", monitors: "Samsung Odyssey G3",
        keyboard: "HyperX Alloy Origins Core", mouse: "HyperX Pulsefire Surge", headset: "HyperX Cloud 2", prices: [["1h", 1, 17000]] },
      { name: "VIP 1", gpu: "RTX 3060 Ti", monitors: "AOC / BenQ Zowie XL2546 240Hz", maxHz: 240,
        keyboard: "Logitech G Pro", mouse: "Logitech G Pro", headset: "Logitech G Pro X",
        prices: [["1h", 1, 28000], ["3h", 3, 70000], ["5h", 5, 100000], ["night", 9, 110000, "23:00–08:00"]] },
      { name: "VIP 2", gpu: "RTX 3060 Ti", monitors: "AOC / BenQ Zowie XL2546 240Hz", maxHz: 240,
        keyboard: "Logitech G Pro", mouse: "Logitech G Pro", headset: "Logitech G Pro X",
        prices: [["1h", 1, 25000], ["3h", 3, 60000], ["5h", 5, 90000], ["night", 9, 110000, "23:00–08:00"]] },
      { name: "VIP 3", monitors: "ASUS TUF Gaming 280Hz", maxHz: 280,
        keyboard: "Logitech G Pro", mouse: "Logitech G Pro", headset: "Logitech G Pro",
        prices: [["1h", 1, 30000], ["3h", 3, 75000], ["5h", 5, 90000], ["night", 9, 110000, "23:00–08:00"]] },
      { name: "Camp", gpu: "RTX 3070 Ti", monitors: "Alienware AW2523HF 25\" 360Hz", maxHz: 360,
        keyboard: "Logitech G Pro", mouse: "Logitech G Pro Superlight", headset: "Logitech G Pro X Wireless",
        prices: [["1h", 1, 35000], ["3h", 3, 80000], ["5h", 5, 120000], ["night", 9, 110000, "23:00–08:00"]] },
      { name: "Pro", monitors: "Alienware AW2523HF",
        keyboard: "Logitech G Pro", mouse: "Logitech Superlight", headset: "Logitech G Pro Wireless", prices: [["1h", 1, 40000]] },
      ps("PlayStation", [["1h", 1, 50000]]),
      ps("PlayStation VIP", [["1h", 1, 80000]]),
    ],
  },

  // ---- Fox Gaming (kunduzgi chegirma 08:00–16:00; tungi paket 00:00–08:00; PC soni aniq — egasi tasdiqlagan 2026-12-01) ----
  {
    id: "fox-main", brandId: "fox", image: "/clubs/fox.jpg", name: "", district: D.yashnobod,
    address: { uz: "Mavlono Riyozi massivi, 30B", ru: "массив Мавлоно Риёзи, 30Б" },
    lat: 41.314099, lng: 69.325428, yandexUrl: "https://yandex.uz/maps/org/fox_gaming/113657381799/",
    updatedAt: "2026-12-01",
    zones: [
      { name: "Standart", pcCount: 20, cpu: "Intel Core i7-12700", gpu: "RTX 4060 Ti / RTX 3060 12GB", monitors: "Lenovo Legion 24\" / MSI 27\" 320Hz", maxHz: 320,
        keyboard: "Dark Project KD87A", mouse: "Logitech Superlight", headset: "HyperX Cloud 2",
        prices: [["1h", 1, 20000], ["1h-day", 1, 9000, "08:00–16:00"], ["3h", 3, 50000], ["5h", 5, 70000], ["night", 8, 75000, "00:00–08:00"]] },
      { name: "Pro", pcCount: 10, cpu: "AMD Ryzen 7 9800X3D / Intel Core i5-14600KF", gpu: "RTX 5070 12GB", monitors: "Asus TUF Gaming 27\" 280Hz", maxHz: 280,
        keyboard: "Dark Project One KD87A", mouse: "Logitech G Pro X Superlight 2 SE", headset: "HyperX Cloud 2",
        prices: [["1h", 1, 25000], ["1h-day", 1, 12000, "08:00–16:00"], ["3h", 3, 60000], ["5h", 5, 85000], ["night", 8, 90000, "00:00–08:00"]] },
      { name: "2K", pcCount: 10, cpu: "AMD Ryzen 7 9800X3D", gpu: "RTX 5070 12GB", monitors: "MSI MAG 275QF 27\" 2K 320Hz", maxHz: 320,
        keyboard: "Logitech G Pro X", mouse: "Logitech G Pro X Superlight 2 SE", headset: "HyperX Cloud 2",
        prices: [["1h", 1, 28000], ["1h-day", 1, 14000, "08:00–16:00"], ["3h", 3, 75000], ["5h", 5, 95000], ["night", 8, 105000, "00:00–08:00"]] },
      { name: "Bootcamp", pcCount: 10, cpu: "AMD Ryzen 7 9800X3D", gpu: "RTX 5070", monitors: "Dell Alienware 27\" 360Hz", maxHz: 360,
        keyboard: "Akko TAC75HE", mouse: "Logitech Superlight 2 SE", headset: "Logitech G Pro X",
        prices: [["1h", 1, 30000], ["1h-day", 1, 16000, "08:00–16:00"], ["3h", 3, 85000], ["5h", 5, 105000], ["night", 8, 115000, "00:00–08:00"]] },
      { name: "500Hz", pcCount: 6, cpu: "AMD Ryzen 7 9800X3D", gpu: "RTX 5070 12GB", monitors: "Dell Alienware 25\" 500Hz", maxHz: 500,
        keyboard: "Dark Project ALU87A", mouse: "Logitech G Pro X Superlight 2", headset: "Logitech G Pro X",
        prices: [["1h", 1, 35000], ["1h-day", 1, 22000, "08:00–16:00"], ["3h", 3, 95000], ["5h", 5, 140000], ["night", 8, 140000, "00:00–08:00"]] },
    ],
  },

  // ---- Yota Premium Game Club (PC soni aniq; tungi paket 22:00–08:00) ----
  {
    id: "yota-main", brandId: "yota", image: "/clubs/yota.jpg", name: "", district: NO_DISTRICT,
    address: { uz: "Istiqbol ko'chasi, 39 («Infinity» TJM)", ru: "ул. Истикбол, 39 (ЖК «Infinity»)" },
    lat: 41.303164, lng: 69.288926, yandexUrl: "https://yandex.uz/maps/org/yota_jeXvbgfg_VA/72238278600/",
    updatedAt: "2026-11-24",
    zones: [
      { name: "Main", pcCount: 35, cpu: "Intel Core i5-14600KF", gpu: "RTX 4060 8GB", monitors: "ASUS TUF VG279QM 280Hz", maxHz: 280,
        keyboard: "Dark Project KD87A", mouse: "Logitech Superlight", headset: "Logitech G Pro X Wireless",
        prices: [["1h", 1, 25000], ["3h", 3, 60000], ["5h", 5, 100000], ["night", 10, 100000, "22:00–08:00"]] },
      { name: "VIP", pcCount: 10, cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5070 12GB", monitors: "Dell Alienware AW2524HF 360Hz", maxHz: 360,
        keyboard: "Dark Project ALU87", mouse: "Logitech Superlight 2", headset: "Logitech G Pro X Wireless",
        prices: [["1h", 1, 35000], ["3h", 3, 85000], ["5h", 5, 145000], ["night", 10, 150000, "22:00–08:00"]] },
      { name: "Premium", pcCount: 10, cpu: "AMD Ryzen 7 9800X3D", gpu: "RTX 5070 12GB", monitors: "Dell Alienware AW2524HF 500Hz", maxHz: 500,
        keyboard: "Logitech G715 Wireless", mouse: "Logitech Superlight 2", headset: "Logitech G Pro X Wireless 2",
        prices: [["1h", 1, 50000], ["3h", 3, 120000], ["5h", 5, 200000], ["night", 10, 200000, "22:00–08:00"]] },
      { name: "Ultra", pcCount: 5, cpu: "AMD Ryzen 7 9800X3D", gpu: "RTX 5070 12GB", monitors: "Zowie BenQ 25\" 600Hz", maxHz: 600,
        keyboard: "Logitech TKL", mouse: "Logitech G Pro X Superlight 2", headset: "Logitech G Pro X Wireless",
        prices: [["1h", 1, 70000], ["3h", 3, 180000], ["5h", 5, 300000], ["night", 10, 300000, "22:00–08:00"]] },
      ps("PS5"),
    ],
  },

  // ---- OctaZone (specs yo'q; tungi paket soatlari noaniq) ----
  {
    id: "octazone-yunusobod", brandId: "octazone", image: "/clubs/octazone.jpg", name: "Yunusobod", district: D.yunusobod,
    address: { uz: "Amir Temur shoh ko'chasi, 112", ru: "пр-т Амира Темура, 112" },
    lat: 41.351019, lng: 69.288535,
    yandexUrl: "https://yandex.uz/maps/10335/tashkent/house/amir_temur_shoh_ko_chasi_112/YkAYdA9oSkIPQFprfX90cXtnZg==/?ll=69.288535%2C41.351019&z=19.24",
    telegram: "https://t.me/Octazone_Yunsobod",
    hasBar: true, updatedAt: "2026-11-24",
    zones: [
      { name: "Main", prices: [["1h", 1, 15000], ["3h", 3, 35000], ["5h", 5, 50000], ["night", 0, 50000]] },
      { name: "Top", prices: [["1h", 1, 20000], ["3h", 3, 50000], ["5h", 5, 75000]] },
      { name: "Pro 01", prices: [["1h", 1, 25000], ["3h", 3, 60000], ["5h", 5, 85000], ["night", 0, 85000]] },
      { name: "Pro 02", prices: [["1h", 1, 20000], ["3h", 3, 50000], ["5h", 5, 75000]] },
      { name: "Octazone", prices: [["1h", 1, 30000], ["5h", 5, 100000], ["night", 0, 120000]] },
      ps("PS5", [["1h", 1, 75000]]),
      { name: "Cinema", type: "cinema", prices: [["1h", 1, 150000]] },
    ],
  },
  {
    id: "octazone-chilonzor", brandId: "octazone", image: "/clubs/octazone.jpg", name: "Chilonzor", district: D.chilonzor,
    address: { uz: "Sobiq «Parlament» binosi", ru: "бывшее здание «Парламент»" },
    lat: 41.272299, lng: 69.193413,
    yandexUrl: "https://yandex.uz/maps/10335/tashkent/?ll=69.193199%2C41.272149&mode=poi&poi%5Bpoint%5D=69.193413%2C41.272299&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D150919219960&z=19.38",
    telegram: "https://t.me/octazone_chilonzor",
    hasBar: true, updatedAt: "2026-11-24",
    zones: [
      { name: "Main", prices: [["night", 0, 50000]] },
      { name: "Pro", prices: [["1h", 1, 20000], ["3h", 3, 50000], ["5h", 5, 75000], ["night", 0, 75000]] },
      { name: "Solo", prices: [["1h", 1, 30000], ["3h", 3, 75000], ["5h", 5, 100000], ["night", 0, 150000]] },
      { name: "Duo", prices: [["1h", 1, 30000], ["3h", 3, 75000], ["5h", 5, 100000], ["night", 0, 150000]] },
      { name: "Octazone", prices: [["1h", 1, 30000], ["3h", 3, 75000], ["5h", 5, 100000], ["night", 0, 150000]] },
      ps("PS5", [["1h", 1, 40000]]),
    ],
  },

  // ---- Cyber Front Gaming (kunduzgi chegirma 09:00–18:00, CPU yo'q) ----
  {
    id: "cyberfront-main", brandId: "cyberfront", image: "/clubs/cyberfront.jpg", name: "", district: D.uchtepa,
    address: { uz: "Kichik halqa yo'li, 25", ru: "Малая кольцевая дорога, 25" },
    lat: 41.283456, lng: 69.193364, yandexUrl: "https://yandex.uz/maps/org/cyber_front_gaming/76547533857/",
    hasBar: true, updatedAt: "2026-11-26",
    zones: [
      { name: "Front", gpu: "RTX 5060", monitors: "MSI 280Hz", maxHz: 280, keyboard: "Aula F87 Pro", mouse: "Aula AC680", headset: "HyperX Cloud 2",
        prices: [["1h", 1, 15000], ["1h-day", 1, 10000, "09:00–18:00"], ["3h", 3, 35000], ["5h", 5, 55000], ["night", 0, 60000]] },
      { name: "Sector", gpu: "RTX 5060 Ti", monitors: "Alienware 320Hz", maxHz: 320, keyboard: "VGN Valkyrie", mouse: "Logitech G Pro X Superlight", headset: "HyperX Cloud 3",
        prices: [["1h", 1, 20000], ["1h-day", 1, 15000, "09:00–18:00"], ["3h", 3, 55000], ["5h", 5, 75000], ["night", 0, 80000]] },
      ps("Front PS5", [["1h", 1, 30000]]),
      ps("Sector PS5", [["1h", 1, 50000]]),
    ],
  },

  // ---- XCORE ----
  {
    // Narx yo'q (hamma zonada). Periferiya faqat ZOWIE Zone'da.
    id: "xcore-yunusobod", brandId: "xcore", image: "/clubs/xcore.jpg", name: "Yunusobod", district: D.yunusobod,
    address: { uz: "Yunusota ko'chasi, 6B", ru: "ул. Юнусата, 6Б" },
    lat: 41.374754, lng: 69.305266, yandexUrl: "https://yandex.uz/maps/org/xcore/88850173595/",
    payments: ["cash", "card"], updatedAt: "2026-11-26",
    zones: [
      { name: "ZOWIE Zone", cpu: "AMD Ryzen 7 9800X3D", gpu: "PNY RTX 5070", monitors: "600Hz", maxHz: 600,
        keyboard: "Logitech PRO X TKL", mouse: "Logitech Superlight 2", headset: "Logitech G Pro 2 Wireless" },
      { name: "Premium Zone 9800X3D", cpu: "AMD Ryzen 7 9800X3D", gpu: "PNY RTX 5070", monitors: "500Hz", maxHz: 500 },
      { name: "ROG Zone", cpu: "AMD Ryzen 7 7800X3D", gpu: "PNY RTX 5070", monitors: "540Hz", maxHz: 540 },
      { name: "Premium Zone 7800X3D", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5070", monitors: "500Hz", maxHz: 500 },
      { name: "Pro Zone 420Hz", cpu: "AMD Ryzen 5 7500F", gpu: "PNY RTX 5060", monitors: "420Hz", maxHz: 420 },
      { name: "Pro 360 Zone", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5060", monitors: "360Hz", maxHz: 360 },
      { name: "Pro X Zone", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5060", monitors: "300Hz", maxHz: 300 },
      { name: "Pro Zone 300Hz", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5060", monitors: "300Hz", maxHz: 300 },
      { name: "Main Zone", cpu: "AMD Ryzen 5 7500F", gpu: "RTX 5050", monitors: "300Hz", maxHz: 300 },
    ],
  },
  {
    // 24/7 emas, ish vaqti noma'lum. "1h" — kechki 17:00–09:00 narxi (oddiy narx); "1h-day"/"daypack" 09:00–17:00.
    id: "xcore-parkent", brandId: "xcore", image: "/clubs/xcore.jpg", name: "Parkent", district: NO_DISTRICT,
    address: { uz: "Parkent ko'chasi, 201A", ru: "ул. Паркентская, 201А" },
    lat: 41.311944, lng: 69.333438, yandexUrl: "https://yandex.uz/maps/org/x_core_parkentskiy/70899410988/",
    is24_7: false, hours: "",
    phone: "+998888878800", instagram: "https://www.instagram.com/xcore_parkentskiy/",
    updatedAt: "2026-11-26",
    zones: [
      { name: "Comfort", monitors: "420Hz", maxHz: 420,
        prices: [["1h", 1, 25000], ["1h-day", 1, 20000, "09:00–17:00"], ["3h", 3, 55000], ["5h", 5, 70000], ["daypack", 8, 75000, "09:00–17:00"], ["night", 9, 75000, "00:00–09:00"]] },
      { name: "Business", monitors: "Alienware 500Hz", maxHz: 500,
        prices: [["1h", 1, 30000], ["1h-day", 1, 25000, "09:00–17:00"], ["3h", 3, 70000], ["5h", 5, 85000], ["daypack", 8, 90000, "09:00–17:00"], ["night", 9, 90000, "00:00–09:00"]] },
      { name: "Top Asus", monitors: "Asus 540Hz", maxHz: 540,
        prices: [["1h", 1, 33000], ["1h-day", 1, 30000, "09:00–17:00"], ["3h", 3, 75000], ["5h", 5, 90000], ["daypack", 8, 100000, "09:00–17:00"], ["night", 9, 100000, "00:00–09:00"]] },
      { name: "Duo Lounge", monitors: "Asus 540Hz", maxHz: 540,
        prices: [["1h", 1, 35000], ["1h-day", 1, 30000, "09:00–17:00"], ["3h", 3, 85000], ["5h", 5, 110000], ["daypack", 8, 120000, "09:00–17:00"], ["night", 9, 120000, "00:00–09:00"]] },
      { name: "CS Pro", monitors: "BenQ 600Hz", maxHz: 600,
        prices: [["1h", 1, 35000], ["1h-day", 1, 30000, "09:00–17:00"], ["3h", 3, 85000], ["5h", 5, 120000], ["daypack", 8, 150000, "09:00–17:00"], ["night", 9, 150000, "00:00–09:00"]] },
      { name: "Apex 720 LG", monitors: "LG",
        prices: [["1h", 1, 40000], ["1h-day", 1, 35000, "09:00–17:00"], ["3h", 3, 95000], ["5h", 5, 140000], ["daypack", 8, 160000, "09:00–17:00"], ["night", 9, 160000, "00:00–09:00"]] },
      { name: "Apex 720 Asus", monitors: "Asus",
        prices: [["1h", 1, 45000], ["1h-day", 1, 40000, "09:00–17:00"], ["3h", 3, 110000], ["5h", 5, 150000], ["daypack", 8, 180000, "09:00–17:00"], ["night", 9, 180000, "00:00–09:00"]] },
      { name: "Stream Zone",
        prices: [["1h", 1, 50000], ["1h-day", 1, 50000, "09:00–17:00"], ["3h", 3, 130000], ["5h", 5, 180000], ["daypack", 8, 200000, "09:00–17:00"], ["night", 9, 200000, "00:00–09:00"]] },
    ],
  },

  // ===========================================================================
  // 2026-12-01: 14 ta yangi brend (17 filial). Manba: Instagram/Yandex/saytlar (ochiq manbalar), hammasi verified: false.
  // Noma'lum CPU/GPU/Hz/tuman/PC soni bo'sh. RAM uchun maydon yo'q — kiritilmagan.
  // ===========================================================================

  // ---- Blvck Gaming (narx ~18 hafta, periferiya ~39 hafta oldin; "1h-day" — ertalabki chegirma 09:00–16:00) ----
  {
    id: "blvck-main", brandId: "blvck", name: "", district: NO_DISTRICT,
    address: { uz: "Niyozbek yo'li 3-tor ko'chasi, 6A", ru: "3-й проезд Ниёзбек йули, 6А" },
    lat: 41.322983, lng: 69.285504, yandexUrl: "https://yandex.uz/maps/org/blvck_gaming/38699186072/",
    payments: ["cash", "card"], updatedAt: "2026-12-01",
    zones: [
      { name: "Middle", cpu: "Intel Core i5-14400F", gpu: "RTX 5060", monitors: "Asus TUF 280Hz", maxHz: 280,
        keyboard: "Rapoo PRO-87", mouse: "VGN", headset: "MCHOSE 9X",
        prices: [["1h", 1, 15000], ["3h", 3, 35000], ["5h", 5, 55000], ["night", 9, 95000, "00:00–09:00"]] },
      { name: "Pro", cpu: "AMD Ryzen 7 9800X3D", gpu: "RTX 5070 Ti", monitors: "Alienware 500Hz", maxHz: 500,
        keyboard: "Logitech G Pro Lightspeed", mouse: "Logitech Superlight 2 Dex", headset: "Logitech Pro X",
        prices: [["1h", 1, 35000], ["1h-day", 1, 25000, "09:00–16:00"], ["3h", 3, 80000], ["5h", 5, 120000], ["night", 9, 170000, "00:00–09:00"]] },
      { name: "Ultra", cpu: "AMD Ryzen 7 9850X3D", gpu: "RTX 5080", monitors: "BenQ Zowie 600Hz", maxHz: 600,
        keyboard: "Logitech G Pro Lightspeed", mouse: "Logitech G Pro 2 Superstrike", headset: "Logitech G Pro 2 Wireless",
        prices: [["1h", 1, 50000], ["1h-day", 1, 40000, "09:00–16:00"], ["3h", 3, 120000], ["5h", 5, 200000], ["night", 9, 280000, "00:00–09:00"]] },
    ],
  },

  // ---- INVIS (3 filial; tungi paket 23:00–08:00; narxlar eski: Seoul Mun ~79, Oybek ~49, Minor ~40 hafta) ----
  {
    // Specs — invis.uz (DDR5 32GB). Stream narxi yo'q. "daypack" — kunduzgi 3 soatlik paket (08:00–13:00 da olinadi, 16:00 gacha).
    id: "invis-seoul-mun", brandId: "invis", name: "Seoul Mun", district: D.chilonzor,
    address: { uz: "Seul ko'chasi, D30", ru: "ул. Сеульская, D30" },
    lat: 41.298687, lng: 69.244415, yandexUrl: "https://yandex.uz/maps/org/invis/127480226087/",
    phone: "+998909771400", hasBar: true, updatedAt: "2026-12-01",
    zones: [
      { name: "Standart", cpu: "Intel Core i5-13400F", gpu: "RTX 4060 Ti", monitors: "360Hz", maxHz: 360,
        prices: [["1h", 1, 24000], ["3h", 3, 55000], ["5h", 5, 90000], ["daypack", 3, 48000, "08:00–16:00"], ["night", 9, 110000, "23:00–08:00"]] },
      { name: "Top", cpu: "Intel Core i5-13400F", gpu: "RTX 4060 Ti", monitors: "360Hz", maxHz: 360,
        prices: [["1h", 1, 26000], ["3h", 3, 60000], ["5h", 5, 95000], ["daypack", 3, 52000, "08:00–16:00"], ["night", 9, 115000, "23:00–08:00"]] },
      { name: "Pro", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5070", monitors: "540Hz", maxHz: 540,
        prices: [["1h", 1, 45000], ["3h", 3, 110000], ["5h", 5, 160000], ["night", 9, 160000, "23:00–08:00"]] },
      { name: "Stream", cpu: "AMD Ryzen 7 9800X3D", gpu: "RTX 5080", monitors: "360Hz", maxHz: 360 },
      { name: "Octa", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5070", monitors: "360Hz", maxHz: 360,
        prices: [["1h", 1, 39000], ["3h", 3, 100000], ["5h", 5, 150000], ["night", 9, 160000, "23:00–08:00"]] },
      { name: "Quad", cpu: "Intel Core i7-14700F", gpu: "RTX 4070", monitors: "360Hz", maxHz: 360,
        prices: [["1h", 1, 30000], ["3h", 3, 80000], ["5h", 5, 115000], ["night", 9, 150000, "23:00–08:00"]] },
      { name: "Duo", cpu: "Intel Core i7-14700F", gpu: "RTX 5070", monitors: "360Hz", maxHz: 360,
        prices: [["1h", 1, 39000], ["3h", 3, 100000], ["5h", 5, 150000], ["night", 9, 160000, "23:00–08:00"]] },
      ps("PS Standart", [["1h", 1, 60000], ["3h", 3, 150000]]),
      ps("PS VIP", [["1h", 1, 120000], ["3h", 3, 300000]]),
    ],
  },
  {
    // Monitor Hz yo'q. Uy raqami: Yandex 31, invis.uz 29/2. Solo va Duo specs yo'q.
    id: "invis-minor", brandId: "invis", name: "Minor", district: NO_DISTRICT,
    address: { uz: "Niyozbek yo'li, 31", ru: "ул. Ниёзбек йули, 31" },
    lat: 41.324852, lng: 69.290417, yandexUrl: "https://yandex.uz/maps/org/invis/142698347887/",
    phone: "+998900431400", payments: ["cash", "card"], hasBar: true, updatedAt: "2026-12-01",
    zones: [
      { name: "Umumiy zal", cpu: "Intel Core i5-13400F", gpu: "RTX 4060",
        prices: [["1h", 1, 20000], ["3h", 3, 55000], ["5h", 5, 80000], ["night", 9, 100000, "23:00–08:00"]] },
      { name: "Top zal", cpu: "Intel Core i5-13400F", gpu: "RTX 4060 Ti",
        prices: [["1h", 1, 23000], ["3h", 3, 60000], ["5h", 5, 90000], ["night", 9, 110000, "23:00–08:00"]] },
      { name: "Pro zal", cpu: "Intel Core i5-13400F", gpu: "RTX 4060 Ti",
        prices: [["1h", 1, 45000], ["3h", 3, 125000], ["5h", 5, 160000], ["night", 9, 180000, "23:00–08:00"]] },
      { name: "Solo",
        prices: [["1h", 1, 60000], ["3h", 3, 150000], ["night", 9, 300000, "23:00–08:00"]] },
      { name: "Duo zal",
        prices: [["1h", 1, 45000], ["3h", 3, 125000], ["5h", 5, 160000], ["night", 9, 180000, "23:00–08:00"]] },
      ps("PlayStation", [["1h", 1, 50000], ["3h", 3, 120000]]),
    ],
  },
  {
    // Monitor Hz yo'q. Uy raqami: Yandex 32/1, invis.uz va Instagram 32A.
    id: "invis-oybek", brandId: "invis", name: "Oybek", district: D.mirobod,
    address: { uz: "Fidokor ko'chasi, 32/1", ru: "ул. Фидокор, 32/1" },
    lat: 41.295157, lng: 69.273394, yandexUrl: "https://yandex.uz/maps/org/invictus/133937736497/",
    phone: "+998900171400", payments: ["cash", "card"], updatedAt: "2026-12-01",
    zones: [
      { name: "Umumiy zal", cpu: "Intel Core i5-13400F", gpu: "RTX 3060", headset: "HyperX Cloud 3",
        prices: [["1h", 1, 19000], ["3h", 3, 50000], ["5h", 5, 80000], ["night", 9, 100000, "23:00–08:00"]] },
      { name: "VIP zal", cpu: "Intel Core i5-13400F", gpu: "RTX 4060",
        prices: [["1h", 1, 28000], ["3h", 3, 75000], ["5h", 5, 110000], ["night", 9, 140000, "23:00–08:00"]] },
    ],
  },

  // ---- Zeno Gaming (specs — Instagram video; narx yo'q) ----
  {
    id: "zeno-main", brandId: "zeno", name: "", district: D.chilonzor,
    address: { uz: "Chilonzor massivi, E-kvartal, 3/1", ru: "массив Чиланзар, квартал Е, 3/1" },
    lat: 41.289995, lng: 69.225236, yandexUrl: "https://yandex.uz/maps/org/zeno_gaming/140373448854/",
    updatedAt: "2026-12-01",
    zones: [
      { name: "VIP", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5060 Ti", monitors: "HKC G25H5 Pro 24.5\" 400Hz", maxHz: 400,
        keyboard: "GravaStar Mercury V75", mouse: "Logitech G Pro X Superlight 2", headset: "Logitech G Pro X 2" },
      { name: "Top", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5060 Ti", monitors: "HKC G25H5 Pro 24.5\" 400Hz", maxHz: 400,
        keyboard: "GravaStar Mercury V75", mouse: "Logitech G Pro X Superlight 2", headset: "Logitech G Pro X" },
    ],
  },

  // ---- Blizz Gaming (narx — Yandex, club vakili 2026-09-17; tuman ziddiyatli — bo'sh; jami 105 PC) ----
  {
    // "Kabina" va "PRO X3D" — vaqtincha nomlar (manbada nom yo'q). Kabina: 4 ta kabina × 10 joy.
    id: "blizz-main", brandId: "blizz", name: "", district: NO_DISTRICT,
    address: { uz: "Olmazor mavzesi, 15/3", ru: "массив Алмазар, 15/3" },
    lat: 41.306911, lng: 69.245942, yandexUrl: "https://yandex.uz/maps/org/blizz_gaming/4154458451/",
    payments: ["cash", "card"], updatedAt: "2026-12-01",
    zones: [
      { name: "Kabina", pcCount: 40, monitors: "AOC 27\" 240Hz (curved)", maxHz: 240,
        prices: [["1h", 1, 13000]] },
      { name: "Main", gpu: "RTX 5060", monitors: "MSI 27\" 300Hz", maxHz: 300, mouse: "AttackShark", headset: "Moradi",
        prices: [["1h", 1, 14000]] },
      { name: "VIP", gpu: "RTX 5060 Ti", monitors: "Asus ROG 27\" 380Hz", maxHz: 380, mouse: "Logitech G Pro X Superlight", headset: "Logitech G Pro X",
        prices: [["1h", 1, 17000]] },
      { name: "PRO", cpu: "Intel Core i7-14700K", gpu: "RTX 5070", monitors: "Alienware 24.5\" 500Hz", maxHz: 500,
        mouse: "Logitech G Pro X Superlight", headset: "Logitech G Pro X",
        prices: [["1h", 1, 20000]] },
      { name: "PRO X3D", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5070", monitors: "Alienware 24.5\" 500Hz", maxHz: 500,
        keyboard: "GravaStar Mercury", mouse: "Logitech G Pro X Superlight 2", headset: "Logitech G Pro X",
        prices: [["1h", 1, 22000]] },
    ],
  },

  // ---- Dunks Gaming (narx ~31 hafta; "1h-day" 09:00–18:00; tungi 23:00–08:00; jami 48 PC) ----
  {
    id: "dunks-main", brandId: "dunks", name: "", district: D.shayxontohur,
    address: { uz: "Bunyodkor shoh ko'chasi, 8B", ru: "пр-т Бунёдкор, 8Б" },
    lat: 41.304411, lng: 69.234659, yandexUrl: "https://yandex.uz/maps/org/dunks_gaming/231573338573/",
    payments: ["cash", "card"], updatedAt: "2026-12-01",
    zones: [
      { name: "Main", cpu: "Intel Core i5-12400F", gpu: "RTX 5060", monitors: "300Hz", maxHz: 300,
        prices: [["1h", 1, 15000], ["1h-day", 1, 10000, "09:00–18:00"], ["3h", 3, 35000], ["5h", 5, 60000], ["night", 9, 80000, "23:00–08:00"]] },
      { name: "VIP", cpu: "Intel Core i5-13400F", gpu: "RTX 5060 Ti", monitors: "Asus TUF Gaming 310Hz", maxHz: 310,
        prices: [["1h", 1, 20000], ["1h-day", 1, 15000, "09:00–18:00"], ["3h", 3, 50000], ["5h", 5, 80000], ["night", 9, 100000, "23:00–08:00"]] },
      ps("PS", [["1h", 1, 50000]]),
    ],
  },

  // ---- Texnoplov Gaming (narx — Yandex, club vakili 2026-09-28 + Instagram; tungi 00:00–06:00) ----
  {
    id: "texnoplov-main", brandId: "texnoplov", name: "", district: NO_DISTRICT,
    address: { uz: "Taras Shevchenko ko'chasi, 38", ru: "ул. Тараса Шевченко, 38" },
    lat: 41.297027, lng: 69.280482, yandexUrl: "https://yandex.uz/maps/org/texnoplov_gaming/152293734112/",
    payments: ["card"], updatedAt: "2026-12-01",
    zones: [
      { name: "Open Space", cpu: "AMD Ryzen 5 7500F", gpu: "RTX 5060", monitors: "Alienware 300Hz", maxHz: 300,
        keyboard: "AULA F75 Pro", mouse: "Rapoo VT7 MAX", headset: "HyperX Cloud Stinger 2 Core",
        prices: [["1h", 1, 25000], ["3h", 3, 55000], ["5h", 5, 90000], ["night", 6, 100000, "00:00–06:00"]] },
      { name: "Proton", cpu: "AMD Ryzen 5 7500F", gpu: "RTX 5060 Ti", monitors: "Alienware 300Hz", maxHz: 300,
        keyboard: "MCHOSE Mix87 Magnetic", mouse: "Logitech G Pro X Superlight 2", headset: "MCHOSE V9 Pro",
        prices: [["1h", 1, 40000], ["3h", 3, 85000], ["5h", 5, 150000], ["night", 6, 160000, "00:00–06:00"]] },
      { name: "Neutron", cpu: "AMD Ryzen 5 7500F", gpu: "RTX 5060 Ti", monitors: "Alienware 300Hz", maxHz: 300,
        keyboard: "MCHOSE Mix87 Magnetic", mouse: "Logitech G Pro X Superlight 2", headset: "MCHOSE V9 Pro",
        prices: [["1h", 1, 40000], ["3h", 3, 85000], ["5h", 5, 150000], ["night", 6, 160000, "00:00–06:00"]] },
      { name: "Solo", cpu: "AMD Ryzen 5 7500F", gpu: "RTX 5060 Ti", monitors: "Alienware 300Hz", maxHz: 300,
        keyboard: "MCHOSE Mix87 Magnetic", mouse: "Logitech G Pro X Superlight 2", headset: "MCHOSE V9 Pro",
        prices: [["1h", 1, 45000], ["3h", 3, 95000], ["5h", 5, 175000], ["night", 6, 190000, "00:00–06:00"]] },
      { name: "Atom", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5070", monitors: "Alienware 500Hz", maxHz: 500,
        keyboard: "MCHOSE Mix87 Magnetic", mouse: "Logitech G Pro X2 Superstrike", headset: "Logitech G Pro X2 Lightspeed",
        prices: [["1h", 1, 50000], ["3h", 3, 115000], ["5h", 5, 200000], ["night", 6, 220000, "00:00–06:00"]] },
    ],
  },

  // ---- Orden (CPU modeli noma'lum — "Ryzen 7"; narx ~62 hafta; Instagram handle noma'lum) ----
  {
    id: "orden-main", brandId: "orden", name: "", district: NO_DISTRICT,
    address: { uz: "Istiqbol ko'chasi, 43", ru: "ул. Истикбол, 43" },
    lat: 41.301979, lng: 69.289654, yandexUrl: "https://yandex.uz/maps/org/orden/183288714288/",
    payments: ["cash", "card"], hasBar: true, updatedAt: "2026-12-01",
    zones: [
      { name: "Asosiy", cpu: "AMD Ryzen 7", gpu: "RTX 5070", monitors: "Alienware 500Hz", maxHz: 500,
        keyboard: "GravaStar Mercury V15 Pro", mouse: "Logitech G Pro X Superlight 2", headset: "Logitech G Pro",
        prices: [["1h", 1, 50000], ["3h", 3, 120000], ["5h", 5, 200000], ["night", 8, 200000, "00:00–08:00"]] },
    ],
  },

  // ---- Quick Cyber Arena (narx — sayt + Yandex, club vakili 2026-11-23; specs yo'q; kunduzgi paket faqat Du–Ju) ----
  {
    id: "quick-main", brandId: "quick", name: "", district: D.mirobod,
    address: { uz: "Shahrisabz ko'chasi, 22", ru: "ул. Шахрисабз, 22" },
    lat: 41.30034, lng: 69.276027, yandexUrl: "https://yandex.uz/maps/org/quick_cyber_arena/4093698844/",
    updatedAt: "2026-12-01",
    zones: [
      { name: "Main", prices: [["1h", 1, 18000], ["daypack", 9, 50000, "Du–Ju, 09:00–18:00"]] },
      { name: "VIP", prices: [["1h", 1, 20000], ["daypack", 9, 60000, "Du–Ju, 09:00–18:00"]] },
      { name: "Pro", prices: [["1h", 1, 25000], ["daypack", 9, 75000, "Du–Ju, 09:00–18:00"]] },
    ],
  },

  // ---- Ducky Gaming Club (specs ~8 hafta; soatbay narx yo'q, faqat tungi; jami 44 PC) ----
  {
    id: "ducky-main", brandId: "ducky", name: "", district: D.chilonzor,
    address: { uz: "Arnasoy ko'chasi, 6/1", ru: "ул. Арнасай, 6/1" },
    lat: 41.282311, lng: 69.230177, yandexUrl: "https://yandex.uz/maps/org/ducky_gaming/177292971158/",
    hasBar: true, updatedAt: "2026-12-01",
    zones: [
      { name: "Main", cpu: "Intel Core i5-14400F", gpu: "RTX 2060 Super", monitors: "MSI MAG 25\" 320Hz", maxHz: 320,
        prices: [["night", 8, 50000, "00:00–08:00"]] },
      { name: "Pro 1", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5060 Ti", monitors: "Dell Alienware 25\" 500Hz", maxHz: 500,
        prices: [["night", 8, 100000, "00:00–08:00"]] },
      { name: "Pro 2", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5060 Ti", monitors: "HKC 25\" 420Hz", maxHz: 420,
        prices: [["night", 8, 80000, "00:00–08:00"]] },
      { name: "Duo", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5060 Ti", monitors: "HKC 25\" 420Hz", maxHz: 420 },
      { name: "Solo", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5060 Ti", monitors: "HKC 25\" 420Hz", maxHz: 420 },
    ],
  },

  // ---- Gamer Cybersport (2 filial; kunduzgi paket 09:00–18:00, tungi 00:00–09:00; har filialda 75 PC) ----
  {
    // Premium Zone: Alienware 360Hz va AOC Agon 390Hz — pastrog'i olingan.
    id: "gamer-nukus", brandId: "gamer", name: "Nukus", district: D.mirobod,
    address: { uz: "Nukus ko'chasi, 79A", ru: "ул. Нукус, 79А" },
    lat: 41.287258, lng: 69.272532, yandexUrl: "https://yandex.uz/maps/org/gamer/85749478750/",
    phone: "+998981217737", payments: ["cash", "card"], updatedAt: "2026-12-01",
    zones: [
      { name: "Pro Room", cpu: "Intel Core i5-12400F", gpu: "RTX 4070", monitors: "BenQ 240Hz", maxHz: 240,
        keyboard: "Dark Project One", mouse: "HyperX Pulsefire Haste 2", headset: "HyperX Cloud 2",
        prices: [["1h", 1, 25000], ["3h", 3, 58000], ["daypack", 9, 78000, "09:00–18:00"], ["night", 9, 88000, "00:00–09:00"]] },
      { name: "Premium Zone", cpu: "AMD Ryzen 5 9600X", gpu: "RTX 5060", monitors: "Alienware 360Hz / AOC Agon 390Hz", maxHz: 360,
        keyboard: "Keychron K1", mouse: "Logitech G Pro X Superlight 2", headset: "HyperX Cloud 3",
        prices: [["1h", 1, 35000], ["3h", 3, 83000], ["daypack", 9, 98000, "09:00–18:00"], ["night", 9, 110000, "00:00–09:00"]] },
    ],
  },
  {
    // Specs vaqtincha Nukus filialidan (foydalanuvchi qarori 2026-12-02, admin bilan tasdiqlanadi): Main = Nukus Pro Room, Premium = Nukus Premium.
    id: "gamer-minor", brandId: "gamer", name: "Minor", district: D.yunusobod,
    address: { uz: "Osiyo ko'chasi, 21A", ru: "ул. Осиё, 21А" },
    lat: 41.326938, lng: 69.292645, yandexUrl: "https://yandex.uz/maps/org/gamer/225426768436/",
    phone: "+998331217737", updatedAt: "2026-12-01",
    zones: [
      { name: "Main Zone", cpu: "Intel Core i5-12400F", gpu: "RTX 4070", monitors: "BenQ 240Hz", maxHz: 240,
        prices: [["1h", 1, 30000], ["3h", 3, 70000], ["5h", 5, 110000], ["daypack", 9, 95000, "09:00–18:00"], ["night", 9, 95000, "00:00–09:00"]] },
      { name: "Premium Zone", cpu: "AMD Ryzen 5 9600X", gpu: "RTX 5060", monitors: "360Hz", maxHz: 360,
        prices: [["1h", 1, 35000], ["3h", 3, 80000], ["5h", 5, 130000], ["daypack", 9, 120000, "09:00–18:00"], ["night", 9, 95000, "00:00–09:00"]] },
    ],
  },

  // ---- Tokyo.PC (24/7 emas: Instagram 10:00–06:00, Yandex "03:00 gacha"; narx ~4 hafta; specs ~39 hafta) ----
  {
    // CPU: slaydda "i7-13400F" — bunday model yo'q, i5-13400F deb yozildi. Standart zonada GPU/monitor aralash (pastrog'i maxHz).
    // "daypack" 10:00–17:00 — kunduzgi cheksiz tarif.
    id: "tokyo-main", brandId: "tokyo", name: "", district: NO_DISTRICT,
    address: { uz: "Oloy bozori ko'chasi, 23A", ru: "ул. Алайского базара, 23А" },
    lat: 41.318242, lng: 69.286609, yandexUrl: "https://yandex.uz/maps/org/tokyo_pc/27131166736/",
    is24_7: false, hours: "10:00–06:00",
    payments: ["card"], hasBar: true, updatedAt: "2026-12-01",
    zones: [
      { name: "Standart", cpu: "Intel Core i5-13400F", gpu: "RTX 3070 Ti / RTX 3080 Ti", monitors: "BenQ 240Hz / MSI MAG 300Hz", maxHz: 240,
        keyboard: "HyperX Origins Core", mouse: "Logitech G102 / HyperX Pulsefire Surge / HyperX Haste", headset: "HyperX Cloud II",
        prices: [["1h", 1, 25000], ["daypack", 7, 55000, "10:00–17:00"], ["night", 8, 110000, "00:00–08:00"]] },
      { name: "VIP", cpu: "Intel Core i5-13400F", gpu: "RTX 4070 Ti SUPER", monitors: "Alienware 25\" 360Hz", maxHz: 360,
        keyboard: "VGN V87 Wireless", mouse: "ATK A9+", headset: "HyperX Cloud III",
        prices: [["1h", 1, 40000], ["daypack", 7, 70000, "10:00–17:00"], ["night", 8, 150000, "00:00–08:00"]] },
      { name: "VIP Pro", cpu: "Intel Core i5-13400F", gpu: "RTX 4070 Ti SUPER", monitors: "Alienware 25\" 360Hz", maxHz: 360,
        keyboard: "VGN V87 Pro Diana", mouse: "Logitech G Pro", headset: "HyperX Cloud III",
        prices: [["1h", 1, 50000], ["night", 8, 200000, "00:00–08:00"]] },
      { name: "Stream", cpu: "Intel Core i5-13400F", gpu: "RTX 4070 Ti SUPER", monitors: "Alienware 27\" 360Hz", maxHz: 360,
        keyboard: "Mercury X Wireless", mouse: "Mercury X Wireless", headset: "HyperX Cloud III",
        prices: [["1h", 1, 90000], ["1h-day", 1, 60000, "10:00–17:00"], ["night", 8, 350000, "00:00–08:00"]] },
    ],
  },

  // ---- Bushido Gaming (narx ~44, specs ~45 hafta; tungi 00:00–10:00; jami 80 PC; PS5 xonalar) ----
  {
    // Uy raqami: Yandex "Turkqo'rg'on o'tish yo'li 6", Instagram "Adham Rahmat ko'chasi 8" — tasdiqlash kerak.
    id: "bushido-main", brandId: "bushido", name: "", district: NO_DISTRICT,
    address: { uz: "Turkqo'rg'on o'tish yo'li, 6 (Malika yonida)", ru: "проезд Туркургон, 6 (рядом с «Малика»)" },
    lat: 41.340709, lng: 69.268579, yandexUrl: "https://yandex.uz/maps/org/bushido_gaming/70552723889/",
    hasBar: true, updatedAt: "2026-12-01",
    zones: [
      { name: "Main", cpu: "Intel Core i5-12400F", gpu: "RTX 4060", monitors: "MSI / AOC / Pixel 240Hz", maxHz: 240,
        keyboard: "DarkProject", mouse: "HyperX Pulsefire", headset: "HyperX Cloud 3",
        prices: [["1h", 1, 15000], ["3h", 3, 36000], ["5h", 5, 56000], ["night", 10, 50000, "00:00–10:00"]] },
      { name: "VIP", cpu: "Intel Core i5-12400F", gpu: "RTX 4060", monitors: "Dell G2723H 240Hz", maxHz: 240,
        keyboard: "DarkProject", mouse: "VGN Dragonfly", headset: "HyperX Cloud 3",
        prices: [["1h", 1, 22000], ["3h", 3, 52000], ["5h", 5, 85000], ["night", 10, 70000, "00:00–10:00"]] },
      { name: "Top", cpu: "Intel Core i7-12700", gpu: "RTX 4060", monitors: "Dell G2723H 240Hz", maxHz: 240,
        keyboard: "DarkProject", mouse: "Logitech G Pro X Superlight", headset: "Logitech G Pro X",
        prices: [["1h", 1, 25000], ["3h", 3, 60000], ["5h", 5, 95000], ["night", 10, 80000, "00:00–10:00"]] },
      { name: "Pro", cpu: "Intel Core i7-12700", gpu: "RTX 4070", monitors: "Dell AW2523HF 360Hz", maxHz: 360,
        keyboard: "DarkProject", mouse: "Logitech G Pro X Superlight 2", headset: "Logitech G Pro",
        prices: [["1h", 1, 30000], ["3h", 3, 72000], ["5h", 5, 115000], ["night", 10, 100000, "00:00–10:00"]] },
      ps("PS5", [["1h", 1, 30000]]),
      ps("PS5 VIP", [["1h", 1, 70000]]),
    ],
  },

  // ---- DOPA Gaming (narx ~5, specs ~6 hafta; "1h" — kechki 17:00–08:00 narxi, "1h-day"/"daypack" 08:00–17:00) ----
  {
    // Yandex manzili: Elbek ko'chasi, 30. Club o'zi: "Ko'shko'prik, 30 (Alfraganus SM)".
    id: "dopa-main", brandId: "dopa", name: "", district: NO_DISTRICT,
    address: { uz: "Ko'shko'prik ko'chasi, 30 (Alfraganus SM)", ru: "ул. Кушкуприк, 30 (ТЦ Alfraganus)" },
    lat: 41.289426, lng: 69.295583, yandexUrl: "https://yandex.uz/maps/org/dopa_gaminig/19695614733/",
    payments: ["cash", "card"], updatedAt: "2026-12-01",
    zones: [
      { name: "Main", cpu: "AMD Ryzen 5 7500F", gpu: "RTX 5060", monitors: "HKC 400Hz", maxHz: 400,
        keyboard: "GravaStar Mercury K1 Lite", mouse: "Rapoo VT7 Max", headset: "Razer BlackShark V2 X",
        prices: [["1h", 1, 22000], ["1h-day", 1, 10000, "08:00–17:00"], ["3h", 3, 50000], ["5h", 5, 75000], ["daypack", 9, 50000, "08:00–17:00"], ["night", 8, 70000, "00:00–08:00"]] },
      { name: "Comfort", cpu: "AMD Ryzen 5 7500F", gpu: "RTX 5060", monitors: "HKC 400Hz", maxHz: 400,
        keyboard: "GravaStar Mercury K1 Lite", mouse: "Logitech G Pro X Superlight", headset: "Logitech G Pro X",
        prices: [["1h", 1, 26000], ["1h-day", 1, 12000, "08:00–17:00"], ["3h", 3, 60000], ["5h", 5, 90000], ["daypack", 9, 60000, "08:00–17:00"], ["night", 8, 85000, "00:00–08:00"]] },
      { name: "VIP", cpu: "AMD Ryzen 7 7800X3D", gpu: "RTX 5070", monitors: "Alienware 500Hz", maxHz: 500,
        keyboard: "GravaStar Mercury K1 / MCHOSE Mix 87", mouse: "Logitech G Pro X Superlight 2", headset: "Logitech G Pro X 2 Lightspeed",
        prices: [["1h", 1, 32000], ["1h-day", 1, 20000, "08:00–17:00"], ["3h", 3, 80000], ["5h", 5, 135000], ["daypack", 9, 100000, "08:00–17:00"], ["night", 8, 100000, "00:00–08:00"]] },
    ],
  },

  // ---- Sodda Gaming (narx ~41 hafta; CPU/GPU yo'q; tungi 00:00–08:00) ----
  {
    // Eski slayd/Yandex: 18:00–08:00 da Standart 14 000, Premium 18 000 — yangi slaydda ajratilmagan, kiritilmadi.
    id: "sodda-main", brandId: "sodda", name: "", district: D.yunusobod,
    address: { uz: "Yunusobod 18-mavze, 18/2", ru: "Юнусабад, 18-квартал, 18/2" },
    lat: 41.368177, lng: 69.313294, yandexUrl: "https://yandex.uz/maps/org/sodda_gaming/183146344621/",
    payments: ["cash"], updatedAt: "2026-12-01",
    zones: [
      { name: "Standart", monitors: "MSI 240–300Hz", maxHz: 240,
        prices: [["1h", 1, 12000], ["3h", 3, 25000], ["5h", 5, 40000], ["night", 8, 30000, "00:00–08:00"]] },
      { name: "Premium", monitors: "MSI 240–300Hz", maxHz: 240,
        prices: [["1h", 1, 15000], ["3h", 3, 30000], ["5h", 5, 50000], ["night", 8, 40000, "00:00–08:00"]] },
      { name: "VIP Hall",
        prices: [["1h", 1, 25000], ["3h", 3, 65000], ["5h", 5, 100000], ["night", 8, 100000, "00:00–08:00"]] },
    ],
  },
];

const newBranches: Branch[] = defs.map((d) => {
  const b: Partial<BranchDef> = { ...d };
  delete b.zones;
  return { googleUrl: "", payments: [], hasBar: false, verified: false, is24_7: true, ...(b as Omit<BranchDef, "zones">) };
});

const newZones: Zone[] = defs.flatMap((b) =>
  b.zones.map((z) => ({
    id: `${b.id}-${slug(z.name)}`, branchId: b.id, name: z.name, type: z.type ?? "pc",
    pcCount: z.pcCount ?? null, pcCountApprox: false,
    cpu: z.cpu ?? "", gpu: z.gpu ?? "", monitors: z.monitors ?? "", maxHz: z.maxHz ?? null,
    keyboard: z.keyboard ?? "", mouse: z.mouse ?? "", headset: z.headset ? [z.headset] : [],
  })),
);

const newPrices: Price[] = defs.flatMap((b) =>
  b.zones.flatMap((z) =>
    (z.prices ?? []).map(([label, hours, price, timeWindow]) => ({
      zoneId: `${b.id}-${slug(z.name)}`, label, hours, price, ...(timeWindow ? { timeWindow } : {}),
    })),
  ),
);

export const branches: Branch[] = [...c1Branches, ...newBranches];
export const zones: Zone[] = [...c1Zones, ...newZones];
export const prices: Price[] = [...c1Prices, ...newPrices];

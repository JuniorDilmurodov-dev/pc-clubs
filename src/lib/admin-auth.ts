import { createHmac, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "pcgo_admin";

// Parol faqat env'dan (ADMIN_PASSWORD). Env yo'q bo'lsa — hech kim kira olmaydi.
function secret(): string | null {
  return process.env.ADMIN_PASSWORD || null;
}

function token(pw: string): string {
  return createHmac("sha256", pw).update("pcgo-admin-session").digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function checkPassword(input: string): boolean {
  const pw = secret();
  return pw !== null && safeEqual(token(input), token(pw));
}

export function sessionToken(): string | null {
  const pw = secret();
  return pw === null ? null : token(pw);
}

export function isValidSession(value: string | undefined): boolean {
  const t = sessionToken();
  return t !== null && !!value && safeEqual(value, t);
}

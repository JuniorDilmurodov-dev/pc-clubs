"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, checkPassword, sessionToken } from "@/lib/admin-auth";

export async function login(_prev: { error: boolean } | null, formData: FormData) {
  const input = String(formData.get("password") ?? "");
  // Bruteforce'ni sekinlashtirish
  await new Promise((r) => setTimeout(r, 800));
  const token = sessionToken();
  if (!token || !checkPassword(input)) return { error: true };

  (await cookies()).set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin");
}

"use client";

import { useActionState } from "react";
import { login } from "./actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mx-auto mt-24 flex w-full max-w-xs flex-col gap-3 px-4">
      <h1 className="text-xl font-semibold">PCGO admin</h1>
      <input
        name="password"
        type="password"
        inputMode="numeric"
        autoComplete="current-password"
        placeholder="Parol"
        autoFocus
        className="h-12 rounded-lg border border-white/20 bg-white/5 px-3 text-base"
      />
      {state?.error && <p className="text-sm text-red-400">Parol noto&apos;g&apos;ri</p>}
      <button
        disabled={pending}
        className="h-12 rounded-lg bg-emerald-500 font-medium text-black disabled:opacity-60"
      >
        {pending ? "..." : "Kirish"}
      </button>
    </form>
  );
}

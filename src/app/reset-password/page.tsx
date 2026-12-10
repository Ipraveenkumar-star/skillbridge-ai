"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await createClient().auth.updateUser({ password });
    if (error) return setMessage(error.message);
    window.location.href = "/dashboard";
  }

  return (
    <main className="mx-auto max-w-sm px-6 py-24">
      <h1 className="text-2xl font-semibold tracking-tight">Choose a new password</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <label className="block text-sm">
          New password
          <input type="password" required minLength={8} value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-md border border-[var(--line)] px-3 py-2" />
        </label>
        <button type="submit" className="w-full rounded-md bg-[var(--accent)] px-3 py-2 text-white">
          Save password
        </button>
        {message && <p role="status" className="text-sm text-red-700">{message}</p>}
      </form>
    </main>
  );
}

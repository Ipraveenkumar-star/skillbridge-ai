"use client";

import { useState } from "react";
<<<<<<< HEAD
import { Logo } from "@/components/Logo";
=======
>>>>>>> b4bae64d4446c7c18e24a90449eddd44daa71feb
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
<<<<<<< HEAD
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const { error } = await createClient().auth.updateUser({ password });
      if (error) throw error;
      window.location.href = "/dashboard";
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Could not update the password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-sm px-6 py-20">
      <Logo />
      <h1 className="mt-10 text-2xl font-semibold">Choose a new password</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium">
          New password
          <input className="input mt-1" type="password" required minLength={8} autoComplete="new-password"
            value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button disabled={busy} type="submit" className="btn btn-primary w-full">
          {busy ? "Please wait…" : "Save password"}
        </button>
        {message && <p role="status" className="alert alert-error">{message}</p>}
=======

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
>>>>>>> b4bae64d4446c7c18e24a90449eddd44daa71feb
      </form>
    </main>
  );
}

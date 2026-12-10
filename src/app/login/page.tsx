"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Mode = "signin" | "signup" | "reset";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    const supabase = createClient();
    const origin = window.location.origin;

    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setMessage({ text: error.message, error: true });
        setBusy(false);
        return;
      }
      await fetch("/api/activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "signed_in" }),
      });
      window.location.href = "/dashboard";
      return;
    }

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${origin}/auth/callback` },
      });
      setMessage(
        error
          ? { text: error.message, error: true }
          : { text: "Account created. Check your email to confirm, then sign in.", error: false },
      );
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${origin}/auth/callback?next=/reset-password`,
      });
      setMessage(
        error
          ? { text: error.message, error: true }
          : { text: "If that email has an account, a reset link is on its way.", error: false },
      );
    }
    setBusy(false);
  }

  const title = { signin: "Sign in", signup: "Create your account", reset: "Reset your password" }[mode];

  return (
    <main className="mx-auto max-w-sm px-6 py-24">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <label className="block text-sm">
          Email
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-md border border-[var(--line)] px-3 py-2" />
        </label>
        {mode !== "reset" && (
          <label className="block text-sm">
            Password
            <input type="password" required minLength={8} value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-md border border-[var(--line)] px-3 py-2" />
          </label>
        )}
        <button disabled={busy} type="submit"
          className="w-full rounded-md bg-[var(--accent)] px-3 py-2 text-white disabled:opacity-60">
          {busy ? "Please wait…" : title}
        </button>
        {message && (
          <p role="status" className={`text-sm ${message.error ? "text-red-700" : "text-[var(--accent)]"}`}>
            {message.text}
          </p>
        )}
      </form>
      <div className="mt-6 flex gap-4 text-sm" style={{ color: "var(--muted)" }}>
        {mode !== "signin" && <button onClick={() => setMode("signin")}>Sign in</button>}
        {mode !== "signup" && <button onClick={() => setMode("signup")}>Create account</button>}
        {mode !== "reset" && <button onClick={() => setMode("reset")}>Forgot password?</button>}
      </div>
    </main>
  );
}

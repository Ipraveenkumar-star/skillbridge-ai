"use client";

<<<<<<< HEAD
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { createClient } from "@/lib/supabase/client";

type Mode = "signin" | "signup" | "reset";
const TITLES: Record<Mode, string> = {
  signin: "Sign in",
  signup: "Create your account",
  reset: "Reset your password",
};

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
  ]);
}
=======
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Mode = "signin" | "signup" | "reset";
>>>>>>> b4bae64d4446c7c18e24a90449eddd44daa71feb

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
<<<<<<< HEAD
    try {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        throw new Error("missing-keys");
      }
      const supabase = createClient();
      const origin = window.location.origin;

      if (mode === "signin") {
        const { error } = await withTimeout(supabase.auth.signInWithPassword({ email, password }), 15000);
        if (error) throw error;
        // Saving the activity must never block signing in.
        try {
          await withTimeout(
            fetch("/api/activity", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ type: "signed_in" }),
            }),
            4000,
          );
        } catch {}
        window.location.href = "/dashboard";
        return;
      }

      if (mode === "signup") {
        const { error } = await withTimeout(
          supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/auth/callback` } }),
          15000,
        );
        if (error) throw error;
        setMessage({ text: "Account created. If email confirmation is on, check your inbox, then sign in.", error: false });
      } else {
        const { error } = await withTimeout(
          supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }),
          15000,
        );
        if (error) throw error;
        setMessage({ text: "If that email has an account, a reset link is on its way.", error: false });
      }
    } catch (err) {
      const text =
        err instanceof Error && err.message === "missing-keys"
          ? "This site was built without its Supabase keys. Add them in Vercel, then redeploy."
          : err instanceof Error && err.message === "timeout"
            ? "This is taking too long. Check that your Supabase project is active, then try again."
            : err instanceof Error
              ? err.message
              : "Something went wrong. Please try again.";
      setMessage({ text, error: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-[var(--accent-soft)] p-12 md:flex">
        <Link href="/"><Logo /></Link>
        <div>
          <h2 className="max-w-sm text-3xl font-semibold leading-snug">Your next role starts with a clear plan.</h2>
          <ul className="muted mt-6 space-y-2 text-sm">
            <li>Resume feedback you can act on</li>
            <li>Real job listings matched to your skills</li>
            <li>A weekly roadmap, saved as you go</li>
          </ul>
        </div>
        <p className="muted text-xs">Portfolio project</p>
      </aside>

      <main className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="mb-8 md:hidden"><Link href="/"><Logo /></Link></div>
          <h1 className="text-2xl font-semibold">{TITLES[mode]}</h1>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <label className="block text-sm font-medium">
              Email
              <input className="input mt-1" type="email" required autoComplete="email"
                value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            {mode !== "reset" && (
              <label className="block text-sm font-medium">
                Password
                <input className="input mt-1" type="password" required minLength={8}
                  autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  value={password} onChange={(e) => setPassword(e.target.value)} />
                {mode === "signup" && <span className="muted mt-1 block text-xs font-normal">At least 8 characters.</span>}
              </label>
            )}
            <button disabled={busy} type="submit" className="btn btn-primary w-full">
              {busy ? "Please wait…" : TITLES[mode]}
            </button>
            {message && (
              <p role="status" className={`alert ${message.error ? "alert-error" : "alert-ok"}`}>{message.text}</p>
            )}
          </form>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm muted">
            {mode !== "signin" && <button className="underline" onClick={() => setMode("signin")}>Sign in</button>}
            {mode !== "signup" && <button className="underline" onClick={() => setMode("signup")}>Create account</button>}
            {mode !== "reset" && <button className="underline" onClick={() => setMode("reset")}>Forgot password?</button>}
          </div>
        </div>
      </main>
    </div>
=======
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
>>>>>>> b4bae64d4446c7c18e24a90449eddd44daa71feb
  );
}

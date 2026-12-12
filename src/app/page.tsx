import Link from "next/link";
<<<<<<< HEAD
import { Logo } from "@/components/Logo";
import { MODULES, STATUS_LABEL } from "@/lib/modules";

export default function Home() {
  return (
    <div>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Logo />
        <Link href="/login" className="btn btn-ghost">Sign in</Link>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
          <span className="chip chip-live">Career readiness for students</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Turn your resume into a job-ready plan.
          </h1>
          <p className="muted mt-5 max-w-xl text-lg">
            Analyze your resume, find real jobs that fit your skills, and follow a weekly plan to close the gaps.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/login" className="btn btn-primary">Get started</Link>
            <Link href="/dashboard" className="btn btn-ghost">Go to dashboard</Link>
          </div>
        </section>

        <section className="border-t border-[var(--line)] bg-[var(--surface)]">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="text-2xl font-semibold">What is being built</h2>
            <p className="muted mt-1 text-sm">Honest status: only the first module is live today.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MODULES.map((m) => (
                <li key={m.name} className="card p-5">
                  <span className={`chip ${m.status === "live" ? "chip-live" : m.status === "next" ? "chip-next" : ""}`}>
                    {STATUS_LABEL[m.status]}
                  </span>
                  <h3 className="mt-3 font-semibold">{m.name}</h3>
                  <p className="muted mt-1 text-sm">{m.blurb}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-8 text-sm muted">SkillBridge AI is a portfolio project.</footer>
    </div>
=======

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">SkillBridge AI</h1>
      <p className="mt-4 text-lg" style={{ color: "var(--muted)" }}>
        Analyze your resume, find real jobs that fit your skills, and follow a weekly plan to close the gaps.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/login" className="rounded-md bg-[var(--accent)] px-4 py-2 text-white">Sign in</Link>
        <Link href="/dashboard" className="px-4 py-2 underline">Go to dashboard</Link>
      </div>
    </main>
>>>>>>> b4bae64d4446c7c18e24a90449eddd44daa71feb
  );
}

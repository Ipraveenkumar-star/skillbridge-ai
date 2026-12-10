import Link from "next/link";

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
  );
}

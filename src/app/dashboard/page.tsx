import { redirect } from "next/navigation";
import { ACTIVITY_LABELS, pickLastMeaningful, type ActivityRow } from "@/lib/activity";
import { createClient } from "@/lib/supabase/server";

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login");

  const { data: rows } = await supabase
    .from("activity_log")
    .select("id,type,description,created_at")
    .order("created_at", { ascending: false })
    .limit(10);

  const activities = (rows ?? []) as ActivityRow[];
  const last = pickLastMeaningful(activities);

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
        <form action="/auth/signout" method="post">
          <button className="text-sm underline" type="submit">Sign out</button>
        </form>
      </div>
      <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{data.user.email}</p>

      <section className="mt-10 rounded-lg border border-[var(--line)] p-6">
        <h2 className="text-sm font-medium" style={{ color: "var(--muted)" }}>Where you left off</h2>
        {last ? (
          <p className="mt-2 text-lg">
            {ACTIVITY_LABELS[last.type]}
            {last.description ? `: ${last.description}` : ""}
            <span className="block text-sm" style={{ color: "var(--muted)" }}>{when(last.created_at)}</span>
          </p>
        ) : (
          <p className="mt-2">Nothing yet. Resume analyses, job searches and interview practice will show up here.</p>
        )}
      </section>

      {activities.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-medium" style={{ color: "var(--muted)" }}>Recent activity</h2>
          <ul className="mt-3 divide-y divide-[var(--line)]">
            {activities.map((a) => (
              <li key={a.id} className="flex justify-between py-2 text-sm">
                <span>{ACTIVITY_LABELS[a.type]}</span>
                <span style={{ color: "var(--muted)" }}>{when(a.created_at)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

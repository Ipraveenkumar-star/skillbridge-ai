import Link from "next/link";
import { ACTIVITY_LABELS, pickLastMeaningful, type ActivityRow } from "@/lib/activity";
import { APPLICATION_STATUSES, STATUS_TEXT, countByStatus } from "@/lib/applications";
import { profileCompletion } from "@/lib/profile";
import { createClient } from "@/lib/supabase/server";

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  const uid = auth.user!.id;

  const [{ data: profile }, { data: apps }, { data: rows, error }] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", uid).single(),
    supabase.from("job_applications").select("status"),
    supabase.from("activity_log").select("id,type,description,created_at").order("created_at", { ascending: false }).limit(10),
  ]);

  const activities = (rows ?? []) as ActivityRow[];
  const last = pickLastMeaningful(activities);
  const pct = profileCompletion(profile ?? {});
  const counts = countByStatus(apps ?? []);
  const total = (apps ?? []).length;
  const name = profile?.full_name?.split(" ")[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Welcome back{name ? `, ${name}` : ""}</h1>
        <p className="muted mt-1 text-sm">Pick up where you left off.</p>
      </div>
      {error && <p className="alert alert-error">Recent activity could not be loaded. Make sure database scripts 0001, 0002 and 0003 were run.</p>}

      <section className="card border-l-4 border-l-[var(--accent)] p-6">
        <h2 className="muted text-sm font-medium">Where you left off</h2>
        {last ? (
          <p className="mt-2 text-xl font-medium">
            {ACTIVITY_LABELS[last.type]}{last.description ? `: ${last.description}` : ""}
            <span className="muted block text-sm font-normal">{when(last.created_at)}</span>
          </p>
        ) : (
          <p className="muted mt-2">Nothing yet. Add an application or complete your profile to get started.</p>
        )}
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="card p-5">
          <div className="flex justify-between text-sm"><h2 className="font-semibold">Profile completion</h2><span>{pct}%</span></div>
          <div className="progress mt-3"><div style={{ width: `${pct}%` }} /></div>
          <Link href="/profile" className="mt-3 inline-block text-sm underline">{pct < 100 ? "Complete your profile" : "Edit profile"}</Link>
        </section>
        <section className="card p-5">
          <div className="flex justify-between text-sm"><h2 className="font-semibold">Applications</h2><span>{total} total</span></div>
          {total === 0 ? (
            <p className="muted mt-3 text-sm">None tracked yet.</p>
          ) : (
            <p className="mt-3 text-sm">{APPLICATION_STATUSES.filter((s) => counts[s] > 0).map((s) => `${counts[s]} ${STATUS_TEXT[s].toLowerCase()}`).join(" · ")}</p>
          )}
          <Link href="/applications" className="mt-3 inline-block text-sm underline">Open tracker</Link>
        </section>
      </div>

      <section>
        <h2 className="text-lg font-semibold">Recent activity</h2>
        <div className="card mt-3 p-2">
          {activities.length === 0 ? <p className="muted p-3 text-sm">No activity yet.</p> : (
            <ul className="divide-y divide-[var(--line)]">
              {activities.map((a) => (
                <li key={a.id} className="flex justify-between gap-3 p-3 text-sm">
                  <span>{ACTIVITY_LABELS[a.type]}{a.description ? <span className="muted">: {a.description}</span> : null}</span>
                  <span className="muted shrink-0 text-xs">{when(a.created_at)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}

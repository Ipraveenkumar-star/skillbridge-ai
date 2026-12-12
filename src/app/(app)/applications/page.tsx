import { APPLICATION_STATUSES, STATUS_TEXT, countByStatus } from "@/lib/applications";
import { createClient } from "@/lib/supabase/server";
import { deleteApplication, updateApplicationStatus } from "./actions";
import { ApplicationForm } from "./ApplicationForm";

export default async function ApplicationsPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("job_applications").select("*").order("created_at", { ascending: false });
  const rows = data ?? [];
  const counts = countByStatus(rows);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Applications</h1>
        <p className="muted mt-1 text-sm">Keep every application and its status in one place.</p>
      </div>
      {error && <p className="alert alert-error">Could not load applications. Make sure database script 0003 was run.</p>}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {APPLICATION_STATUSES.map((s) => (
          <div key={s} className="card p-3">
            <p className="muted text-xs">{STATUS_TEXT[s]}</p>
            <p className="text-2xl font-semibold">{counts[s]}</p>
          </div>
        ))}
      </div>

      <ApplicationForm />

      <section>
        <h2 className="text-lg font-semibold">History</h2>
        {rows.length === 0 ? (
          <p className="card muted mt-3 p-5 text-sm">No applications yet. Add your first one above.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {rows.map((r) => (
              <li key={r.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-medium">{r.job_title} <span className="muted font-normal">at {r.company}</span></p>
                  <p className="muted text-xs">
                    {r.applied_on ? `Applied ${r.applied_on}` : "No applied date"}
                    {r.interview_date ? ` · Interview ${r.interview_date}` : ""}
                  </p>
                  {r.notes && <p className="mt-1 text-sm">{r.notes}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <form action={updateApplicationStatus} className="flex gap-2">
                    <input type="hidden" name="id" value={r.id} />
                    <select name="status" defaultValue={r.status} className="input" aria-label="Status">
                      {APPLICATION_STATUSES.map((s) => <option key={s} value={s}>{STATUS_TEXT[s]}</option>)}
                    </select>
                    <button className="btn btn-ghost" type="submit">Update</button>
                  </form>
                  <form action={deleteApplication}>
                    <input type="hidden" name="id" value={r.id} />
                    <button className="btn btn-ghost" type="submit" aria-label="Delete application">Delete</button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

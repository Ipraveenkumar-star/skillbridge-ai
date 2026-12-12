"use client";

import { useActionState, useEffect, useRef } from "react";
import { APPLICATION_STATUSES, STATUS_TEXT } from "@/lib/applications";
import { addApplication } from "./actions";

export function ApplicationForm() {
  const [state, action, pending] = useActionState(addApplication, null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => { if (state?.ok) ref.current?.reset(); }, [state]);

  return (
    <form ref={ref} action={action} className="card space-y-4 p-5">
      <h2 className="font-semibold">Add an application</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">Company<input className="input mt-1" name="company" required /></label>
        <label className="block text-sm font-medium">Job role<input className="input mt-1" name="job_title" required /></label>
        <label className="block text-sm font-medium">Status
          <select className="input mt-1" name="status" defaultValue="applied">
            {APPLICATION_STATUSES.map((s) => <option key={s} value={s}>{STATUS_TEXT[s]}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium">Applied on<input className="input mt-1" type="date" name="applied_on" /></label>
        <label className="block text-sm font-medium">Interview date<input className="input mt-1" type="date" name="interview_date" /></label>
        <label className="block text-sm font-medium">Notes<input className="input mt-1" name="notes" maxLength={1000} /></label>
      </div>
      {state?.error && <p role="status" className="alert alert-error">{state.error}</p>}
      {state?.ok && <p role="status" className="alert alert-ok">Application added.</p>}
      <button disabled={pending} className="btn btn-primary" type="submit">{pending ? "Saving…" : "Add application"}</button>
    </form>
  );
}

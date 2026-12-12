"use client";

import { useActionState } from "react";
import { updateProfile } from "./actions";

type P = Record<string, string | number | string[] | null | undefined>;

function Field({ label, name, p, type = "text", hint }: { label: string; name: string; p: P; type?: string; hint?: string }) {
  const v = p[name];
  return (
    <label className="block text-sm font-medium">
      {label}
      <input className="input mt-1" name={name} type={type} step={name === "cgpa" ? "0.01" : undefined}
        defaultValue={Array.isArray(v) ? v.join(", ") : (v ?? "")} />
      {hint && <span className="muted mt-1 block text-xs font-normal">{hint}</span>}
    </label>
  );
}

export function ProfileForm({ profile, email }: { profile: P; email: string }) {
  const [state, action, pending] = useActionState(updateProfile, null);
  return (
    <form action={action} className="card space-y-5 p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Email
          <input className="input mt-1 bg-[var(--surface)]" value={email} readOnly />
        </label>
        <Field label="Full name" name="full_name" p={profile} />
        <Field label="College" name="college" p={profile} />
        <Field label="Degree" name="degree" p={profile} />
        <Field label="Branch" name="branch" p={profile} />
        <Field label="Graduation year" name="graduation_year" p={profile} type="number" />
        <Field label="CGPA" name="cgpa" p={profile} type="number" />
        <Field label="Preferred job role" name="target_role" p={profile} />
        <label className="block text-sm font-medium">
          Experience level
          <select className="input mt-1" name="experience_level" defaultValue={String(profile.experience_level ?? "")}>
            <option value="">Select…</option>
            <option value="student">Student</option>
            <option value="fresher">Fresher</option>
            <option value="junior">Junior (1-2 years)</option>
            <option value="mid">Mid (3+ years)</option>
          </select>
        </label>
      </div>
      <Field label="Skills" name="skills" p={profile} hint="Separate with commas, e.g. React, SQL, Python" />
      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Portfolio URL" name="portfolio_url" p={profile} />
        <Field label="GitHub URL" name="github_url" p={profile} />
        <Field label="LinkedIn URL" name="linkedin_url" p={profile} />
      </div>
      {state?.error && <p role="status" className="alert alert-error">{state.error}</p>}
      {state?.ok && <p role="status" className="alert alert-ok">Profile saved.</p>}
      <button disabled={pending} className="btn btn-primary" type="submit">{pending ? "Saving…" : "Save profile"}</button>
    </form>
  );
}

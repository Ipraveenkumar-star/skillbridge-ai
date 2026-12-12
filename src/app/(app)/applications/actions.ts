"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { APPLICATION_STATUSES } from "@/lib/applications";
import { createClient } from "@/lib/supabase/server";
import type { FormState } from "../profile/actions";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).or(z.literal(""));
const addSchema = z.object({
  company: z.string().trim().min(1, "Company is required").max(120),
  job_title: z.string().trim().min(1, "Job role is required").max(120),
  status: z.enum(APPLICATION_STATUSES),
  applied_on: date,
  interview_date: date,
  notes: z.string().trim().max(1000),
});

async function currentUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return { supabase, user: data.user };
}

export async function addApplication(_prev: FormState, formData: FormData): Promise<FormState> {
  const { supabase, user } = await currentUser();
  if (!user) return { error: "Please sign in again." };
  const parsed = addSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const a = parsed.data;

  const { error } = await supabase.from("job_applications").insert({
    user_id: user.id, company: a.company, job_title: a.job_title, status: a.status,
    applied_on: a.applied_on || null, interview_date: a.interview_date || null, notes: a.notes || null,
  });
  if (error) return { error: "Could not save. Make sure database script 0003 was run." };

  await supabase.from("activity_log").insert({ user_id: user.id, type: "application_added", description: `${a.job_title} at ${a.company}` });
  revalidatePath("/applications");
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function updateApplicationStatus(formData: FormData) {
  const { supabase, user } = await currentUser();
  const id = z.string().uuid().safeParse(formData.get("id"));
  const status = z.enum(APPLICATION_STATUSES).safeParse(formData.get("status"));
  if (!user || !id.success || !status.success) return;
  await supabase.from("job_applications").update({ status: status.data }).eq("id", id.data).eq("user_id", user.id);
  revalidatePath("/applications");
  revalidatePath("/dashboard");
}

export async function deleteApplication(formData: FormData) {
  const { supabase, user } = await currentUser();
  const id = z.string().uuid().safeParse(formData.get("id"));
  if (!user || !id.success) return;
  await supabase.from("job_applications").delete().eq("id", id.data).eq("user_id", user.id);
  revalidatePath("/applications");
  revalidatePath("/dashboard");
}

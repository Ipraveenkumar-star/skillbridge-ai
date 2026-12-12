"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type FormState = { ok?: boolean; error?: string } | null;

const link = z.string().trim().max(300).refine((v) => v === "" || /^https?:\/\//i.test(v), "Links must start with http:// or https://");

const schema = z.object({
  full_name: z.string().trim().min(1, "Name is required").max(100),
  college: z.string().trim().max(150),
  degree: z.string().trim().max(100),
  branch: z.string().trim().max(100),
  graduation_year: z.string().trim(),
  cgpa: z.string().trim(),
  skills: z.string().trim().max(1000),
  target_role: z.string().trim().max(100),
  experience_level: z.enum(["", "student", "fresher", "junior", "mid"]),
  portfolio_url: link,
  github_url: link,
  linkedin_url: link,
});

const orNull = (v: string) => (v === "" ? null : v);

export async function updateProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { error: "Please sign in again." };

  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const p = parsed.data;

  const year = p.graduation_year === "" ? null : Number(p.graduation_year);
  if (year !== null && (!Number.isInteger(year) || year < 1990 || year > 2100)) return { error: "Graduation year must be between 1990 and 2100." };
  const cgpa = p.cgpa === "" ? null : Number(p.cgpa);
  if (cgpa !== null && (Number.isNaN(cgpa) || cgpa < 0 || cgpa > 10)) return { error: "CGPA must be between 0 and 10." };

  const skills = [...new Set(p.skills.split(",").map((s) => s.trim()).filter(Boolean))].slice(0, 30);
  if (skills.some((s) => s.length > 40)) return { error: "Each skill must be under 40 characters." };

  const { error } = await supabase.from("profiles").update({
    full_name: p.full_name, college: orNull(p.college), degree: orNull(p.degree), branch: orNull(p.branch),
    graduation_year: year, cgpa, skills, target_role: orNull(p.target_role),
    experience_level: orNull(p.experience_level), portfolio_url: orNull(p.portfolio_url),
    github_url: orNull(p.github_url), linkedin_url: orNull(p.linkedin_url), updated_at: new Date().toISOString(),
  }).eq("id", data.user.id);
  if (error) return { error: "Could not save. Make sure database script 0003 was run." };

  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { ok: true };
}

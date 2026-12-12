export const PROFILE_FIELDS = [
  "full_name", "college", "degree", "branch", "graduation_year", "cgpa",
  "skills", "target_role", "experience_level", "portfolio_url", "github_url", "linkedin_url",
] as const;

export type ProfileData = Partial<Record<(typeof PROFILE_FIELDS)[number], string | number | string[] | null>>;

/** Percentage of profile fields that are filled in. */
export function profileCompletion(p: ProfileData): number {
  const filled = PROFILE_FIELDS.filter((k) => {
    const v = p[k];
    if (Array.isArray(v)) return v.length > 0;
    return v !== null && v !== undefined && String(v).trim() !== "";
  }).length;
  return Math.round((filled / PROFILE_FIELDS.length) * 100);
}

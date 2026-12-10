export const ACTIVITY_TYPES = [
  "signed_in",
  "resume_analyzed",
  "jobs_searched",
  "roadmap_task_completed",
  "interview_completed",
  "application_added",
] as const;

export type ActivityType = (typeof ACTIVITY_TYPES)[number];

export const ACTIVITY_LABELS: Record<ActivityType, string> = {
  signed_in: "Signed in",
  resume_analyzed: "Analyzed your resume",
  jobs_searched: "Searched for jobs",
  roadmap_task_completed: "Completed a roadmap task",
  interview_completed: "Finished a mock interview",
  application_added: "Added a job application",
};

export interface ActivityRow {
  id: string;
  type: ActivityType;
  description: string | null;
  created_at: string;
}

/** Newest activity that is more meaningful than just signing in. Rows must be newest-first. */
export function pickLastMeaningful(rows: ActivityRow[]): ActivityRow | null {
  return rows.find((r) => r.type !== "signed_in") ?? null;
}

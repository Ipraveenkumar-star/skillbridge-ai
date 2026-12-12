export const APPLICATION_STATUSES = ["applied", "shortlisted", "interview", "selected", "rejected"] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const STATUS_TEXT: Record<ApplicationStatus, string> = {
  applied: "Applied",
  shortlisted: "Shortlisted",
  interview: "Interview",
  selected: "Selected",
  rejected: "Rejected",
};

export function countByStatus(rows: { status: string }[]): Record<ApplicationStatus, number> {
  const out = { applied: 0, shortlisted: 0, interview: 0, selected: 0, rejected: 0 };
  for (const r of rows) if (r.status in out) out[r.status as ApplicationStatus] += 1;
  return out;
}

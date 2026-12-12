export type ModuleStatus = "live" | "next" | "planned";

export const STATUS_LABEL: Record<ModuleStatus, string> = {
  live: "Available",
  next: "Building next",
  planned: "Planned",
};

export const MODULES: { name: string; blurb: string; status: ModuleStatus }[] = [
  { name: "Account and activity", blurb: "Sign in securely and pick up where you left off.", status: "live" },
  { name: "Student profile", blurb: "Education, skills and your target role in one place.", status: "next" },
  { name: "Resume analyzer", blurb: "AI feedback on strengths, gaps and what to fix.", status: "planned" },
  { name: "Job matching", blurb: "Real listings scored against your skills.", status: "planned" },
  { name: "Skill gap and roadmap", blurb: "A weekly learning plan to close the gaps.", status: "planned" },
  { name: "Mock interviews", blurb: "Practice questions with constructive AI feedback.", status: "planned" },
  { name: "Application tracker", blurb: "Every application and its status, organised.", status: "planned" },
];

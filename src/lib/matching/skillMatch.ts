/**
 * Job match score (documented in docs/ARCHITECTURE.md).
 * score = 100 * (sum of weights of required skills the user has) / (sum of all weights)
 * Required skills weigh 2, nice-to-have skills weigh 1. Skill names are normalised first.
 */
const ALIASES: Record<string, string> = {
  js: "javascript",
  ts: "typescript",
  "node.js": "nodejs",
  node: "nodejs",
  postgres: "postgresql",
  reactjs: "react",
  "react.js": "react",
};

export function normalizeSkill(skill: string): string {
  const s = skill.trim().toLowerCase();
  return ALIASES[s] ?? s;
}

export interface MatchResult {
  score: number;
  matched: string[];
  missingRequired: string[];
  missingOptional: string[];
}

export function matchSkills(
  userSkills: string[],
  required: string[],
  optional: string[] = [],
): MatchResult {
  const have = new Set(userSkills.map(normalizeSkill));
  const req = [...new Set(required.map(normalizeSkill))];
  const opt = [...new Set(optional.map(normalizeSkill))].filter((s) => !req.includes(s));

  const total = req.length * 2 + opt.length;
  if (total === 0) return { score: 0, matched: [], missingRequired: [], missingOptional: [] };

  const matchedReq = req.filter((s) => have.has(s));
  const matchedOpt = opt.filter((s) => have.has(s));
  const gained = matchedReq.length * 2 + matchedOpt.length;

  return {
    score: Math.round((gained / total) * 100),
    matched: [...matchedReq, ...matchedOpt],
    missingRequired: req.filter((s) => !have.has(s)),
    missingOptional: opt.filter((s) => !have.has(s)),
  };
}

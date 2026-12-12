import type { JobListing, JobProvider, JobSearchParams } from "./types";

/**
 * Adzuna API. Terms require showing "Jobs by Adzuna" attribution next to listings.
 * Docs: https://developer.adzuna.com/
 */
export class AdzunaProvider implements JobProvider {
  constructor(
    private readonly appId: string,
    private readonly appKey: string,
    private readonly country = "in",
  ) {}

  async search({ query, location, page = 1 }: JobSearchParams): Promise<JobListing[]> {
    const params = new URLSearchParams({
      app_id: this.appId,
      app_key: this.appKey,
      what: query,
      results_per_page: "20",
    });
    if (location) params.set("where", location);
    const url = `https://api.adzuna.com/v1/api/jobs/${this.country}/search/${page}?${params}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Adzuna request failed (${res.status})`);
    const data = await res.json();
    return (data.results ?? []).map((r: any): JobListing => ({
      id: String(r.id),
      title: r.title,
      company: r.company?.display_name ?? "Unknown",
      location: r.location?.display_name ?? "",
      description: r.description ?? "",
      applyUrl: r.redirect_url,
      source: "adzuna",
    }));
  }
}

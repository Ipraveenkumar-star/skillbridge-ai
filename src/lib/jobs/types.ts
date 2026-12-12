export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  applyUrl: string;
  source: "adzuna";
}

export interface JobSearchParams {
  query: string;
  location?: string;
  page?: number;
}

export interface JobProvider {
  search(params: JobSearchParams): Promise<JobListing[]>;
}

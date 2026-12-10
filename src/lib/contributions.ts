import snapshot from "../data/contributions.json" with { type: "json" };

export const githubUsername = "amrshaban2005";
export const excludedRepositories = new Set(["rezasi/go-interview-practice"]);
export const contributionQuery = `is:pr is:merged is:public author:${githubUsername} -user:${githubUsername} -repo:RezaSi/go-interview-practice`;

export interface Contribution {
  number: number;
  title: string;
  url: string;
  mergedAt: string;
}

export interface ContributionProject {
  repository: string;
  owner: string;
  name: string;
  url: string;
  description: string;
  contributions: Contribution[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

// Apply exclusions again locally, including to saved data. Never infer a merge
// from a closed PR: GitHub must supply a merged_at timestamp.
export function groupContributions(items: unknown[]): ContributionProject[] {
  const projects = new Map<string, ContributionProject>();
  for (const item of items) {
    if (!isRecord(item) || !isRecord(item.pull_request) || !isRecord(item.user)) continue;
    if (typeof item.user.login !== "string" || item.user.login.toLowerCase() !== githubUsername) continue;
    const mergedAt = item.pull_request.merged_at;
    if (typeof mergedAt !== "string" || !Number.isFinite(Date.parse(mergedAt))) continue;
    if (typeof item.repository_url !== "string" || typeof item.title !== "string") continue;
    if (typeof item.number !== "number" || !Number.isSafeInteger(item.number) || item.number <= 0) continue;
    const match = /^https:\/\/api\.github\.com\/repos\/([\w.-]+)\/([\w.-]+)$/.exec(item.repository_url);
    if (!match) continue;
    const [, owner, name] = match;
    const repository = `${owner}/${name}`;
    const key = repository.toLowerCase();
    if (owner.toLowerCase() === githubUsername || excludedRepositories.has(key)) continue;
    let project = projects.get(key);
    if (!project) {
      project = {
        repository, owner, name, url: `https://github.com/${repository}`,
        description: "",
        contributions: [],
      };
      projects.set(key, project);
    }
    if (project.contributions.some((pr) => pr.number === item.number)) continue;
    project.contributions.push({
      number: item.number, title: item.title,
      url: `${project.url}/pull/${item.number}`, mergedAt,
    });
  }
  for (const project of projects.values()) {
    project.contributions.sort((a, b) => Date.parse(b.mergedAt) - Date.parse(a.mergedAt));
  }
  return [...projects.values()].sort((a, b) =>
    Date.parse(b.contributions[0].mergedAt) - Date.parse(a.contributions[0].mergedAt)
  );
}

export const initialContributions = groupContributions(snapshot.items);

export function contributionPage(projects: ContributionProject[], requestedPage: number) {
  const pageCount = Math.max(1, Math.ceil(projects.length / 4));
  const page = Math.min(pageCount, Math.max(1, Math.trunc(requestedPage) || 1));
  return { page, pageCount, projects: projects.slice((page - 1) * 4, page * 4) };
}

// Extract plain introductory prose only. Remote Markdown is never inserted as HTML.
export function readmeDescription(markdown: string): string {
  const prose = markdown.replace(/```[\s\S]*?```/g, "").replace(/<!--[\s\S]*?-->/g, "");
  for (const paragraph of prose.split(/\n\s*\n/)) {
    if (/^\s*(?:#|!\[|\[!\[|<|\||>|[-*+]\s|\d+\.)/.test(paragraph)) continue;
    const text = paragraph.replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/<[^>]*>/g, "").replace(/[*_`]/g, "").replace(/\s+/g, " ").trim();
    if (!text) continue;
    return `${text.split(/\s+/).slice(0, 45).join(" ").replace(/[.…]+$/, "")}…`;
  }
  return "";
}

export async function enrichContributionProjects(projects: ContributionProject[], request: typeof fetch = fetch): Promise<ContributionProject[]> {
  return Promise.all(projects.map(async (project) => {
    try {
      const response = await request(`https://api.github.com/repos/${project.repository}/readme`, {
        headers: { Accept: "application/vnd.github.raw+json" },
        cache: "no-store", signal: AbortSignal.timeout(10000),
      });
      if (response.status === 404) return { ...project, description: "" };
      if (!response.ok) throw new Error(`GitHub repository request failed (${response.status})`);
      return { ...project, description: readmeDescription(await response.text()) };
    } catch {
      // Raw GitHub can still serve README content when the API is rate-limited.
      try {
        const raw = await request(`https://raw.githubusercontent.com/${project.repository}/HEAD/README.md`, {
          cache: "no-store", signal: AbortSignal.timeout(10000),
        });
        if (raw.ok) return { ...project, description: readmeDescription(await raw.text()) };
      } catch { /* A missing/unavailable README leaves the description empty. */ }
      return { ...project, description: "" };
    }
  }));
}

export async function fetchContributions(request: typeof fetch = fetch): Promise<unknown[]> {
  const items: unknown[] = [];
  for (let page = 1; page <= 10; page++) {
    const url = new URL("https://api.github.com/search/issues");
    url.search = new URLSearchParams({ q: contributionQuery, per_page: "100", page: String(page), sort: "updated", order: "desc" }).toString();
    const response = await request(url, {
      headers: { Accept: "application/vnd.github+json" },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`GitHub request failed (${response.status})`);
    const result: unknown = await response.json();
    if (!isRecord(result) || !Array.isArray(result.items) || typeof result.total_count !== "number") {
      throw new Error("Invalid GitHub response");
    }
    if (result.incomplete_results || result.total_count > 1000) {
      throw new Error("GitHub returned incomplete contribution results");
    }
    items.push(...result.items);
    if (items.length >= result.total_count) return items;
    if (result.items.length === 0) throw new Error("GitHub returned an incomplete page");
  }
  throw new Error("GitHub contribution pagination limit reached");
}

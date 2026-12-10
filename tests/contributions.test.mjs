import assert from "node:assert/strict";
import { test } from "node:test";
import { contributionPage, enrichContributionProjects, fetchContributions, groupContributions, initialContributions, readmeDescription } from "../src/lib/contributions.ts";

const item = (repo, number, merged = true) => ({
  number, title: `Contribution ${number}`, user: { login: "amrshaban2005" },
  repository_url: `https://api.github.com/repos/${repo}`,
  pull_request: { merged_at: merged ? "2026-12-10T10:00:00Z" : null },
});

test("pagination shows four projects, keeps the partial final page, and clamps after a refresh", () => {
  const projects = groupContributions(Array.from({ length: 9 }, (_, i) => item(`someone/project-${i}`, i + 1)));
  assert.deepEqual([1, 2, 3].map(page => contributionPage(projects, page).projects.length), [4, 4, 1]);
  const all = [1, 2, 3].flatMap(page => contributionPage(projects, page).projects.map(p => p.repository));
  assert.equal(new Set(all).size, 9);
  assert.equal(contributionPage(projects, 0).page, 1);
  assert.equal(contributionPage(projects.slice(0, 4), 3).page, 1);
  assert.deepEqual(contributionPage([], 5), { page: 1, pageCount: 1, projects: [] });
});

test("only merged PRs from other owners qualify; practice and duplicates are excluded", () => {
  const projects = groupContributions([
    item("someone/project", 1), item("someone/project", 1), item("someone/project", 2, false),
    item("someone/open-only", 3, false), item("AMRSHABAN2005/own", 4),
    item("RezaSi/go-interview-practice", 5), item("new-owner/new-project", 6),
    { ...item("someone/project", 7), user: { login: "another-user" } },
    { ...item("someone/project", 8), repository_url: "javascript:alert(1)" },
  ]);
  assert.equal(projects.length, 2);
  assert.deepEqual(projects.flatMap(p => p.contributions.map(pr => pr.number)), [1, 6]);
  assert.equal(projects[1].contributions[0].title, "Contribution 6");
  assert.equal(projects[1].url, "https://github.com/new-owner/new-project");
});

test("fallback snapshot contains four eligible projects and five merged contributions", () => {
  assert.equal(initialContributions.length, 4);
  assert.equal(initialContributions.reduce((sum, p) => sum + p.contributions.length, 0), 5);
  assert(initialContributions.every(p => p.contributions.every(pr => pr.mergedAt)));
  assert.equal(initialContributions[0].contributions[0].title, "fix(cors): allow OAuth discovery from browser clients");
});

test("live fetch paginates and bypasses cached HTTP responses on every invocation", async () => {
  const calls = [];
  const request = async (url, options) => {
    calls.push({ url, options });
    const page = Number(url.searchParams.get("page"));
    return Response.json({ total_count: 101, incomplete_results: false,
      items: page === 1 ? Array.from({ length: 100 }, (_, n) => item("someone/project", n + 1)) : [item("new-owner/new-project", 101)],
    });
  };
  assert.equal((await fetchContributions(request)).length, 101);
  await fetchContributions(request);
  assert.equal(calls.length, 4);
  assert(calls.every(({ options }) => options.cache === "no-store"));
  assert(calls[0].url.searchParams.get("q").includes("is:merged"));
});

test("rate limits and incomplete searches fail instead of replacing good data with partial results", async () => {
  await assert.rejects(fetchContributions(async () => new Response(null, { status: 403 })), /403/);
  await assert.rejects(fetchContributions(async () => Response.json({ items: [], total_count: 1, incomplete_results: true })), /incomplete/);
  await assert.rejects(fetchContributions(async () => Response.json({ items: [], total_count: 1001 })), /incomplete/);
  assert.deepEqual(await fetchContributions(async () => Response.json({ items: [], total_count: 0, incomplete_results: false })), []);
});

test("README descriptions skip badges and code but retain linked introductory prose", () => {
  const intro = readmeDescription('# Project\n\n[![Build](badge.svg)](https://example.com)\n\n[Project](https://example.com) is a **backend service** for building applications.\n\n## Install\n\n```sh\ninstall it\n```');
  assert.equal(intro, "Project is a backend service for building applications…");
  assert.equal(readmeDescription("# Project\n\nSimple backend service."), "Simple backend service…");
  const words = Array.from({ length: 60 }, (_, n) => `word${n}`);
  assert.equal(readmeDescription(words.join(" ")), words.slice(0, 45).join(" ") + "…");
  assert.equal(readmeDescription("# Title\n\n![Logo](logo.svg)\n\n```go\ncode\n```"), "");
});

test("repository enrichment uses README prose without fetching languages", async () => {
  const projects = groupContributions([item("someone/project", 1)]);
  const enriched = await enrichContributionProjects(projects, async url => {
    if (url.endsWith('/readme')) return new Response('# Project\n\nA backend service for creating web applications and managing their data.');
    throw new Error("Repository metadata should not be needed");
  });
  assert.match(enriched[0].description, /^A backend service/);
});

test("missing or unavailable README leaves descriptions empty without fetching metadata", async () => {
  const project = { ...initialContributions[0], description: 'Obsolete placeholder' };
  let requests = 0;
  const enriched = await enrichContributionProjects([project], async url => {
    requests++;
    assert(url.endsWith('/readme'));
    return new Response(null, { status: 404 });
  });
  assert.equal(requests, 1);
  assert.equal(enriched[0].description, '');
  const unavailable = await enrichContributionProjects([project], async () => new Response(null, { status: 403 }));
  assert.equal(unavailable[0].description, '');
  assert(initialContributions.every(project => project.description === ''));
});

test("README excerpt can load from raw GitHub when the API is rate limited", async () => {
  const result = await enrichContributionProjects([initialContributions[0]], async url => {
    if (url.startsWith('https://api.github.com/')) return new Response(null, { status: 403 });
    assert(url.startsWith('https://raw.githubusercontent.com/'));
    return new Response('# Project\n\nA backend service with authentication and audit logging.');
  });
  assert.equal(result[0].description, 'A backend service with authentication and audit logging…');
});

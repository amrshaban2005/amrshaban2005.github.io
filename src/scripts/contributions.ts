import { contributionPage, enrichContributionProjects, fetchContributions, groupContributions, initialContributions, type Contribution, type ContributionProject } from "../lib/contributions";

const section = document.getElementById("contributions");
if (section) {
  const grid = section.querySelector<HTMLElement>("[data-contribution-grid]")!;
  const status = section.querySelector<HTMLElement>("[data-contribution-status]")!;
  const cardTemplate = section.querySelector<HTMLTemplateElement>("#contribution-card-template")!;
  const prTemplate = section.querySelector<HTMLTemplateElement>("#contribution-pr-template")!;
  const previous = section.querySelector<HTMLButtonElement>("[data-previous-page]")!;
  const next = section.querySelector<HTMLButtonElement>("[data-next-page]")!;
  const dialog = section.querySelector<HTMLDialogElement>("[data-contribution-dialog]")!;
  const storageKey = "portfolio-merged-contributions-v1";
  let projects = initialContributions;
  let page = 1;
  let activeRepository = "";
  let previousOverflow = "";

  const prRow = (project: ContributionProject, pr: Contribution) => {
    const row = prTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement;
    const link = row.querySelector<HTMLAnchorElement>("[data-pr-link]")!;
    link.href = pr.url;
    link.textContent = `PR #${pr.number} ↗`;
    link.setAttribute("aria-label", `${project.repository} PR #${pr.number}: ${pr.title} (opens in a new tab)`);
    const title = row.querySelector<HTMLElement>("[data-pr-title]")!;
    title.textContent = pr.title;
    return row;
  };

  const fillDialog = (project: ContributionProject) => {
    dialog.querySelector("#contribution-dialog-title")!.textContent = project.name;
    dialog.querySelector("[data-dialog-count]")!.textContent = `${project.contributions.length} merged ${project.contributions.length === 1 ? "pull request" : "pull requests"}`;
    dialog.querySelector("[data-dialog-pr-list]")!.replaceChildren(...project.contributions.map(pr => prRow(project, pr)));
    dialog.querySelector<HTMLAnchorElement>("[data-dialog-repo-link]")!.href = project.url;
  };

  const openDialog = (project: ContributionProject) => {
    activeRepository = project.repository;
    fillDialog(project);
    previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
  };

  const render = (updatedProjects = projects) => {
    projects = updatedProjects;
    const current = contributionPage(projects, page);
    page = current.page;
    const cards = current.projects.map((project) => {
      const card = cardTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement;
      const setText = (selector: string, value: string) => { card.querySelector(selector)!.textContent = value; };
      setText("[data-name]", project.name);
      setText("[data-description]", project.description);
      card.querySelector<HTMLElement>("[data-description]")!.hidden = !project.description;
      card.querySelector<HTMLAnchorElement>("[data-repo-link]")!.href = project.url;
      setText("[data-count]", `${project.contributions.length} merged ${project.contributions.length === 1 ? "PR" : "PRs"}`);
      const date = card.querySelector<HTMLTimeElement>("[data-date]")!;
      date.dateTime = project.contributions[0].mergedAt;
      date.textContent = new Date(date.dateTime).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
      const view = card.querySelector<HTMLButtonElement>("[data-view-contributions]")!;
      view.disabled = false;
      view.dataset.repository = project.repository;
      view.setAttribute("aria-label", `View contributions to ${project.name}`);
      view.addEventListener("click", () => openDialog(project));
      return card;
    });
    grid.replaceChildren(...cards);
    section.querySelector("[data-project-total]")!.textContent = String(projects.length);
    section.querySelector("[data-pr-total]")!.textContent = String(projects.reduce((sum, project) => sum + project.contributions.length, 0));
    section.querySelector<HTMLElement>("[data-contribution-empty]")!.hidden = projects.length > 0;
    section.querySelector<HTMLElement>("[data-contribution-pagination]")!.hidden = projects.length === 0;
    section.querySelector("[data-page-label]")!.textContent = `Page ${page} of ${current.pageCount}`;
    previous.disabled = page === 1;
    next.disabled = page === current.pageCount;
    if (dialog.open) {
      const active = projects.find(project => project.repository === activeRepository);
      if (active) fillDialog(active);
      else dialog.close();
    }
  };

  const changePage = (offset: number) => {
    page += offset;
    render();
    grid.scrollIntoView({ block: "start", behavior: "instant" });
  };
  previous.addEventListener("click", () => changePage(-1));
  next.addEventListener("click", () => changePage(1));
  dialog.querySelector("[data-close-dialog]")!.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.documentElement.style.overflow = previousOverflow;
    const opener = [...grid.querySelectorAll<HTMLButtonElement>("[data-view-contributions]")].find(button => button.dataset.repository === activeRepository);
    opener?.focus({ preventScroll: true });
    activeRepository = "";
  });

  render();
  // Cache is only a fallback; every page load still makes a fresh API request.
  try {
    const cached: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "null");
    if (Array.isArray(cached)) render(groupContributions(cached));
  } catch { /* The prerendered snapshot also works when storage is disabled. */ }

  const refresh = async () => {
    status.hidden = true;
    status.textContent = "";
    try {
      const items = await fetchContributions();
      const fresh = groupContributions(items);
      render(fresh);
      render(await enrichContributionProjects(fresh));
      try { localStorage.setItem(storageKey, JSON.stringify(items)); } catch { /* Storage is optional. */ }
    } catch {
      status.textContent = "Showing saved contributions. GitHub is temporarily unavailable or rate-limited.";
      status.hidden = false;
    }
  };
  void refresh();
  window.addEventListener("pageshow", (event) => { if (event.persisted) void refresh(); });
}

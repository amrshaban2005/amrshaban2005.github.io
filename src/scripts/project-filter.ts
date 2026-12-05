const section = document.getElementById("projects");
if (section) {
  const filters = section.querySelector<HTMLElement>("[data-project-filters]");
  const buttons = section.querySelectorAll<HTMLButtonElement>("[data-project-filter]");
  const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-project-card]"));
  const empty = section.querySelector<HTMLElement>("[data-project-empty]");
  const count = section.querySelector<HTMLElement>("[data-project-count]");

  const filterProjects = (category: string) => {
    let visible = 0;
    for (const card of cards) {
      const categories: string[] = JSON.parse(card.dataset.categories ?? "[]");
      const matches = category === "All" || categories.includes(category);
      card.hidden = !matches;
      if (matches) visible++;
    }
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.projectFilter === category)));
    if (empty) empty.hidden = visible > 0;
    if (count) count.textContent = `${visible} ${visible === 1 ? "project" : "projects"}${category === "All" ? "" : ` in ${category}`}`;
  };

  buttons.forEach((button) => button.addEventListener("click", () => filterProjects(button.dataset.projectFilter ?? "All")));
  if (filters) filters.hidden = false;
}

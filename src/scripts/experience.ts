const root = document.querySelector<HTMLElement>("[data-experience]");
if (root) {
  const controls = root.querySelector<HTMLElement>("[data-experience-controls]");
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-experience-tab]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-experience-panel]"));
  const select = root.querySelector<HTMLSelectElement>("[data-experience-select]");

  const activate = (id: string) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.experienceTab === id;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.experiencePanel !== id;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", `experience-tab-${panel.dataset.experiencePanel}`);
      panel.tabIndex = 0;
    });
    if (select) select.value = id;
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab.dataset.experienceTab!));
    tab.addEventListener("keydown", (event) => {
      let next: number;
      if (event.key === "ArrowDown") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      activate(tabs[next].dataset.experienceTab!);
      tabs[next].focus();
    });
  });
  select?.addEventListener("change", () => activate(select.value));
  if (tabs.length > 0) activate(tabs[0].dataset.experienceTab!);
  root.dataset.ready = "true";
  if (controls) controls.hidden = false;
}

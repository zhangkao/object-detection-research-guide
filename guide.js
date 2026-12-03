const datasetBrowser = document.querySelector("[data-datasets]");
const tabs = Array.from(datasetBrowser.querySelectorAll(".dataset-tabs a"));
const panels = tabs.map(tab => document.querySelector(tab.hash));

function selectDataset(index, focus = false) {
  tabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[position].hidden = !selected;
  });
  if (focus) tabs[index].focus();
}

datasetBrowser.querySelector(".dataset-tabs").setAttribute("role", "tablist");
tabs.forEach((tab, index) => {
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panels[index].id);
  panels[index].setAttribute("role", "tabpanel");
  panels[index].setAttribute("aria-labelledby", tab.id);
  panels[index].tabIndex = 0;
  tab.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (location.hash !== tab.hash) history.replaceState(null, "", location.pathname + location.search + tab.hash);
    selectDataset(index, true);
  });
  tab.addEventListener("keydown", event => {
    const last = tabs.length - 1;
    const positions = { ArrowLeft: index === 0 ? last : index - 1, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    tabs[positions[event.key]].click();
  });
});

function applyDeepLink() {
  const index = tabs.findIndex(tab => tab.hash === location.hash);
  if (index !== -1) selectDataset(index);
  else if (!tabs.some(tab => tab.getAttribute("aria-selected") === "true")) selectDataset(0);
}
applyDeepLink();
window.addEventListener("hashchange", applyDeepLink);

document.querySelector("[data-switch]").addEventListener("click", event => {
  const link = event.currentTarget;
  link.hash = location.hash;
});

const toc = Array.from(document.querySelectorAll(".side a"));
function highlightChapter() {
  const byHash = location.hash.startsWith("#data-") ? "#datasets" : location.hash || "#workflow";
  toc.forEach(link => {
    if (link.hash === byHash) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
highlightChapter();
window.addEventListener("hashchange", highlightChapter);

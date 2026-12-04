// Tag filter for list pages (/news/, /projects/). Items carry data-tags="a b"; buttons carry data-tag.
// The active tag is kept in the URL hash (/news/#talks), so filtered views can be linked.
(() => {
  const buttons = [...document.querySelectorAll(".tag-filter-button")];
  const items = [...document.querySelectorAll("[data-tags]")];
  const empty = document.querySelector(".tag-filter-empty");
  if (!buttons.length) return;

  const tags = new Set(buttons.map((button) => button.dataset.tag));

  function apply(tag) {
    const active = tags.has(tag) ? tag : "all";
    let shown = 0;
    items.forEach((item) => {
      const match = active === "all" || item.dataset.tags.split(" ").includes(active);
      item.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.tag === active)));
    // Open a collapsed filter group (e.g. "filter by topic") when its tag is active, so the selection is visible
    buttons
      .find((button) => button.dataset.tag === active)
      ?.closest("details")
      ?.setAttribute("open", "");
    if (empty) empty.hidden = shown > 0;
  }

  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      const tag = button.dataset.tag;
      history.replaceState(null, "", tag === "all" ? location.pathname : `#${tag}`);
      apply(tag);
    })
  );
  window.addEventListener("hashchange", () => apply(decodeURIComponent(location.hash.slice(1))));

  apply(decodeURIComponent(location.hash.slice(1)));
})();

// Image zoom on project pages: about half the size of the default full-screen zoom, at full resolution.
// figure.liquid serves a scaled webp (480/800/1400 px) sized for the page; data-zoom-src makes medium-zoom load the
// original `src` instead. al_img_tools' zoom.js offers no options, so these images are taken over from it: this
// script runs first (all three are deferred), renames `data-zoomable` so zoom.js skips them, and sets up its own
// medium-zoom with a wide margin.
const zoomImages = document.querySelectorAll("img[data-zoomable]");
zoomImages.forEach((img) => {
  if (!img.dataset.zoomSrc) img.dataset.zoomSrc = img.getAttribute("src");
  img.removeAttribute("data-zoomable");
  img.setAttribute("data-zoomable-half", "");
});

document.addEventListener("DOMContentLoaded", () => {
  if (!zoomImages.length || typeof mediumZoom !== "function") return;

  // A margin of a quarter of the shorter screen side on every edge leaves about half the screen for the image.
  const margin = () => Math.round(Math.min(window.innerWidth, window.innerHeight) * 0.25);
  const zoom = mediumZoom("[data-zoomable-half]", {
    margin: margin(),
    // Same overlay as al_img_tools: theme background with alpha so the page stays faintly visible.
    background: `${getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color")}ee`,
  });
  window.addEventListener("resize", () => zoom.update({ margin: margin() }));
});

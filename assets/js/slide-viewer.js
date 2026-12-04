// Slide viewer for PDF decks (_includes/slide_viewer.liquid): one slide at a time on a canvas, rendered with PDF.js
// (assets/js/pdfjs/), which is only loaded once a viewer scrolls into view. The current deck and slide are kept
// in the URL hash (/teaching/course/#slides-week-3/5), so a specific slide can be linked.
(() => {
  // The include adds this script once per viewer; set everything up only once.
  if (window.slideViewerLoaded) return;
  window.slideViewerLoaded = true;

  const viewers = [...document.querySelectorAll(".slide-viewer")];
  if (!viewers.length) return;

  let pdfjs = null;
  function loadPdfjs(viewer) {
    pdfjs ||= import(viewer.dataset.lib).then((lib) => {
      lib.GlobalWorkerOptions.workerSrc = viewer.dataset.worker;
      return lib;
    });
    return pdfjs;
  }

  // "#slides-week-3/5" -> { slug: "week-3", page: 5 }
  function readHash() {
    const match = location.hash.match(/^#slides-([^/]+)(?:\/(\d+))?$/);
    return match ? { slug: decodeURIComponent(match[1]), page: Number(match[2]) || 1 } : null;
  }

  function setup(viewer) {
    const stage = viewer.querySelector(".slide-viewer-stage");
    const status = viewer.querySelector(".slide-viewer-status");
    const count = viewer.querySelector(".slide-viewer-count");
    const prev = viewer.querySelector(".slide-viewer-prev");
    const next = viewer.querySelector(".slide-viewer-next");
    const title = viewer.querySelector(".slide-viewer-title");
    const fullscreen = viewer.querySelector(".slide-viewer-fullscreen");
    const download = viewer.querySelector(".slide-viewer-download");
    const decks = [...viewer.querySelectorAll(".slide-viewer-deck")];

    let doc = null;
    let current = 1;
    let aspect = 16 / 9;
    let loadId = 0;
    let rendered = new Map(); // page number -> promise of a canvas, for the current size
    let renderedWidth = 0;
    let started = false;

    function showStatus(text) {
      status.textContent = text;
      status.hidden = !text;
    }

    // Canvas width in device pixels: the stage width, or its height times the slide shape when that is the limit
    // (full screen), capped so huge screens don't render enormous bitmaps.
    function targetWidth() {
      const width = Math.min(stage.clientWidth, stage.clientHeight * aspect || stage.clientWidth);
      return Math.round(width * Math.min(window.devicePixelRatio || 1, 2.5));
    }

    function render(number) {
      const width = targetWidth();
      if (width !== renderedWidth) {
        rendered = new Map();
        renderedWidth = width;
      }
      if (!rendered.has(number)) {
        const task = doc.getPage(number).then(async (page) => {
          const viewport = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width });
          const canvas = document.createElement("canvas");
          canvas.className = "slide-viewer-canvas";
          canvas.width = Math.round(viewport.width);
          canvas.height = Math.round(viewport.height);
          canvas.setAttribute("role", "img");
          canvas.setAttribute("aria-label", `Slide ${number} of ${doc.numPages}`);
          await page.render({ canvas, canvasContext: canvas.getContext("2d"), viewport }).promise;
          return canvas;
        });
        rendered.set(number, task);
        task.catch(() => rendered.delete(number));
      }
      return rendered.get(number);
    }

    async function show(number, { updateHash = true } = {}) {
      if (!doc) return;
      current = Math.min(Math.max(number, 1), doc.numPages);
      count.textContent = `${current} / ${doc.numPages}`;
      prev.disabled = current === 1;
      next.disabled = current === doc.numPages;
      if (updateHash) history.replaceState(null, "", `#slides-${stage.dataset.slug}/${current}`);

      const id = loadId;
      const shown = current;
      const canvas = await render(shown);
      if (id !== loadId || shown !== current) return; // a newer flip or deck switch won
      stage.querySelector(".slide-viewer-canvas")?.remove();
      stage.prepend(canvas);
      showStatus("");
      if (shown < doc.numPages) render(shown + 1); // next slide ready before it is asked for
    }

    async function open(page = 1, { updateHash = false } = {}) {
      started = true;
      const id = ++loadId;
      doc?.loadingTask.destroy(); // frees the previous deck (PDF.js documents are closed through their loading task)
      doc = null;
      rendered = new Map();
      stage.querySelector(".slide-viewer-canvas")?.remove();
      count.textContent = "– / –";
      prev.disabled = next.disabled = true;
      title.textContent = stage.dataset.name;
      download.href = stage.dataset.src;
      showStatus("Loading slides…");
      try {
        const lib = await loadPdfjs(viewer);
        const loaded = await lib.getDocument({
          url: stage.dataset.src,
          standardFontDataUrl: viewer.dataset.fonts,
          wasmUrl: viewer.dataset.wasm,
          isEvalSupported: false,
          enableXfa: false,
        }).promise;
        if (id !== loadId) return loaded.loadingTask.destroy();
        doc = loaded;
        const first = (await doc.getPage(1)).getViewport({ scale: 1 });
        aspect = first.width / first.height;
        stage.style.aspectRatio = `${first.width} / ${first.height}`;
        await show(page, { updateHash });
      } catch (error) {
        if (id === loadId) showStatus("The slides couldn't be shown here. Use “PDF ↓” to download them.");
      }
    }

    function selectDeck(button) {
      decks.forEach((deck) => deck.setAttribute("aria-pressed", String(deck === button)));
      Object.assign(stage.dataset, { src: button.dataset.src, name: button.dataset.name, slug: button.dataset.slug });
    }

    decks.forEach((button) =>
      button.addEventListener("click", () => {
        if (button.getAttribute("aria-pressed") === "true" && started) return;
        selectDeck(button);
        open(1, { updateHash: true });
      }),
    );
    prev.addEventListener("click", () => show(current - 1));
    next.addEventListener("click", () => show(current + 1));

    // Click the left third of the slide to go back, anywhere else to go forward
    stage.addEventListener("click", (event) => {
      const box = stage.getBoundingClientRect();
      show(event.clientX - box.left < box.width / 3 ? current - 1 : current + 1);
    });

    viewer.addEventListener("keydown", (event) => {
      const keys = { ArrowLeft: -1, PageUp: -1, ArrowRight: 1, PageDown: 1, " ": 1 };
      if (event.key === "Home") show(1);
      else if (event.key === "End" && doc) show(doc.numPages);
      else if (event.key in keys && !(event.key === " " && event.target !== stage)) show(current + keys[event.key]);
      else return;
      event.preventDefault();
    });

    let touchX = null;
    stage.addEventListener("touchstart", (event) => (touchX = event.touches[0].clientX), { passive: true });
    stage.addEventListener("touchend", (event) => {
      const dx = event.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
    });

    // Full screen where the browser supports it for elements (not on iPhone)
    if (document.fullscreenEnabled) {
      fullscreen.hidden = false;
      fullscreen.addEventListener("click", () =>
        document.fullscreenElement ? document.exitFullscreen() : viewer.requestFullscreen(),
      );
      document.addEventListener("fullscreenchange", () => {
        fullscreen.textContent = document.fullscreenElement === viewer ? "Exit full screen" : "Full screen";
        stage.focus();
      });
    }

    // Re-render sharply when the stage changes size (window resize, full screen)
    let resizeTimer;
    new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (doc && Math.abs(targetWidth() - renderedWidth) > 8) show(current, { updateHash: false });
      }, 150);
    }).observe(stage);

    // A linked deck/slide opens straight away; otherwise load when the viewer comes near the screen
    const linked = readHash();
    const linkedDeck = linked && decks.find((deck) => deck.dataset.slug === linked.slug);
    if (linkedDeck || (linked && stage.dataset.slug === linked.slug)) {
      if (linkedDeck) selectDeck(linkedDeck);
      open(linked.page);
      viewer.scrollIntoView({ block: "center" });
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        if (!started) open();
      },
      { rootMargin: "300px" },
    );
    observer.observe(viewer);
  }

  viewers.forEach(setup);
})();

# t-kramer.github.io

Personal academic website of Tobias Kramer: <https://t-kramer.github.io>

Built with [Jekyll](https://jekyllrb.com/) and the [al-folio](https://github.com/alshedivat/al-folio) v1.2 starter.
Layouts, includes and styles mostly come from versioned gems (`al_folio_core` and friends); this repository
holds the content, configuration and a few local overrides. al-folio's own documentation is in [`docs/`](docs/).

---

## Quick start

```bash
bundle install                          # once, or after the Gemfile changes (gems go to vendor/bundle)
bundle exec jekyll serve --livereload   # http://localhost:4000, rebuilds and reloads on save
```

- Changes to `_config.yml` are **not** picked up live: stop the server (`Ctrl+C`) and start it again.
- `bundle exec jekyll build` builds once into `_site/` (useful to check for errors).

## Where things live

| Page / element                      | Edit                                                                                      |
| ----------------------------------- | ----------------------------------------------------------------------------------------- |
| Home page text, highlight card      | `_pages/about.md`                                                                         |
| Home page sections (on/off, counts) | front matter of `_pages/about.md`                                                         |
| News                                | `_news/*.md`                                                                              |
| Publications                        | `_bibliography/papers.bib`                                                                |
| Venue badges (B&E, E&B, …)          | `_data/venues.yml`                                                                        |
| Projects                            | `_projects/*.md` (list page: `_pages/projects.html`)                                      |
| Teaching                            | `_teachings/*.md`, PDFs in `assets/pdf/teaching/`                                         |
| Social icons                        | `_data/socials.yml`                                                                       |
| Name, site description, fonts URL   | `_config.yml`                                                                             |
| Colours, fonts, spacing             | `_sass/_custom.scss` (variables at the top)                                               |
| Images                              | `assets/img/` (`projects/`, `publication_preview/`, `prof_pic.jpg`)                       |

---

## How to add content

### News

Create `_news/YYYY-MM-DD-short-name.md`:

```markdown
---
layout: post
date: 2026-11-01
inline: true
tags: [publications]
---

Our paper on **ankle draft** is out in _Building and Environment_. [Read it here](https://doi.org/...).
```

- The file name and `date` decide the order (newest first). Dates are shown as **month + year**, so the day only matters for ordering.
- `inline: true` shows the text directly in the news list. For a longer post, set `inline: false`, add a `title:` and write the post below the front matter; the list then links to it.
- The home page shows the 5 newest items (`announcements.limit` in `_pages/about.md`); `/news/` shows all.
- Emoji shortcodes like `:tada:` work.
- `tags:` labels the item and powers the filter buttons on `/news/`. Buttons are created automatically for every
  tag in use, so a new tag needs no other change. Current tags: `announcements`, `awards`, `publications`, `talks`,
  `teaching` (an item can have several, e.g. `[talks, teaching]`). Stick to these plural, lowercase names to
  avoid near-duplicates like `talk` / `talks`.
- Filtered views can be linked directly: `/news/#talks` lists only talks. The filter script is
  `assets/js/tag-filter.js` (shared with the projects page).

### Publications

Add a BibTeX entry to `_bibliography/papers.bib`. Entries are grouped by `year` and ordered as in the file
within a year, so put new entries at the top.

```bibtex
@article{kramer2026example,
  abbr        = {B&E},                 % badge on the left; add a link/colour for it in _data/venues.yml
  bibtex_show = {true},                % shows the "Bib" button
  title       = {Paper title},
  author      = {Kramer, T. and Schiavon, S.},
  journal     = {Building and Environment},   % or booktitle = {...} for @inproceedings
  volume      = {305},
  pages       = {115108},
  year        = {2026},
  doi         = {10.1016/j.buildenv.2026.115108},   % bare DOI, not a URL
  abstract    = {...},                 % shows the "Abs" button
  html        = {https://...},         % "HTML" button (publisher page, eprint, docs)
  code        = {https://github.com/...},           % "Code" button
  pdf         = {paper.pdf},           % file in assets/pdf/  → "PDF" button
  preview     = {paper.png},           % thumbnail from assets/img/publication_preview/
  note        = {Submitted},           % extra line under the venue, e.g. Submitted / Accepted
  selected    = {true}                 % show on the home page under "selected publications"
}
```

- Your name is underlined automatically when it matches `scholar.last_name` / `first_name` in `_config.yml`
  (`Kramer`, `Tobias` / `T.`). Long author lists collapse to "and N more authors"; use `and others` at the end for
  truncated lists.
- Escape `%` and `&` in BibTeX text as `\%` and `\&`; protect capitalisation with braces, e.g. `{Brisbane}`.
- Keep **three** entries `selected = {true}` so the home page stays tidy.
- Preview images: PNG/JPG, about 1200 px wide; responsive WebP versions are generated at build time.

### Projects

One Markdown file per project in `_projects/`. The front matter drives the list on `/projects/`, the project
page's facts column (layout `_layouts/project.liquid`, applied automatically) and the home page:

```yaml
---
title: Berkeley Decarb Tool
description: One sentence shown in the lists.                       # required
importance: 1                  # order on /projects/ (lower = higher up); keep numbers unique
featured: true                 # show on the home page (top 3 by importance)
img: assets/img/projects/example.png   # cover on /projects/ and the home page; 16:9 works best (optional)
img_style: logo                # optional: show `img` as a logo (narrow, no frame), e.g. a tool logo
role: Lead Developer           # one of the four roles below
period: Since 2026             # free text, e.g. "2025 – 2026"
status: ongoing                # ongoing | completed: label in the meta line, filter on /projects/
topics: [thermal-comfort, open-source]  # slugs from _data/project_topics.yml: labels + filter
collaborators: Paul Raftery (PI), Center for the Built Environment, UC Berkeley
funder: CALNext                # funder name only; no amounts
contributions:                 # bullet list on the project page
  - Implemented the core calculation engine
links:                         # buttons on /projects/ and links on the project page
  - name: Online tool
    url: https://decarb.cbe.berkeley.edu
redirect: https://...          # optional: skip the project page and link straight out (e.g. a GitHub repo)
---

Longer write-up in Markdown. Images:

{% include figure.liquid path="assets/img/projects/example.png" title="..." class="img-fluid rounded z-depth-1" %}
<div class="caption">Caption text.</div>
```

- Everything except `title`, `description` and `importance` is optional; empty fields are simply not shown.
- The home page "projects" section shows `featured: true` projects, up to `latest_projects.limit` (3) in
  `_pages/about.md`.
- `role` is one of four values (title case), defined in `_data/project_roles.yml`. `jekyll build` prints a
  warning for anything else. Put details of what you did in `contributions`, e.g. "Co-investigator on the grant".

  | Role                | Use when you…                                                          |
  | ------------------- | ---------------------------------------------------------------------- |
  | **Lead Researcher** | led the study (design, data collection, analysis), usually first author |
  | **Lead Developer**  | led building the tool, software or hardware                            |
  | **Collaborator**    | are in the core team and shape the direction (co-investigator, co-lead) |
  | **Contributor**     | delivered a defined part of a project led by others                     |

- `status` is `ongoing` or `completed`. It shows as a small label after the meta line and on the project page,
  and drives the filter buttons on `/projects/` (`/projects/#ongoing` links to the filtered list). Remember to
  switch it to `completed` when a project wraps up.
- `img` is the project's cover: one image, shown in a 16:9 frame at 40% of the entry width on `/projects/` and as the
  home-page thumbnail. It is never cropped: other shapes get empty space at the edges, so 16:9 fills the frame
  best. Choose something that reads at thumbnail size. Images inside the
  write-up (`figure.liquid` above) are separate: full width, uncropped, with captions. The same file can be both.
  Projects without `img` show text only.
- For a logo (usually a transparent PNG), add `img_style: logo`: the cover then takes 30% of the entry width
  instead of 40%, centred vertically, with no frame and its own shape. In the write-up, use `class="img-fluid project-logo"` instead
  of `class="img-fluid rounded z-depth-1"` in `figure.liquid`: no shadow or rounding, at most 240 px wide, centred.
- `topics` is a list of slugs from `_data/project_topics.yml` (`slug` in front matter, `name` shown as the
  label). `jekyll build` prints a warning for anything else; add new topics to the yml first. Topics show as
  a small grey line on `/projects/` entries and as labels on the project page, and each used topic gets a link
  under the "filter by topic" toggle below the status buttons (`/projects/#thermal-comfort` links to the filtered
  list). Order follows the yml.
- When a project produces a paper, also add it to `papers.bib` and link it under `links:`.

### Teaching

One Markdown file per course in `_teachings/`, which becomes its own page at `/teaching/<file-name>/` (layout
`_layouts/teaching.liquid`, applied automatically). `/teaching/` lists all courses by `importance`; the first two
appear on the home page (`teaching.limit` in `_pages/about.md`).

```yaml
---
title: Advanced Building Science
description: >                         # short text for the lists (required)
  A few sentences about the course and your role.
importance: 2                          # order in the lists (lower = higher up); newest course first
code: DAN104                           # optional
level: Master of Architecture          # optional
institution: Queensland University of Technology (QUT)
location: Brisbane, Australia
period: 2021 – 2023
role: Lecturer
course_url: https://...                # optional: official course page, shown as "Course page" (not `url`, see below)
materials:                             # optional: shown under "Materials" on the course page
  - name: Week 3 – Passive design
    type: slides                       # PDF in the slide viewer
    file: assets/pdf/teaching/dan104/week-03-passive-design.pdf
  - name: Lab 2 – Energy simulation
    type: handout                      # PDF link with a download link next to it
    file: assets/pdf/teaching/dan104/lab-02.pdf
    description: Optional line under the link.
  - name: Workshop notebook
    type: notebook                     # Jupyter notebook exported to HTML: scrollable preview with outputs
    file: assets/jupyter/workshop.html
    source: https://github.com/.../workshop.ipynb   # optional: "source (.ipynb)" link
  - name: Python basics
    type: notebook                     # or a marimo notebook: embedded and runnable in the browser
    url: https://marimo.app/l/abc123
  - name: Lecture recording
    type: link                         # button
    url: https://...
---

Longer write-up in Markdown (what the course covers, how it was taught, your role).
```

- The facts column (role, period, level, code, institution, course page) works like on project pages.
- **Use `course_url`, not `url`**, for the official course page: `url` is the page's own address in Jekyll, and a
  `url:` in the front matter is silently ignored.
- Put PDFs in `assets/pdf/teaching/<course>/`. Keep them small: compress big decks before committing (e.g.
  "Reduce File Size" in Preview, or `gs -sDEVICE=pdfwrite -dPDFSETTINGS=/ebook -o out.pdf in.pdf`); GitHub rejects
  files over 100 MB and large files make the page slow. Check that you may share the material publicly (slides
  owned by a university, third-party images).
- **Slides** open in a click-through viewer (one slide at a time; ←/→ keys, swipe, or click the slide; full
  screen; "PDF ↓" downloads). With several decks, buttons above the viewer switch between them. The viewer loads
  only when scrolled to, and the address keeps the deck and slide, so a link like
  `/teaching/advanced-building-science/#slides-week-3-passive-design/12` opens slide 12 of that deck. Slides must
  be PDFs in the repo (`file`), not links to other sites. The viewer also works on its own in any page or post:
  `{% include slide_viewer.liquid file="assets/pdf/teaching/dan104/week-03.pdf" title="Week 3" %}`.
- **Jupyter notebooks** are shown read-only, with their saved outputs (run all cells and save before exporting).
  Export with `bin/export-notebook path/to/notebook.ipynb assets/jupyter/<name>.html` (needs `jupyter-nbconvert`)
  and use that path as `file`; link the original `.ipynb` (e.g. on GitHub) as `source`. Re-run the export when the
  notebook changes. The export embeds images and drops all scripts, so it loads nothing from other sites.
  Don't put `.ipynb` files in the site itself: the jekyll-jupyter-notebook plugin would then convert them at build
  time, which needs the `jupyter` command (missing on this Mac, so local builds would fail).
- **marimo notebooks** use the al_marimo plugin: publish the notebook on [marimo.app](https://marimo.app) (or export
  it with `marimo export html-wasm`) and use that link as `url`. The page switches marimo on by itself.
- `jekyll build` prints a warning for an unknown `type`, a missing `file`/`url`, or a `file` that doesn't exist
  (`_plugins/teaching_check.rb`).
- PDF.js (the library behind the viewer) is vendored in `assets/js/pdfjs/`; see `VERSION.md` there to update it.

### Highlight card (home page)

The boxed card between the bio paragraphs is plain HTML in `_pages/about.md` (`<aside class="highlight-card">`).
Change the heading, paragraphs and link, or delete the block to remove it. Styling: `.highlight-card` in
`_sass/_custom.scss`.

### Home page sections

Front matter of `_pages/about.md`:

| Key                                    | Effect                                                |
| -------------------------------------- | ----------------------------------------------------- |
| `announcements.enabled` / `.limit`     | news section and number of items                      |
| `selected_papers`                      | publications with `selected = {true}`                 |
| `latest_projects.enabled` / `.limit`   | projects with `featured: true`                        |
| `teaching.enabled` / `.limit`          | courses with the lowest `importance` in `_teachings/` |
| `social`                               | icons at the bottom                                   |
| `occupants`                            | pixel occupants in the margins (currently `false`)    |
| `subtitle`                             | the line under your name                              |

The profile photo is `assets/img/prof_pic.jpg` (keep it around 1200 px tall; it is shown about 150 px wide).

### Social links

`_data/socials.yml` (email, GitHub, LinkedIn, ORCID, Google Scholar, RSS). Supported keys are listed in the
[jekyll-socials](https://github.com/al-org-dev/jekyll-socials) plugin.

---

## Styling

All site-specific styling is in `_sass/_custom.scss`, loaded by the overridden `assets/css/main.scss`.
The variables at the top control most of the look:

- `--title-font` (name: Space Grotesk), `--heading-font` (Newsreader), `--body-font` (Inter), `--mono-font`
  (JetBrains Mono). Fonts are loaded from Google Fonts via `third_party_libraries.google_fonts.url.fonts` in
  `_config.yml`; change both together.
- Light and dark palettes: `:root { … }` and `html[data-theme="dark"] { … }` (`--global-heading-color`,
  `--global-link-color`, `--global-bg-color`, …).
- The drafting grid: `--site-grid` and the `body { background-image … }` rule.

## Local overrides of gem files

These files replace their counterparts in the `al_folio_core` gem:

| File                              | Why                                                              |
| --------------------------------- | ---------------------------------------------------------------- |
| `_layouts/about.liquid`           | `about-page` class, projects/teaching sections, occupants        |
| `assets/css/main.scss`            | loads `_sass/_custom.scss`                                       |
| `_includes/news.liquid`           | month + year dates, tag labels, tag filter on `/news/`           |

Site-only files (no gem counterpart): `_layouts/project.liquid`, `_includes/latest_projects.liquid`,
`_includes/project_meta.liquid`, `_includes/project_topics.liquid`, `_includes/teaching.liquid`,
`_sass/_custom.scss`, `assets/js/tag-filter.js`, `assets/js/thermal-occupants.js`, `assets/js/zoom-full-res.js`,
`_data/project_roles.yml`, `_data/project_topics.yml`, `_plugins/project_role_check.rb`,
`_plugins/project_topic_check.rb`.

After `bundle update`, check whether the upstream versions of the overridden files changed:

```bash
bundle exec al-folio upgrade overrides audit        # lists stale overrides
bundle exec al-folio upgrade overrides diff <path>  # compare with upstream
bundle exec al-folio upgrade overrides accept <path>  # after reviewing/merging, record it in .al-folio-overrides.yml
```

## Deploying

Push to `master`. The **Deploy site** GitHub Action (`.github/workflows/deploy.yml`) builds the site and publishes
it to the `gh-pages` branch, which GitHub Pages serves at <https://t-kramer.github.io>.

### Before pushing

1. `bundle exec jekyll build` runs without errors.
2. Click through the pages you changed locally (`jekyll serve`), in light and dark mode.
3. New images are in `assets/img/…` and referenced with the right path.
4. No private details: no funding amounts, no unpublished results you don't want public.

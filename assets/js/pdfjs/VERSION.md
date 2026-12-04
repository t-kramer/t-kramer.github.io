# Vendored PDF.js

Used by `assets/js/slide-viewer.js` (slide viewer on teaching pages). Only loaded on pages that show slides.

- Package: [`pdfjs-dist`](https://www.npmjs.com/package/pdfjs-dist) 6.5.438 (Apache-2.0, see `LICENSE`)
- Tarball integrity (npm): `sha512-vg8Pw1x+AFKy4AMDvhuWl5cOYV8d698UoEANoFFhc79hqXDnZQqnOXoxw3HG907WHOg1JYOvLhP756boddFxpA==`
- sha256 `pdf.min.mjs`: `522ad2c83bc8a0010e7f0cc60d0892b77c8d2bf2c9702dc12288311d94270f42`
- sha256 `pdf.worker.min.mjs`: `b4c8353ded0d88d2e2009574a29eb4e0c3ff7e942ecdf51ef5f71566a9667f31`

Copied from the package: `legacy/build/pdf.min.mjs`, `legacy/build/pdf.worker.min.mjs`, `standard_fonts/` (fonts for
PDFs that don't embed them) and `wasm/{openjpeg,qcms_bg,jbig2}.wasm` (JPEG 2000, colour profiles, scanned pages) with
their licences. Left out: CJK `cmaps/`, the scripting engine, and the `*_nowasm_fallback.js` files.

The **legacy** build on purpose: the standard build of PDF.js 6 needs very recent browsers (it fails in Chromium 131,
from late 2024, on `Uint8Array.prototype.toHex`), so it would leave visitors on slightly older browsers with an error.

The files are `.mjs` on purpose: jekyll-terser only re-minifies `*.js`, and purgecss only scans `*.js` for class names.
The folder is not called `vendor/` because `.gitignore` ignores every folder with that name.

To update: download the new `pdfjs-dist` tarball from the npm registry, check its integrity against
`https://registry.npmjs.org/pdfjs-dist/<version>`, copy the same files over, and update the hashes above.

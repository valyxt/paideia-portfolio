# Export validation

## Checks completed

- Parsed all 12 HTML pages and checked every local image, stylesheet, script, document link and linked fragment against exact filesystem names.
- Checked relative URL resolution for both a project-repository prefix and a custom-domain root.
- Confirmed ten archive cards, the journey overview and the five permitted full PDFs.
- Checked JavaScript syntax with Node's syntax checker, without installing packages. Executed the filter code in a small DOM simulation: all four categories, the All reset, pressed states and screen-reader result announcements passed.
- Checked CSS syntax structure, all local font references, responsive breakpoint rules and the viewport declarations.
- Confirmed no external runtime URLs, font-service imports, ChatGPT APIs, remote image URLs, custom-domain configuration or root-absolute asset links.
- Checked the exact public PDF allowlist. The confidential student-letter presentation and funding report are absent. Their approved first-page representations are JPEG rasters only; the report thumbnail is only 70 pixels on its longest edge.
- Removed EXIF, IPTC and JPEG comment segments from the distributed photographs.
- Included original SIL Open Font License notices alongside all distributed font files.
- Packaged the standalone site with index.html at ZIP root. No generator, Node application, build script, package manifest, hosting credentials or development files are included.

## Limits

This session could not launch a local HTTP server because the execution environment denied the socket operation. The integrated browser also refused local file URLs. Consequently, an independent browser render, visual mobile review, live HTTP checks and PDF-opening behaviour have **not** been verified. The responsive styles have been inspected, not browser-tested. These limits do not introduce a runtime dependency, but visual acceptance testing remains necessary.

The repository and DNS have not been configured and the export has not been published to GitHub Pages. Follow README.md, then check the published site at phone, tablet and desktop widths. Test the category filters, keyboard focus, every navigation link, the original PDFs and both local font styles. Test a page directly by its URL as well as through the homepage.

The optional external Book Haven project link has not been checked for current availability. The portfolio itself does not depend on it.

## Review revision

The original image conversion produced black rasters for three iPhone photographs. Those files were rebuilt from the originals using libjpeg, preserving orientation, and each corrected image was visually inspected. A malformed fragment left from the earlier remote font import was removed from the stylesheet. The journey overview now matches the original two-column arrangement; completion badges and decorative notebook captions are removed. The GIC cover uses only the non-clickable funding-report raster. The revised browser layout itself still requires visual acceptance testing.

## Free font implementation

Headings now use original Cormorant Light and Light Italic files. Font name-table metadata confirms the family, original copyright and SIL Open Font License. Both distributed TTFs are byte-for-byte copies of those licensed originals. Manrope body styling remains unchanged. The font files and licence are bundled locally; no paid licence, subscription, download on first visit or external font service is required.

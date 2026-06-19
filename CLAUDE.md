# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this repo is

Figma-to-code work for the `boran1` design. The deliverable lives in
[`boran-home/`](boran-home/): a static, dependency-free HTML/CSS/JS
implementation of a single mobile home screen (402 × 874 px). No build step,
no framework, no package manager.

See [`boran-home/README.md`](boran-home/README.md) for the full project writeup.

## Source of truth

- **Figma file:** `boran1` — fileKey `5QZQhpJVnOdXbb9imC2ECL`
- **Frame:** node `129:630` (402 × 874)
- When changing visuals, treat the Figma frame as authoritative. Pull current
  values with the Figma MCP tools (`get_design_context`, `get_screenshot`,
  `get_variable_defs`) rather than guessing.

## Running & verifying

Serve over HTTP — do **not** rely on `file://` (it blocks fonts/assets, and the
Playwright MCP browser refuses the `file:` protocol):

```bash
cd boran-home && python3 -m http.server 8000   # then open http://localhost:8000
```

To verify a change visually, serve it and screenshot with the Playwright MCP
browser, then compare against the Figma screenshot. Clean up any generated
screenshots and `.playwright-mcp/` scratch folders afterward — they are not
committed.

## Conventions & gotchas

- **Fixed layout, not responsive.** The `.phone` frame is a fixed 402 × 874 box.
  Keep it that way unless explicitly asked to make it responsive.
- **Absolute positioning against the frame.** Elements use the design's exact
  pixel coordinates relative to `.phone`. Profile elements (hero, avatar, name,
  greeting, stats) must stay **siblings** of `.profile-card`, never nested inside
  it — nesting reintroduces the card's `top` offset and shifts everything down.
- **Colors** are CSS custom properties at the top of [`boran-home/styles.css`](boran-home/styles.css);
  reuse the tokens instead of hardcoding hex values.
- **Icons** are inline SVGs (Feather-style), not exported image assets.
- **Images** that need cropping (avatar circle, car banner) are reproduced via a
  sized `overflow: hidden` container + offset `<img>`, mirroring the Figma mask —
  do not re-crop the source files.
- **Assets** live in `boran-home/assets/`; they were exported from Figma.

## Code style

Match the existing files: vanilla HTML/CSS/JS, 2-space indent, semantic markup,
comments only where intent isn't obvious. No dependencies — keep it that way
unless the user asks to introduce a framework or tooling.

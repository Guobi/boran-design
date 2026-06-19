# Boran — Home Screen

A static, single-screen mobile UI built from a Figma design. It is a faithful,
hand-translated HTML/CSS/JS implementation of the `boran1` Figma frame — no build
step, no framework, no dependencies.

![Home screen](assets/car-hero.png)

> Mobile home screen for a learning app: a car-themed profile header, study stats,
> three navigation cards (My Learning, My Teaching, Learning Partners), and a
> bottom tab bar.

## Source design

- **Figma file:** `boran1` (`5QZQhpJVnOdXbb9imC2ECL`)
- **Frame:** `Frame 32` (node `129:630`), 402 × 874 px
- The implementation mirrors the design's exact colors, fonts, and absolute
  coordinates.

## Project structure

```
boran-home/
├── index.html      # Markup for the home screen
├── styles.css      # All styling (colors, layout, positions, interactions)
├── script.js       # Light interactivity (tab switching, click handlers)
├── assets/         # Images exported from Figma
│   ├── car-hero.png    # Maserati concept "design sheet" used as the banner
│   ├── avatar.png      # Profile photo (clipped to a circle in CSS)
│   ├── cat-stretch.png # Cat illustration on the "My Learning" card
│   └── cat-walk.png    # Cat illustration on the "My Teaching" card
└── README.md
```

## How to run

The page references images and a web font, so serve it over HTTP rather than
opening `index.html` directly from disk (the `file://` protocol blocks some
resources):

```bash
cd boran-home
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static server works (`npx serve`, VS Code Live Server, etc.).

## Implementation notes

These choices were made to match the design 1:1:

- **Fixed 402 px frame.** The `.phone` container is a fixed 402 × 874 px box,
  centered on a neutral page background. It is **not** responsive by design.
- **Absolute positioning.** The Figma layout is absolutely positioned, so each
  element is placed against the phone frame using the design's exact coordinates.
  All profile elements (hero, avatar, name, greeting, stats) are **siblings** of
  the card background — not nested inside it — so their coordinates stay relative
  to the frame.
- **Avatar circle.** The avatar is the full source photo scaled and offset inside
  a 137 px circular container (`overflow: hidden`), reproducing the Figma mask
  exactly rather than re-cropping the image file.
- **Car banner.** The source image is a tall portfolio "design sheet"; the banner
  shows only its top strip via a fixed-height container with `overflow: hidden`.
- **Icons** (tab bar + card arrows) are inline SVGs (Feather-style), not exported
  assets, so they stay crisp and recolorable.
- **Font:** Inter (loaded from Google Fonts), matching the design's `Inter Bold`.

### Color tokens

Defined as CSS custom properties in [`styles.css`](styles.css):

| Token            | Value     | Used for                         |
| ---------------- | --------- | -------------------------------- |
| `--bg-cream`     | `#fff9e6` | Phone background                 |
| `--card-beige`   | `#d8c8ba` | Profile + navigation card faces  |
| `--shadow-gray`  | `#a8a6a4` | Card depth/shadow layer          |
| `--shadow-warm`  | `#b3a497` | "Learning Partners" shadow layer |
| `--tabbar`       | `#f2dbb5` | Bottom tab bar background         |
| `--btn-face`     | `#634b35` | Tab button face                  |
| `--btn-shadow`   | `#31261c` | Tab button drop edge             |

## Interactivity

Defined in [`script.js`](script.js):

- **Tab bar** — clicking a tab moves the active highlight to it.
- **Navigation cards** — hover/press feedback; clicking logs the target route.

Both handlers currently `console.log` the selection and include comments showing
where to wire real navigation (e.g. `location.hash`).

## Possible next steps

- Make the layout responsive (fill a phone viewport / adapt on desktop).
- Build out the destination screens and wire up real navigation.
- Extract repeated card markup into a reusable component if moving to a framework.

# Design System

Source of truth for the visual identity. All values live in `css/tokens.css`.

## Colour (four primaries)

| Token | Hex | Use |
|---|---|---|
| `--teal` | `#0F3D3E` | Headings, dark panels, footer, outline buttons |
| `--sand` | `#F7F1E8` | Page background, cards on white sections |
| `--marigold` | `#F2A93B` | Primary buttons, accents, stat numbers |
| `--ink` | `#1E2A2A` | Body text, text on marigold |

Supporting tones: `--white` (alternate sections, cards), `--teal-soft` (tags, progress track), `--marigold-dark` (button hover), `--muted` (secondary text), `--error` (invalid fields).

Rules: marigold is never used as text on light backgrounds (low contrast). Dark sections use white text with marigold eyebrows and numbers.

## Typography

| Role | Font | Size |
|---|---|---|
| Headings | Fraunces 600 | H1 `--h1` (2.5 to 4.5rem), H2 `--h2` (1.9 to 3rem), H3 `--h3` (1.25rem) |
| Body | Inter 400, 500, 600 | 1rem, line height 1.65 |
| Eyebrow | Inter 600 uppercase | 0.875rem, letter spacing 0.12em |
| Lead text | Inter 400 | 1.125rem, `--muted` |

## Spacing and layout

- Scale: `--space-1` to `--space-8` (0.25rem to 6rem).
- Section padding: `--section-space` (4 to 7rem, fluid).
- Container: 1200px maximum with a fluid gutter (`--gutter`).
- Section background order: sand, white, sand, teal, sand, white, sand, white, sand, teal footer.

## Shape and motion

- Radii: `--radius-sm` 12px (inputs, accordion), `--radius` 20px (cards), `--radius-lg` 36px (images, hero overlap), pill (buttons).
- One soft shadow, used on card hover only.
- Motion: 0.25s hover transitions, one fade-up reveal per section. Both disabled under `prefers-reduced-motion`.

## Components

| Component | Class | Notes |
|---|---|---|
| Buttons | `.btn` + `.btn-primary`, `.btn-outline`, `.btn-light` | Pill shape, lift 2px on hover |
| Header | `.site-header` | Sticky, sand background, Donate Now inside the nav |
| Card | `.card`, `.card--media` | White on sand sections, sand on white sections |
| Icon | `.icon-circle` | Teal circle, marigold line icon |
| Grid | `.grid--3`, `.grid--4` | 3 or 4 columns, 2 on tablet, 1 on mobile |
| Accordion | `.accordion` | Native `details` elements, one open at a time |
| Form | `.form` | Visible labels, native validation, error border |
| Footer | `.site-footer` | Four columns, collapses to 2 then 1 |

## Responsive breakpoints

| Width | Behaviour |
|---|---|
| 1000px and below | 3 and 4 column grids become 2 columns |
| 900px and below | Navigation becomes a Menu button; split layouts stack; footer 2 columns |
| 800px and below | Stats become 2 columns |
| 640px and below | Grids become 1 column |

## Image ratios

| Use | Ratio |
|---|---|
| Hero | 16:9 (home), 16:7 (impact), cropped with `object-fit: cover` |
| About | 4:5 portrait |
| Cards | 4:3 |
| Impact rows | 3:2 |

## Accessibility

- Body text meets WCAG AA contrast on every background.
- Visible keyboard focus on all controls (teal on light, marigold on dark).
- Skip link, semantic landmarks, one H1 per page, labelled form fields, `aria-expanded` on the menu button.
- Decorative images use empty `alt`; content images have descriptive `alt`.

## Must stay consistent across pages

Tokens, header, footer, button styles, card styles, section spacing, heading fonts and the overlapping rounded hero transition.

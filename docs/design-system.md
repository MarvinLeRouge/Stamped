[🇫🇷 Version française](design-system.fr.md) | 🇬🇧 English version

---

# Design System - Stamped

**Type:** Design reference - visual conventions observed in the code.
**Scope:** Frontend (Vue 3, plain scoped CSS per component, no CSS framework, color tokens in `theme.css`).

> There is no formal design audit behind this document. Colors are centralized as CSS variables in `frontend/src/assets/theme.css` (light and dark themes); spacing is still chosen per component. This document records the conventions actually followed, as a baseline for consistency in future work.

## Overview

Stamped is a map-centric single page app with a dark and a light theme. The map is the primary surface; side panels (quest list, storyline, status dashboard) are secondary and dense, favoring information density over decoration.

## Colors

All colors live in `frontend/src/assets/theme.css`. Components only use `var(--token)`; a test (`src/assets/__tests__/theme-tokens.spec.ts`) fails if a `.vue` file contains a color literal. The single exemption is the Leaflet GPX polyline color in `MapView.vue`, a JavaScript option that cannot read CSS variables: it repeats the `--accent` value and carries a `theme-exempt` comment.

Dark values sit on `:root`; light values override them under `[data-theme='light']`. `main.ts` sets `data-theme` on `<html>` before the app mounts: the stored choice (`localStorage` key `stamped-theme`) wins, otherwise the system `prefers-color-scheme`, otherwise dark. The toolbar toggle switches the theme and stores the choice. Each theme sets `color-scheme`, and `:focus-visible` draws a 2px `--accent` ring in both.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#1a1a2e` | `#eceef4` | App toolbar, quest list |
| `--bg-panel` | `#111128` | `#f6f7fa` | Storyline and unquested panels |
| `--bg-deep` | `#0e0e22` | `#ffffff` | All-photos panel, elevation panel |
| `--surface` | `#2a2a4e` | `#e0e3ec` | Hover, highlighted row, pending thumb |
| `--surface-active` | `#3b3b6e` | `#ccd1e2` | Selected item, active filter |
| `--surface-input` | `#1e1e38` | `#ffffff` | Text inputs |
| `--border` | `#2a2a4e` | `#d3d7e2` | Panel borders, chart grid |
| `--border-subtle` | `#1e1e38` | `#e6e8ef` | List row separators |
| `--border-strong` | `#4a4a8e` | `#7c8199` | Input and filter borders |
| `--text` | `#ffffff` | `#1a1a2e` | Primary text |
| `--text-soft` | `#cccccc` | `#33364a` | Panel titles, chart cursor |
| `--text-muted` | `#888888` | `#555866` | Secondary text, metadata |
| `--text-faint` | `#666666` | `#5c5f6e` | Indexes, chart labels |
| `--accent` | `#e85d04` | `#e85d04` | Active state, GPX trace, elevation line, focus ring |
| `--warning` | `#f59e0b` | `#92400e` | Orphan marks and counts |
| `--info` | `#818cf8` | `#4338ca` | "sans quest" tag |
| `--success` | `#4ade80` | `#4ade80` | GPX badge |
| `--error` | `#f87171` | `#b91c1c` | Error messages, delete hover |
| `--danger` | `#c0392b` | `#c0392b` | Destructive action borders |
| `--danger-bg` | `#2a1a1e` | `#fdecea` | Destructive action hover background |
| `--danger-bg-active` | `#3b1a22` | `#f9d0cb` | Active placement button |
| `--danger-text` | `#e06c75` | `#b42318` | Delete button |

Theme-independent tokens (`--on-dark`, `--on-success`, `--control-*`, `--shadow`, `--overlay`, `--backdrop`) cover the map controls, Leaflet popups and the lightbox backdrop. They stay on Leaflet's light chrome in both themes, so the map reads the same either way.

Light text tokens meet WCAG AA (4.5:1) on every light surface. `--accent` is never used as text: it only colors borders, strokes and fills (3.3:1 on light panels, enough for non-text UI). In dark mode `--text-faint` (#666) keeps today's value and stays below 4.5:1 on the panels.

## Typography

Global body font is set once in `frontend/src/assets/base.css`: `Inter` with a system-font fallback stack, `font-size: 15px`, `line-height: 1.6`. Monospace (`font-family: monospace`) appears locally for a small number of technical values (hashes, coordinates).

## Layout

`App.vue` uses a CSS grid root layout: `grid-template-columns: minmax(180px, max-content) 1fr` (two columns - sidebar and content), extended to three columns (`minmax(180px, max-content) minmax(180px, max-content) 1fr`) when a second sidebar panel is open. The map fills the remaining space.

## Spacing

No spacing scale is defined; `gap` and `padding` values are chosen ad hoc per component, typically in the `0.2rem`-`1.5rem` range. `border-radius` is small and consistent: `2px`-`4px` across buttons, tiles and panels - no fully rounded (`border-radius: 50%`) or sharp (`0`) elements observed outside of standard form controls.

## Naming convention

Component class names loosely follow BEM (`block__element--modifier`), e.g. `.storyline__action-btn--pin`, `.unquested__action-btn--danger`. This is not enforced by any linter rule; it is a convention to follow when adding new component styles.

## Do's and don'ts

### Do
- Use an existing theme token for the role (background, accent, danger, muted text); add a new token to both themes only when no role fits.
- Follow the `block__element--modifier` naming pattern for new component classes.
- Keep `border-radius` in the `2px`-`4px` range for consistency with existing components.

### Don't
- Introduce a CSS framework or a new styling approach without prior agreement - the project intentionally has none today.
- Write a color literal in a component: add or reuse a token in `theme.css` instead.

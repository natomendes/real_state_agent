# 🎨 Visual Identity & Design System — Multi-Agent Sales Assistant
> Single source of truth for brand & UI. This spec governs tokens → components → patterns across web and product surfaces.

**Version:** 1.1 • **Maintainers:** Design Systems • **Last updated:** 2025-08-23  
**Scope:** Web App (React + Tailwind + shadcn/ui) • Light & Dark themes

---

## 0. Brand Foundations

### 0.1 Personality
Professional, intelligent, calm, and trustworthy. We privilege clarity over decoration, using restrained color, ample whitespace, and crisp typography.

### 0.2 Brand Voice (Microcopy)
- **Tone:** direct, empathetic, precise.  
- **Style:** verbs first, avoid jargon, prefer nouns over adjectives.  
- **Do:** “Connect CRM,” “Sync leads,” “Retry.”  
- **Don’t:** “Now we will start the amazing synchronization experience!”

### 0.3 Logo (placeholder guidelines)
- **Clear space:** ≥ 0.5× logomark height around all sides.  
- **Minimum size:** 24 px height digital.  
- **Misuse:** don’t skew, outline, recolor outside the defined palette, or place on low-contrast backgrounds.  
- **File types:** SVG (UI), PDF (print), PNG @1x/@2x.

---

## 1. Design Tokens

Tokens are authored in Figma variables and exported to code. **Semantic tokens** map to **primitives** per mode.

### 1.1 Primitive tokens (per mode)
- **Neutrals:** `neutral-0 … neutral-1000`  
- **Brand:** `brand-50 … brand-900`  
- **Accent (optional):** `accent-50 … accent-900`  
- **Signal:** `success`, `warning`, `info`, `danger` (50..900)

### 1.2 Semantic tokens
| Token | Light (HEX) | Light (OKLCH) | Dark (HEX) | Dark (OKLCH) | Purpose |
|---|---|---|---|---|---|
| `--bg-app` | `#FAFAFA` | `oklch(0.98511 0.00011 271.152)` | `#252525` | `oklch(0.147 0.004 49.25)` | App background |
| `--bg-surface` | `#FFFFFF` | `oklch(1 0 0)` | `#343434` | `oklch(0.208 0.005 50.32)` | Cards, popovers |
| `--bg-subtle` | `#F7F7F7` | `oklch(0.973 0.002 106.423)` | `#454545` | `oklch(0.273 0.005 50.32)` | Subtle containers |
| `--fg-default` | `#252525` | `oklch(0.147 0.004 49.25)` | `#FAFAFA` | `oklch(0.985 0.001 106.423)` | Primary text |
| `--fg-muted` | `#717171` | `oklch(0.468 0.003 50.32)` | `#B5B5B5` | `oklch(0.712 0.003 50.32)` | Secondary text (AA on bg-subtle) |
| `--fg-inverse` | `#FFFFFF` | `oklch(1 0 0)` | `#252525` | `oklch(0.147 0.004 49.25)` | Text on brand/strong surfaces |
| `--stroke-subtle` | `#EBEBEB` | `oklch(0.928 0.002 106.423)` | `#FFFFFF1A` | `oklch(1 0 0 / 0.1)` | Dividers (non-controls) |
| `--stroke-strong` | `#949494` | `oklch(0.6 0.003 50.32)` | `#6E6E6E` | `oklch(0.45 0.003 50.32)` | Control boundaries (≥3:1) |
| `--focus-ring` | `#767676` | `oklch(0.488 0.003 50.32)` | `#B5B5B5` | `oklch(0.712 0.003 50.32)` | 2px outline, 2px offset |
| `--interactive` | `#343434` | `oklch(0.208 0.005 50.32)` | `#EBEBEB` | `oklch(0.928 0.002 106.423)` | Buttons/links default |
| `--interactive-fg` | `#FAFAFA` | `oklch(0.985 0.001 106.423)` | `#343434` | `oklch(0.208 0.005 50.32)` | Text/icon on interactive |
| `--danger` | `#C62828` | `oklch(0.52 0.19 23.3)` | `#F37378` | `oklch(0.75 0.19 17.9)` | Destructive bg (AA with `--fg-inverse`) |
| `--danger-fg` | `#FFFFFF` | `oklch(1 0 0)` | `#343434` | `oklch(0.208 0.005 50.32)` | Text on danger |

> **Why changes?** Original muted/ ring/ border/danger combinations missed AA; new values pass AA or the 3:1 non-text guidance for focus and control boundaries.

### 1.3 CSS variable example
```css
:root {
  --bg-app: oklch(1 0 0);
  --bg-surface: oklch(1 0 0);
  --bg-subtle: oklch(0.973 0.002 106.423);
  --fg-default: oklch(0.147 0.004 49.25);
  --fg-muted: oklch(0.468 0.003 50.32);
  --fg-inverse: oklch(1 0 0);
  --stroke-subtle: oklch(0.928 0.002 106.423);
  --stroke-strong: oklch(0.6 0.003 50.32);
  --focus-ring: oklch(0.488 0.003 50.32);
  --interactive: oklch(0.208 0.005 50.32);
  --interactive-fg: oklch(0.985 0.001 106.423);
  --danger: oklch(0.52 0.19 23.3);
  --danger-fg: oklch(1 0 0);
  /* Chart palette (light) */
  --chart-1: oklch(0.75 0.18 41.1);
  --chart-2: oklch(0.75 0.12 199.5);
  --chart-3: oklch(0.6 0.15 265.9);
  --chart-4: oklch(0.9 0.15 108.1);
  --chart-5: oklch(0.85 0.15 85.7);
}
:root.dark {
  --bg-app: oklch(0.147 0.004 49.25);
  --bg-surface: oklch(0.208 0.005 50.32);
  --bg-subtle: oklch(0.273 0.005 50.32);
  --fg-default: oklch(0.985 0.001 106.423);
  --fg-muted: oklch(0.712 0.003 50.32);
  --fg-inverse: oklch(0.147 0.004 49.25);
  --stroke-subtle: oklch(1 0 0 / 0.1);
  --stroke-strong: oklch(0.45 0.003 50.32);
  --focus-ring: oklch(0.712 0.003 50.32);
  --interactive: oklch(0.928 0.002 106.423);
  --interactive-fg: oklch(0.208 0.005 50.32);
  --danger: oklch(0.75 0.19 17.9);
  --danger-fg: oklch(0.208 0.005 50.32);
  /* Chart palette (dark) */
  --chart-1: oklch(0.7 0.2 282.3);
  --chart-2: oklch(0.75 0.15 178.2);
  --chart-3: oklch(0.85 0.15 85.7);
  --chart-4: oklch(0.8 0.22 326.9);
  --chart-5: oklch(0.75 0.18 41.1);
}
```

---

## 2. Color

### 2.1 Palette & usage

* **Neutrals:** primary UI colors. Keep surfaces light in density; use `--stroke-strong` only for interactive boundaries.
* **Brand:** `--interactive` is brand-leaning neutral for calm, utilitarian feel.
* **Destructive:** `--danger` backgrounds with `--danger-fg`. Avoid white text on mid reds < 4.5:1.

### 2.2 Accessibility rules

* Body text ≥ 4.5:1; large text (≥ 18 px semibold or 24 px regular) ≥ 3:1.
* Focus indicators: ≥ 3:1 vs adjacent color, min 2 px thick with 2 px offset.
* Control boundaries (inputs, toggles) visible at rest: use `--stroke-strong` or a filled subtle background.

### 2.3 OKLCH (optional advanced)

Maintain OKLCH values in the design tokens source. When hand-editing hex, re-sync OKLCH to avoid drift.

---

## 3. Typography

### 3.1 Families

* **UI & headings:** Geist Sans (fallback: `Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"`).
* **Mono:** Geist Mono (fallback: `ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`).

### 3.2 Scale (desktop base 16 px)

| Element | Size | Weight |  Line | Usage       |
| ------- | ---: | -----: | ----: | ----------- |
| h1      |   36 |    700 |    40 | Page titles |
| h2      |   30 |    700 |    36 | Section     |
| h3      |   24 |    600 |    32 | Subsection  |
| h4      |   20 |    600 |    28 | Card titles |
| body    |   16 |    400 | 24–28 | Paragraph   |
| small   |   14 |    400 |    20 | Captions    |
| tiny    |   12 |    400 |    16 | Legal       |

**Guidelines**

* Optimal line length: 60–80 chars.
* Truncation: use ellipsis after 2 lines max; provide full text via tooltip.
* Numbers in tables: use tabular lining numerals if available.

---

## 4. Spacing, Radius, Elevation

### 4.1 Spacing (4-pt base)

`2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64`

### 4.2 Radius

`sm: 6, md: 8, lg: 10, xl: 14`

### 4.3 Elevation (shadows)

| Level | Shadow                      |
| ----- | --------------------------- |
| E0    | none                        |
| E1    | 0 1px 2px rgba(0,0,0,.08)   |
| E2    | 0 2px 8px rgba(0,0,0,.10)   |
| E3    | 0 6px 16px rgba(0,0,0,.12)  |
| E4    | 0 12px 24px rgba(0,0,0,.16) |

---

## 5. Iconography & Imagery

* **Library:** Lucide (stroke 2 px default).
* **Sizes:** inline 16 px, standalone 20–24 px.
* **Corner style:** consistent round joins; avoid mixing filled icons with stroked sets.
* **Imagery:** neutral lighting, low saturation, generous whitespace; avoid staged stock clichés.

---

## 6. Interaction, Motion & States

### 6.1 Motion

* **Durations:** 120 ms (tiny), 180 ms (default), 240 ms (enter/exit).
* **Easing:** standard `cubic-bezier(.2,0,0,1)`, decel `(.05,.7,.1,1)`, accel `(.3,0,.8,.15)`.
* **Distance:** hover 2 px, press 1 px, modal enter 8–12 px.

### 6.2 States (buttons/example)

| State    | Bg              | Text               | Border                             |
| -------- | --------------- | ------------------ | ---------------------------------- |
| Rest     | `--interactive` | `--interactive-fg` | none                               |
| Hover    | 4% darken       | `--interactive-fg` | none                               |
| Press    | 8% darken       | `--interactive-fg` | none                               |
| Focus    | Rest            | Rest               | `--focus-ring` (2 px, 2 px offset) |
| Disabled | `--bg-subtle`   | `--fg-muted`       | none                               |

### 6.3 Inputs

* Rest: `--bg-surface` + `--stroke-strong` border (1 px).
* Hover: border darken by 10%.
* Focus: `--focus-ring` + border to `--interactive`.
* Error: border `--danger`, helper text `--danger`.

---

## 7. Status & Feedback

| Type    | Bg (light) | Text      | Icon      | Bg (dark) | Text      |
| ------- | ---------- | --------- | --------- | --------- | --------- |
| Success | `#E8F5E9`  | `#1B5E20` | `#2E7D32` | `#204227` | `#BFE3C6` |
| Info    | `#E3F2FD`  | `#0D47A1` | `#1565C0` | `#1E3A5F` | `#BDD7FF` |
| Warning | `#FFF8E1`  | `#7A4E00` | `#ED6C02` | `#4A3511` | `#FFE7A3` |
| Danger  | `#FDECEA`  | `#B00020` | `#C62828` | `#4C1B1B` | `#FFB4B4` |

---

## 8. Data Visualization

* Use the **chart palette** in sequence; never map colors to semantics unless defined (e.g., danger = red, success = green).
* Prefer **dual encoding** for critical values (color + shape/marker).
* Axes: 12 px labels, gridlines subtle (`--stroke-subtle`), 1 px.
* Legends: place above charts; wrap after 5 items.
* Negative values: red; positive: brand/neutral #343434; targets: dashed line.

---

## 9. Layout

* **Grid:** CSS Grid/Flex; container paddings: 24 px; gutters: 24 px.
* **Breakpoints:** 360, 768, 1024, 1280, 1536.
* **Cards:** padding 16–24 px; radius lg; elevation E1–E2.
* **Tables:** zebra rows use `--bg-subtle`; min row height 40 px.

---

## 10. Accessibility Checklist

* Text AA by default; large text ≥ 3:1.
* Non-text (focus/borders): ≥ 3:1.
* Keyboard: all controls reachable; visible focus at all times.
* Motion: respect “reduce motion.” Provide non-animated affordances.

---

## 11. Implementation (React + Tailwind + shadcn)

### 11.1 CSS `@theme` snippet

```css
/* src/app/globals.css */
@theme {
  --color-bg-app: var(--bg-app);
  --color-bg-surface: var(--bg-surface);
  --color-bg-subtle: var(--bg-subtle);
  --color-fg-default: var(--fg-default);
  --color-fg-muted: var(--fg-muted);
  --color-fg-inverse: var(--fg-inverse);
  --color-stroke-subtle: var(--stroke-subtle);
  --color-stroke-strong: var(--stroke-strong);
  --color-focus-ring: var(--focus-ring);
  --color-interactive: var(--interactive);
  --color-interactive-fg: var(--interactive-fg);
  --color-danger: var(--danger);
  --color-danger-fg: var(--danger-fg);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 10px;
  --radius-xl: 14px;
  --shadow-e1: 0 1px 2px rgba(0,0,0,.08);
  --shadow-e2: 0 2px 8px rgba(0,0,0,.10);
  --shadow-e3: 0 6px 16px rgba(0,0,0,.12);
  --transition-standard: cubic-bezier(.2,0,0,1);
  --transition-decel: cubic-bezier(.05,.7,.1,1);
  --transition-accel: cubic-bezier(.3,0,.8,.15);
}
```

### 11.2 shadcn example (Button)

```tsx
<Button className="bg-interactive text-interactive-fg hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--focus-ring)] disabled:bg-bg-subtle disabled:text-fg-muted" />
```

---

## 12. Governance

* **Source of truth:** Figma variables → token pipeline (Style Dictionary) → CSS variables.
* **Change control:** Propose in “Design System RFCs,” review with a11y & Eng, version bump (semver).
* **Changelog:** Document breaking changes & migration steps.
* **Quality gates:** AA contrast tests in CI, visual regression for core components.

---

## 13. Changelog

* **1.1 (2025-08-23)** Accessibility-focused color updates, semantic token layer, motion/elevation, status patterns, implementation snippets.
* **1.0 (2025-08-10)** Initial tokens (colors, type, spacing), iconography, component states, layout.

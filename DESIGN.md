# DESIGN.md — Glints

*An open-source gallery to view, tune, and copy WebGL shaders.*

---

## Product brief

Glints is a gallery where developers and creative coders browse WebGL shaders, open one in a tuner, adjust its parameters live, and copy the resulting code with their tuned values inlined. Users are technical — they read code for a living — but they come here to *look at pixels*, not UI. The shader canvas is always the hero; every piece of chrome exists only to get out of its way. A screen succeeds when the user's eye lands on the shader first and finds the controls second, without hunting.

Exported snippets feed a shadcn-style registry later, so the product's promise is "what you see and tune is exactly what you copy."

---

## Audience

Primary user: a frontend developer or creative coder scanning the gallery for a background/effect for their own project. They evaluate shaders visually, in seconds, and bounce between tuner pages quickly. Secondary user: a shader author checking how their module renders and exports. Both are keyboard-and-pointer fluent, often in dark rooms — dark mode is a first-class citizen, not an afterthought.

---

## Design principles

- **The canvas is the hero.** Chrome (header, sidebar, cards) must be quiet so the shader carries the visual interest. UI never competes with rendered output.
- **One layout, many shaders.** The shell is fixed; shaders and their config swap inside it. Never design shader-specific UI — controls are generated from the param schema.
- **Mono everything.** IBM Plex Mono is the only typeface, at every size. The product is about code; the UI should read like a well-formatted source file.
- **Semantic over literal.** Colors, variants, and controls are chosen by *meaning* (`primary`, `ghost`, `danger`), never by raw value. Theming and accessibility depend on it.
- **Copy-paste integrity.** Anything the user exports must be self-contained and reflect exactly the values they tuned. Never decorate or abbreviate exported code.

---

## Color tokens

Theme: **Mint** (HeroUI v3 Theme Builder export, `app/themes/mint.css`). All values are `oklch`, all on hue **155** (mint green). Only overridden variables are listed; everything else inherits HeroUI defaults. Light is default (`:root` / `.light` / `[data-theme="light"]`); dark applies via `.dark` / `[data-theme="dark"]`, switched by `next-themes` setting `data-theme` on `<html>`.

```yaml
colors:
  accent: "oklch(82% 0.12 155)"            # The mint. Interactive emphasis: focus rings,
                                            # active states, primary actions. Same value in
                                            # light and dark. Never a page background, never
                                            # decorative fills. If everything is mint, nothing is.
  accent-foreground: "oklch(15% 0.024 155)" # Text on accent surfaces only.

  background:
    light: "oklch(97.02% 0.02 155)"         # Page canvas. Tinted, never pure white —
    dark:  "oklch(12% 0.02 155)"            # the mint cast is the brand. Set once on <body>
                                            # via `bg-background`; never re-declare in CSS.

  foreground:
    light: "oklch(21.03% 0.02 155)"         # Default text. Set on <body> via `text-foreground`.
    dark:  "oklch(99.11% 0.02 155)"

  surface:                                  # Cards, panels, the sidebar. Three levels of
    surface / surface-secondary / surface-tertiary
                                            # elevation by tint, not shadow. Use the next level
                                            # down for nesting; never skip levels for drama.

  muted:
    light: "oklch(55.17% 0.04 155)"         # Secondary text: descriptions, metadata, helper
    dark:  "oklch(70.5% 0.04 155)"          # text. Never for actionable text or labels of
                                            # focused controls.

  border:
    light: "oklch(90% 0.02 155)"            # Hairline structure: header rule, card outlines.
    dark:  "oklch(28% 0.02 155)"            # Use `border-default` / `--separator` utilities.

  focus: "oklch(82% 0.12 155)"              # Focus ring. Always visible on keyboard focus
                                            # (`focus-visible:ring-focus`). Never suppress it.

  status:
    # RESERVED. Status colors signal state only — never decoration, never branding.
    success: "oklch(73.29% 0.2012 138.95)"  # Copy-confirmed, export succeeded.
    warning: "oklch(78.19% 0.1648 60.47)"   # Degraded WebGL context, fallback rendering.
    danger:  "oklch(65.32% 0.2421 13.88)"   # Shader compile errors, destructive actions.

  field:
    field-background / field-foreground / field-placeholder
                                            # Inputs and control tracks. Field borders are
                                            # transparent by design — fields separate by
                                            # background tint, not outline.
```

**Rule of use:** never hard-code a color in a component. Reach for the Tailwind utilities backed by these variables (`bg-background`, `text-foreground`, `text-muted`, `bg-surface`, `border-default`, `ring-focus`) or HeroUI semantic variants. If a needed color doesn't exist as a token, the token set is wrong — fix the theme, not the component.

---

## Typography

**One typeface everywhere: IBM Plex Mono** (weights 400/500/600/700), loaded via `next/font/google` in `app/layout.tsx`, exposed as `--font-ibm-plex-mono`. The theme maps `--font-sans` to it and `globals.css` mirrors `--font-mono`, so `font-sans` and `font-mono` resolve identically. Never hard-code a `font-family`.

```yaml
typography:
  page-title:
    spec: text-2xl / font-medium / tracking-tight   # ~24px, 500
    usage: >
      One per page (e.g. "Shaders" on the gallery). Never inside cards,
      the sidebar, or the header. Mono at 700 looks shouty — medium (500)
      with tight tracking is the ceiling for emphasis.

  brand:
    spec: text-lg / font-medium / tracking-tight    # "glints." in the header
    usage: >
      The wordmark is lowercase with a trailing period, always. Never
      capitalize, never restyle per page.

  body:
    spec: text-base or text-sm / 400
    usage: >
      Descriptions and content. Mono is wide — prefer text-sm where space
      is tight (cards, sidebar) and keep line lengths short.

  control-label:
    spec: text-sm / 500
    usage: >
      Sidebar param labels and buttons. Labels come straight from the
      param schema (`ShaderParam.label`) — never invent or rewrite them
      in the UI layer.

  meta:
    spec: text-xs / 400
    usage: >
      Tags, captions, helper text under controls. Paired with `text-muted`.
      Never for anything the user must click or read to operate the tuner.
```

Weight discipline: 400 for reading, 500 for labels/emphasis, 600–700 only for rare numeric emphasis (e.g. a value readout). Headings never exceed 500.

---

## Spacing

Tailwind's default 4px-base scale. No custom values.

```yaml
spacing:
  1 (4px):   inline gaps — tag rows, icon-to-text
  1.5 (6px): tag chip padding
  2 (8px):   tight internal padding
  3 (12px):  header vertical padding (py-3)
  4 (16px):  default internal padding — cards, header horizontal (px-4), grid gaps
  6 (24px):  page gutter (px-6)
  8 (32px):  page vertical rhythm (py-8), section separation (mb-8)
```

Content pages center in a `max-w-5xl` column. The tuner is the exception: its canvas region fills all available space (`flex-1`), because pixels are the product. When in doubt elsewhere, add space — a sparse mono layout reads as intentional; a dense one reads as broken.

---

## Layout & app shell

The shell (`components/app-shell/AppShell.tsx`) is a fixed `h-dvh` column: header on top, then a row of optional sidebar + scrollable `<main>`. It never remounts between routes (route group layout). The header is a **three-column grid** so the brand stays optically centered regardless of what flanks it: GitHub icon-link left, `glints.` center, theme toggle right, separated from content by a single `border-b border-default` hairline — no shadow, no background change.

The sidebar slot (`w-80`, fixed) appears only on tuner pages and is *generated*: one control per schema param via `ParamControl`. The gallery passes no sidebar. If a page seems to need different chrome, the answer is a different `sidebar`/`children`, never a fork of the shell.

---

## Components

All components are **HeroUI v3** (`@heroui/react`) on Tailwind v4. Hard interaction rules: compound components (`Card.Header`, `Slider.Track`), `onPress` for buttons/pressables, React Aria `onChange` for inputs, semantic variants only. No `<HeroUIProvider>`, no `framer-motion`.

### Buttons

The hierarchy is by variant, and the choice is about prominence, not preference. `primary` is for the one action a screen exists for — in the tuner that is **Export/Copy**, and there is never a second primary in view. `secondary` supports it (Reset). `ghost` is for chrome-level icon actions that should look like bare glyphs until hovered — the GitHub link and theme toggle use `ghost` + `size="sm"` + `isIconOnly`, each with an `aria-label`. `danger` is reserved for destructive acts, of which Glints currently has none — do not promote it for emphasis. When a button must render as a link (the GitHub button), keep the HeroUI `Button` and swap the element via its `render` prop; never wrap a `Button` in an `<a>`.

### Cards (gallery)

Cards are for *choosing between* shaders, which is exactly what the gallery is. Each card is `variant="secondary"` (quieter than the page, one elevation step up), wrapped in a `next/link` with a visible focus ring (`focus-visible:ring-2 ring-focus`), and hover feedback is a background shift to `surface` — color, not motion or shadow. Structure is always compound: `Card.Header` with `Card.Title` (shader name) and `Card.Description` (its one-line description from the module), optional `Card.Footer` for tag chips. A card never contains controls — tuning happens on the tuner page, full stop. When shader previews land, the preview canvas/thumbnail sits above the header and stays decorative (no interaction inside the card besides the link).

### Tag chips

Rounded-full `bg-default px-2 py-0.5 text-xs text-default-foreground` spans. Informational only — never clickable until tag filtering ships as a real feature, and never colored per-tag.

### Sidebar controls (the tuner)

Controls are **never designed per shader**. The mapping is fixed by param kind and lives in `ParamControl`:

```yaml
param-controls:
  float / int: Slider     # with Slider.Track / Slider.Thumb compound parts
  bool:        Switch
  color:       ColorPicker
  vec2:        two Sliders (x, y)
  select:      Select
```

Every control shows the schema `label`, uses the schema `defaultValue`/`min`/`max`/`step`, and writes through `useShaderValues` — the single state owner. The export button lives top-left of the sidebar. Adding a new param kind means extending the types and adding one `ParamControl` case; it never means custom-styling a one-off control. Sliders should show their current numeric value (mono digits align for free); helper text from `param.description` renders as meta text under the control.

### Canvas

The canvas region owns all remaining space, with no border, padding, or rounding between it and the shader — chrome must not crop or frame pixels. Loading and error states (shader compile failure) render *in place of* the canvas as plain text on `background`, using `danger` for compile errors with the raw GLSL error text in mono — developers want the real message, not a friendly paraphrase.

### Theme toggle

A single icon button cycling light ↔ dark (sun icon shown in dark, moon in light, via hugeicons `HugeiconsIcon`). It renders a stable pre-mount placeholder so SSR and client markup match. There is exactly one theme controller in the app (`next-themes` with `attribute="data-theme"`); never add a second.

---

## Iconography

Icons come from **hugeicons** (`@hugeicons/react` + `@hugeicons/core-free-icons`), rendered through `HugeiconsIcon` at `size={18}` in chrome. Icons are always `aria-hidden` with the accessible name on the wrapping button. No inline SVG paths, no second icon library, no decorative icons — an icon appears only when it is the entire affordance (icon-only buttons) or disambiguates a state.

---

## Motion

Near-none, deliberately. The shaders are the motion. Allowed: HeroUI's built-in component transitions and simple `transition-colors` on hover (cards, ghost buttons). Forbidden: entrance animations, animated layout shifts, parallax, anything driven by `framer-motion` (which is not installed and must not be). Theme switching uses `disableTransitionOnChange` — the swap is instant.

---

## Explicit don'ts

```
- No <HeroUIProvider> and no framer-motion. Ever. HeroUI v3 needs neither.
- No onClick on HeroUI pressables — onPress only. Inputs use React Aria onChange.
- No flat title/description props on HeroUI components — compound parts only
  (Card.Header, Card.Title, Slider.Track, Slider.Thumb).
- No raw color values in components. Theme variables / semantic variants only;
  if a color is missing, fix app/themes/mint.css, not the component.
- No hard-coded font-family anywhere. IBM Plex Mono via --font-ibm-plex-mono only;
  use font-sans / font-mono utilities.
- No re-declaring background/foreground in CSS — <body> carries
  bg-background text-foreground font-sans, once.
- No shader-specific UI. Controls are generated from the param schema; a shader
  that "needs" custom UI needs a better schema (or a new param kind) instead.
- No importing shader module folders directly. App code goes through
  @/lib/shaders (listShaders/getShader) only.
- No status colors (success/warning/danger) as decoration, branding, or emphasis.
- No more than one primary Button in view. Export/Copy owns primary in the tuner.
- No chrome over pixels: never crop, frame, round, or overlay the shader canvas.
- No entrance/layout animations. transition-colors on hover is the ceiling.
- No second theme controller and no manual data-theme on <html> — next-themes owns it.
- No external imports in exported snippets. toSnippet output is self-contained,
  with the user's tuned values inlined exactly.
- No capitalizing the wordmark. It is "glints." — lowercase, trailing period.
```

---

## Diagnostic loop

To pressure-test this file: give it to an AI tool and ask for three variations of the **tuner page** (the most complex screen: shell + generated sidebar + canvas + export). Don't judge whether the output looks nice — look for where it *deviates* (a custom control, a framed canvas, a second primary button). Every deviation is a missing constraint; add it above and run again. The file should stabilize within two or three loops.

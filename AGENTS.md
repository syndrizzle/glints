<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Glints

Glints is an open-source gallery where people **view, tune, and copy** WebGL
shaders. It is intentionally dead-simple and minimal:

- A **gallery** page listing every shader.
- A **tuner** page where you open one shader, adjust its parameters live, and
  copy the resulting code (with your tuned values inlined).

The copied snippet is meant to later be installable via a shadcn-style registry
("install with one command"), so exported snippets must be **self-contained**.

## Tech stack

- **Next.js 16** (App Router) — modified build; **read `node_modules/next/dist/docs/` before writing Next.js code.**
- **React 19**, **TypeScript** (strict).
- **HeroUI v3** (`@heroui/react` + `@heroui/styles`) on **Tailwind CSS v4**.
- WebGL rendering is **library-agnostic** (raw WebGL, OGL, react-three, regl, …),
  chosen per shader behind a shared renderer interface.

## HeroUI v3 rules (NOT v2)

There is a skill at `heroui/SKILL.md` with helper scripts. **Fetch component docs
before implementing** any HeroUI component:

```bash
node heroui/scripts/list_components.mjs
node heroui/scripts/get_component_docs.mjs Button Slider ColorPicker
node heroui/scripts/get_theme.mjs
```

Hard rules:

- **No `<HeroUIProvider>`** and **no `framer-motion`** — v3 needs neither.
- Use **compound components** (`Card.Header`, `Slider.Track`, `Slider.Thumb`),
  never flat title/description props.
- Use **`onPress`**, not `onClick`, for `Button` and pressable elements.
- Use React Aria **`onChange`** for inputs/sliders/switches.
- Prefer **semantic variants** (`primary`, `secondary`, `tertiary`, `danger`,
  `ghost`, `outline`) over raw colors so theming/accessibility hold.
- Import order in `app/globals.css`: declare `@layer theme, base, components, utilities;`
  first, then **Tailwind, then `@heroui/styles`,** then the theme under `layer(theme)`.
- Theme with CSS variables in the `oklch` space (see `get_theme.mjs`).

### Theme & fonts

- The app uses the **Mint** theme (HeroUI Theme Builder export) in
  `app/themes/mint.css`. It uses the standard HeroUI selectors: light is the
  default (`:root` / `.light` / `[data-theme="light"]`), dark applies via
  `.dark` / `[data-theme="dark"]`. Only customized variables are overridden;
  everything else inherits from HeroUI defaults. Applied on `<html>` in
  `app/layout.tsx` (`className="light"` + `data-theme="light"`).
- **One font everywhere: IBM Plex Mono**, loaded via `next/font/google` in
  `app/layout.tsx` (exposed as `--font-ibm-plex-mono`). The theme sets
  `--font-sans`; `globals.css` mirrors it to `--font-mono` so both Tailwind
  utilities resolve to IBM Plex Mono. Use `font-sans` / `font-mono`; never
  hard-code a `font-family`.
- The `<body>` carries `bg-background text-foreground font-sans` so HeroUI's
  theme colors drive the page. Do not re-declare background/foreground in CSS.
- Dark mode: wired with **`next-themes`** in `app/providers.tsx` using
  `attribute="data-theme"`, `themes={["light","dark"]}`, `defaultTheme="light"`.
  It sets `data-theme` on `<html>` at runtime (the Mint selectors match), so
  `app/layout.tsx` does NOT hard-code `data-theme` and keeps
  `suppressHydrationWarning`. Toggle via `components/app-shell/ThemeToggle.tsx`
  (HeroUI `Button`, `onPress`, mounted-guarded to avoid hydration mismatch).
  Read/set theme with `useTheme()` from `next-themes`. No `<HeroUIProvider>`.

## Project layout

```
app/
  layout.tsx              # root <html>/<body>, fonts, globals
  (app)/                  # route group = persistent app shell
    layout.tsx            # renders <AppShell>; does NOT remount between pages
    page.tsx              # gallery: lists listShaders()
    shaders/[slug]/page.tsx  # tuner: resolves module, renders <ShaderTuner>
components/
  app-shell/AppShell.tsx  # fixed chrome: header + sidebar slot + main
  tuner/ShaderTuner.tsx   # client: owns state, wires sidebar + canvas
  sidebar/ShaderSidebar.tsx  # generic tuning panel (export top-left + controls)
  sidebar/ExportButton.tsx   # builds + copies module.toSnippet(values)
  canvas/ShaderCanvas.tsx    # hosts <canvas>, drives ShaderRenderer
  controls/                  # ShaderParam -> HeroUI control mapping
    ParamControl.tsx         # single kind->component dispatch
    types.ts
lib/
  shaders/
    index.ts             # public API: listShaders, getShader, types
    registry.ts          # the ONLY list of modules (gallery order)
    types.ts             # ShaderModule + ShaderParam contracts
    color.ts             # hex <-> glsl helpers
    gradient/            # reference shader module
      index.ts  params.ts  shader.glsl.ts  renderer.ts  snippet.ts
  state/
    useShaderValues.ts   # tuner state: single owner of live values
```

## Architecture rules (the modular shader system)

The whole point is that **the layout stays fixed while shaders + their config
swap**. To make that true:

1. **A shader is a self-contained module** implementing `ShaderModule`
   (`lib/shaders/types.ts`). It bundles four concerns:
   metadata, a **param schema**, a **renderer adapter**, and an **export template**.

2. **The registry is the only seam.** App code imports from `@/lib/shaders`
   (`listShaders`, `getShader`) — **never** a module folder directly. To add a
   shader: create `lib/shaders/<id>/`, then add it to the `modules` array in
   `registry.ts`. That is the only edit outside the module folder.

3. **Config is schema-driven.** A shader declares its tunable params as a typed
   `ShaderParamSchema`. The sidebar renders one control per entry automatically
   (`ParamControl`), so **no shader-specific UI is ever written**. Param `key`
   must match the GLSL uniform name. Param kind → control:
   `float|int → Slider`, `bool → Switch`, `color → ColorPicker`,
   `vec2 → two Sliders`, `select → Select`.
   Adding a new kind = update `ParamKind`/types + add a `ParamControl` case +
   a control component. Nothing else changes.

4. **Rendering is decoupled via `ShaderRenderer`.** A module exposes
   `createRenderer(canvas, values)`; `ShaderCanvas` only depends on the
   interface (`setValues` / `resize` / `frame` / `dispose`). This lets each
   shader pick any WebGL library without touching the shell.

5. **State has one owner.** `useShaderValues(module)` holds the live values,
   initialised from schema defaults. The sidebar writes, the canvas + export
   read. Keep its return shape (`values`, `setValue`, `reset`) stable; the store
   implementation may change.

6. **Exports are self-contained.** `module.toSnippet(values)` returns a single
   copy-paste-complete snippet with tuned values inlined (no external imports),
   because it will feed a shadcn-style registry.

## Conventions

- Path alias: `@/*` (see `tsconfig.json`). Import shaders via `@/lib/shaders`.
- Client boundaries: anything using WebGL, state, or HeroUI interactivity is a
  client component (`"use client"`). Route pages stay thin server components
  that resolve the module and hand off to a client component.
- TypeScript strict is on; no `any`. Keep param value types aligned with the
  schema types in `lib/shaders/types.ts`.
- Verify all Next.js APIs (async `params`, `notFound`, `generateStaticParams`,
  metadata) against the bundled docs before use — this is a modified Next 16.

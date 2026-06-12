/**
 * ExportButton: top-left action in the sidebar.
 *
 * Behaviour (when implemented):
 * - Calls `module.toSnippet(values)` to build the snippet with tuned values.
 * - Opens a HeroUI `Modal` (or `Popover`) showing the code + a "Copy" action,
 *   and copies the snippet to the clipboard.
 * - Uses HeroUI `Button` with `onPress` (never `onClick`).
 *
 * The produced snippet is the unit a future shadcn-style registry installs, so
 * keep it self-contained (see `lib/shaders/.../snippet.ts`).
 *
 * CONTRACT ONLY.
 */

"use client";

import type { ShaderModule, ShaderValues } from "@/lib/shaders";

export interface ExportButtonProps {
  module: ShaderModule;
  values: ShaderValues;
}

export function ExportButton(_props: ExportButtonProps) {
  // const snippet = module.toSnippet(values);
  // <Button onPress={openModal}>Export</Button> + <Modal> showing snippet.code
  return null;
}

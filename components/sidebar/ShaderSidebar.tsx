/**
 * ShaderSidebar: the tuning panel. On desktop it is a persistent left rail; on
 * mobile it should collapse into a HeroUI `Drawer` (decide at build time).
 *
 * Layout (top -> bottom):
 *   1. ExportButton           (top-left, as requested)
 *   2. Shader name / heading
 *   3. One <ParamControl> per `module.params`, grouped by `param.group`
 *   4. A "Reset" action (HeroUI Button, variant="tertiary")
 *
 * The sidebar is generic: it renders whatever the current module's schema
 * declares. It never hard-codes controls for a specific shader, which is what
 * makes per-shader config modular.
 *
 * CONTRACT ONLY.
 */

"use client";

import type { ShaderModule } from "@/lib/shaders";
import type { UseShaderValues } from "@/lib/state/useShaderValues";

export interface ShaderSidebarProps {
  module: ShaderModule;
  /** Live values + setters from `useShaderValues`. */
  state: UseShaderValues;
}

export function ShaderSidebar(_props: ShaderSidebarProps) {
  // Render <ExportButton module values /> at the top-left, then map
  // module.params -> <ParamControl param value onChange /> grouped by group,
  // then a Reset <Button variant="tertiary" onPress={state.reset}>.
  return null;
}

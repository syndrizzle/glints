/**
 * ShaderTuner: the client-side composition for one shader.
 *
 * Owns the live values (via `useShaderValues`) and wires the three views that
 * must stay in sync:
 *   - <ShaderSidebar>  reads/writes values (controls + export)
 *   - <ShaderCanvas>   reads values, drives the renderer
 *
 * It is rendered inside the persistent shell's sidebar slot + main region, so
 * navigating between shaders swaps this component while the shell stays.
 *
 * CONTRACT ONLY.
 */

"use client";

import type { ShaderModule } from "@/lib/shaders";

export interface ShaderTunerProps {
  module: ShaderModule;
}

export function ShaderTuner(_props: ShaderTunerProps) {
  // const state = useShaderValues(module);
  // Place <ShaderSidebar module state /> into the shell's sidebar slot and
  // <ShaderCanvas module values={state.values} /> into the main region.
  return null;
}

/**
 * The shader registry: the single source of truth the app shell reads from.
 *
 * RULES
 * - The gallery and the tuner route ONLY ever talk to the registry, never to a
 *   shader module file directly. This is what keeps the layout fixed while
 *   shaders swap.
 * - To add a shader: create a module under `lib/shaders/<id>/`, then add it to
 *   the `modules` array below. That is the only edit required outside the
 *   module folder.
 * - Ids must be unique and URL-safe (they become the `[slug]` route segment).
 */

import type { ShaderModule } from "./types";

import { gradient } from "./gradient";

/** Every registered shader module. Order here is the gallery order. */
const modules: readonly ShaderModule[] = [gradient];

/** Fast id -> module lookup, built once at import. */
const byId = new Map<string, ShaderModule>(modules.map((m) => [m.id, m]));

if (process.env.NODE_ENV !== "production") {
  // Guard against duplicate ids, which would break routing silently.
  if (byId.size !== modules.length) {
    throw new Error("Duplicate shader id detected in the registry.");
  }
}

/** All modules, in registration order (used by the gallery). */
export function listShaders(): readonly ShaderModule[] {
  return modules;
}

/** Look up one module by its id/slug, or `undefined` if missing. */
export function getShader(id: string): ShaderModule | undefined {
  return byId.get(id);
}

/** All ids, for `generateStaticParams` on the tuner route. */
export function shaderIds(): string[] {
  return modules.map((m) => m.id);
}

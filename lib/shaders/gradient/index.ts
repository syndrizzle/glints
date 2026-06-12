/**
 * The `gradient` shader module: the reference implementation of `ShaderModule`.
 *
 * A module file wires the four concerns together (metadata, params, renderer,
 * snippet) and exports a single object. The registry imports this; nothing else
 * should import the internals of this folder.
 */

import type { ShaderModule } from "../types";

import { FRAGMENT_SOURCE } from "./shader.glsl";
import { gradientParams } from "./params";
import { createGradientRenderer } from "./renderer";
import { gradientSnippet } from "./snippet";

export const gradient: ShaderModule = {
  id: "gradient",
  name: "Animated Gradient",
  description: "A two-color gradient with adjustable angle and animation speed.",
  tags: ["gradient", "beginner", "background"],
  params: gradientParams,
  fragmentSource: FRAGMENT_SOURCE,
  createRenderer: createGradientRenderer,
  toSnippet: gradientSnippet,
};

/**
 * Tunable parameter schema for the `gradient` shader.
 *
 * Each `key` maps to a uniform of the same name in `shader.glsl.ts`. The
 * sidebar reads this schema and renders one control per entry; the renderer
 * reads the live values and uploads them as uniforms.
 */

import type { ShaderParamSchema } from "../types";

export const gradientParams: ShaderParamSchema = [
  {
    kind: "color",
    key: "u_colorA",
    label: "Color A",
    description: "Start color of the gradient.",
    defaultValue: "#3b82f6",
    group: "Colors",
  },
  {
    kind: "color",
    key: "u_colorB",
    label: "Color B",
    description: "End color of the gradient.",
    defaultValue: "#ec4899",
    group: "Colors",
  },
  {
    kind: "float",
    key: "u_speed",
    label: "Speed",
    description: "Animation speed.",
    defaultValue: 0.5,
    min: 0,
    max: 4,
    step: 0.01,
    group: "Motion",
  },
  {
    kind: "float",
    key: "u_angle",
    label: "Angle",
    description: "Gradient axis rotation in radians.",
    defaultValue: 0,
    min: 0,
    max: Math.PI * 2,
    step: 0.01,
    group: "Motion",
  },
];

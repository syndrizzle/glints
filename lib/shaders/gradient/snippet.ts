/**
 * Export template for the `gradient` shader.
 *
 * Produces a self-contained GLSL fragment with the user's tuned values inlined
 * as constants, so the snippet renders identically when pasted elsewhere. This
 * is the unit a future shadcn-style registry will install with one command, so
 * the output must stay copy-paste complete (no external imports).
 */

import type { ExportSnippet, ShaderValues } from "../types";

import { hexToRgb01, rgb01ToVec3 } from "../color";

export const gradientSnippet: ExportSnippet = (values: ShaderValues) => {
  const colorA = rgb01ToVec3(hexToRgb01(values.u_colorA as string));
  const colorB = rgb01ToVec3(hexToRgb01(values.u_colorB as string));
  const speed = (values.u_speed as number).toFixed(4);
  const angle = (values.u_angle as number).toFixed(4);

  const code = /* glsl */ `precision highp float;

uniform vec2  u_resolution;
uniform float u_time;

const vec3  COLOR_A = ${colorA};
const vec3  COLOR_B = ${colorB};
const float SPEED   = ${speed};
const float ANGLE   = ${angle};

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float c = cos(ANGLE);
  float s = sin(ANGLE);
  float t = dot(uv - 0.5, vec2(c, s)) + 0.5;
  t += 0.5 * sin(u_time * SPEED);
  vec3 color = mix(COLOR_A, COLOR_B, clamp(t, 0.0, 1.0));
  gl_FragColor = vec4(color, 1.0);
}
`;

  return { language: "glsl", filename: "gradient.frag", code };
};

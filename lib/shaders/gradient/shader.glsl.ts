/**
 * GLSL source for the `gradient` example shader.
 *
 * Kept in its own file so the renderer adapter and the export template share
 * one source of truth. Uniform names here MUST match the `key` fields in
 * `params.ts`.
 */

export const FRAGMENT_SOURCE = /* glsl */ `
precision highp float;

uniform vec2  u_resolution;
uniform float u_time;
uniform vec3  u_colorA;
uniform vec3  u_colorB;
uniform float u_speed;
uniform float u_angle;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;

  // Rotate the gradient axis by u_angle (radians) and animate with u_time.
  float c = cos(u_angle);
  float s = sin(u_angle);
  float t = dot(uv - 0.5, vec2(c, s)) + 0.5;
  t += 0.5 * sin(u_time * u_speed);

  vec3 color = mix(u_colorA, u_colorB, clamp(t, 0.0, 1.0));
  gl_FragColor = vec4(color, 1.0);
}
`;

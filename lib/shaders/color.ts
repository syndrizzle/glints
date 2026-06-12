/**
 * Color helpers shared by renderer adapters and export templates.
 *
 * The `color` param stores values as hex strings (what HeroUI's ColorPicker
 * produces). GLSL wants normalized floats, so convert at the boundary.
 */

/** "#rrggbb" (or "#rgb") -> [r, g, b] in the 0..1 range. */
export function hexToRgb01(hex: string): [number, number, number] {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) {
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const int = parseInt(h.slice(0, 6), 16);
  return [
    ((int >> 16) & 255) / 255,
    ((int >> 8) & 255) / 255,
    (int & 255) / 255,
  ];
}

/** Format an rgb triple as a GLSL `vec3(...)` literal for export snippets. */
export function rgb01ToVec3(rgb: [number, number, number]): string {
  return `vec3(${rgb.map((c) => c.toFixed(4)).join(", ")})`;
}

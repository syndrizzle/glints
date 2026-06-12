/**
 * Control contracts: the bridge between a `ShaderParam` and a HeroUI control.
 *
 * The sidebar maps each `ShaderParam.kind` to exactly one control component.
 * Every control is "controlled": it receives the current value and an onChange,
 * and owns NO state of its own. State lives in the tuner store (see
 * `lib/state/useShaderValues`). This keeps export + canvas + sidebar in sync.
 *
 * IMPLEMENTATION RULES (HeroUI v3)
 * - Use compound components (e.g. `Slider.Track`, `Slider.Thumb`).
 * - Use `onChange` from React Aria controls; for Buttons use `onPress`, never
 *   `onClick`.
 * - Prefer semantic variants over raw colors.
 *
 * kind  -> HeroUI control
 * ----------------------------------
 * float -> Slider
 * int   -> Slider (integer step) or NumberField
 * bool  -> Switch
 * color -> ColorPicker
 * vec2  -> two Sliders (x, y)
 * select-> Select
 */

import type { ShaderParam } from "@/lib/shaders";

/**
 * Generic props every control component receives from the sidebar.
 * `TValue` is the param's value type.
 */
export interface ControlProps<TValue> {
  /** The schema entry this control renders. */
  param: ShaderParam;
  /** Current live value. */
  value: TValue;
  /** Called on every change; the sidebar forwards this to the store. */
  onChange: (value: TValue) => void;
}

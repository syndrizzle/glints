/**
 * ParamControl: the single dispatch point from a `ShaderParam` to its HeroUI
 * control. The sidebar renders one `<ParamControl>` per schema entry; this
 * switch is the ONLY place that knows the kind -> component mapping.
 *
 * Adding a new param kind = add a case here + a control component + a type in
 * `lib/shaders/types.ts`. Nothing else needs to change.
 *
 * NOTE: This is a contract/skeleton. The concrete control components
 * (FloatControl, ColorControl, ...) are intentionally not implemented yet; wire
 * them up when building the UI, following the HeroUI v3 rules in
 * `components/controls/types.ts`.
 */

"use client";

import type { ShaderParam, ShaderValues } from "@/lib/shaders";

export interface ParamControlProps {
  param: ShaderParam;
  value: ShaderValues[string];
  onChange: (value: ShaderValues[string]) => void;
}

export function ParamControl(_props: ParamControlProps) {
  // switch (_props.param.kind) {
  //   case "float": return <FloatControl ... />;   // HeroUI Slider
  //   case "int":   return <IntControl ... />;      // HeroUI Slider / NumberField
  //   case "bool":  return <BoolControl ... />;     // HeroUI Switch
  //   case "color": return <ColorControl ... />;    // HeroUI ColorPicker
  //   case "vec2":  return <Vec2Control ... />;     // two HeroUI Sliders
  //   case "select":return <SelectControl ... />;   // HeroUI Select
  // }
  return null;
}

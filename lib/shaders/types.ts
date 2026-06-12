/**
 * Glints shader module contract.
 *
 * Every shader in Glints is a self-contained *module* that declares:
 *   1. metadata (id, name, description)              -> gallery + routing
 *   2. its tunable parameters as a typed schema       -> auto-generated sidebar controls
 *   3. its GLSL source + a renderer adapter           -> drawn on a <canvas>
 *   4. an export template                             -> the copyable code snippet
 *
 * The app shell never imports a shader directly. It only consumes the
 * `ShaderModule` interface via the registry, so the layout stays fixed while
 * the shader + its config swap. Adding a shader = adding a module + registering
 * it. Nothing in the shell changes.
 */

// ---------------------------------------------------------------------------
// Parameter schema (drives the sidebar controls)
// ---------------------------------------------------------------------------

/**
 * The kinds of tunable parameter a shader can expose. Each kind maps 1:1 to a
 * control in `components/controls/` and to a GLSL uniform type.
 */
export type ParamKind = "float" | "int" | "bool" | "color" | "vec2" | "select";

interface ParamBase<TKind extends ParamKind, TValue> {
  kind: TKind;
  /** Uniform name as it appears in the GLSL source, e.g. "u_speed". */
  key: string;
  /** Human label shown in the sidebar. */
  label: string;
  /** Optional helper text shown under the control. */
  description?: string;
  /** Default value used on first load and by "reset". */
  defaultValue: TValue;
  /** Optional grouping; controls with the same group render together. */
  group?: string;
}

/** A single float uniform rendered as a HeroUI `Slider`. */
export interface FloatParam extends ParamBase<"float", number> {
  min: number;
  max: number;
  step?: number;
}

/** An integer uniform rendered as a `Slider` (whole steps) or `NumberField`. */
export interface IntParam extends ParamBase<"int", number> {
  min: number;
  max: number;
  step?: number;
}

/** A boolean uniform rendered as a HeroUI `Switch`. */
export type BoolParam = ParamBase<"bool", boolean>;

/**
 * An RGB(A) color uniform rendered as a HeroUI `ColorPicker`.
 * Stored as a hex string ("#rrggbb" or "#rrggbbaa"); converted to a vec3/vec4
 * at upload time by the renderer adapter.
 */
export interface ColorParam extends ParamBase<"color", string> {
  /** Whether the color carries an alpha channel (vec4 vs vec3). */
  hasAlpha?: boolean;
}

/** A 2-component uniform (e.g. an offset or direction) rendered as two sliders. */
export interface Vec2Param extends ParamBase<"vec2", [number, number]> {
  min: number;
  max: number;
  step?: number;
}

/**
 * A discrete choice rendered as a HeroUI `Select`. The selected value is an int
 * uniform; `options` maps each int to a label.
 */
export interface SelectParam extends ParamBase<"select", number> {
  options: { value: number; label: string }[];
}

export type ShaderParam =
  | FloatParam
  | IntParam
  | BoolParam
  | ColorParam
  | Vec2Param
  | SelectParam;

/** Ordered list of a shader's tunable parameters. */
export type ShaderParamSchema = readonly ShaderParam[];

/**
 * Runtime values for a shader, keyed by `ShaderParam.key`. Produced from the
 * schema defaults, mutated by the sidebar controls, and read by the renderer
 * and the export template.
 */
export type ShaderValues = Record<string, ShaderParam["defaultValue"]>;

// ---------------------------------------------------------------------------
// Renderer adapter (decouples the canvas from the WebGL library)
// ---------------------------------------------------------------------------

/**
 * Glints does not commit to a single WebGL library. A shader module ships a
 * `createRenderer` factory; the canvas component calls it once with the live
 * GL context wrapper and then drives it. This lets one shader use raw WebGL,
 * another use OGL, another react-three, etc., behind the same interface.
 */
export interface ShaderRenderer {
  /** Called whenever tuned values change. Implementations upload uniforms. */
  setValues(values: ShaderValues): void;
  /** Called on canvas resize. Sizes are in device pixels. */
  resize(width: number, height: number): void;
  /** Render one frame. `time` is seconds since start. */
  frame(time: number): void;
  /** Release GL resources (programs, buffers, textures). */
  dispose(): void;
}

/**
 * Factory a module exposes to build its renderer against a host canvas.
 * Implemented per shader (and may internally pick any GL library).
 */
export type CreateShaderRenderer = (
  canvas: HTMLCanvasElement,
  initialValues: ShaderValues,
) => ShaderRenderer;

// ---------------------------------------------------------------------------
// Export template (the copyable snippet)
// ---------------------------------------------------------------------------

/**
 * Produces the code snippet shown by the "Export" button, inlined with the
 * user's current tuned values. Later this feeds a shadcn-style registry so a
 * shader can be installed with one command, so keep the output a single,
 * self-contained, copy-pasteable string.
 */
export type ExportSnippet = (values: ShaderValues) => {
  /** File/snippet language for syntax highlighting + the copy label. */
  language: "glsl" | "tsx" | "ts";
  /** Suggested file name, e.g. "gradient.frag" or "GradientShader.tsx". */
  filename: string;
  /** The full snippet with tuned values inlined. */
  code: string;
};

// ---------------------------------------------------------------------------
// The module + registry entry
// ---------------------------------------------------------------------------

export interface ShaderModule {
  /** URL-safe, stable id. Used as the `[slug]` route segment. */
  id: string;
  /** Display name for the gallery and tuner header. */
  name: string;
  /** Short, one-line description for the gallery card. */
  description: string;
  /** Optional tags for filtering/search later. */
  tags?: readonly string[];

  /** Tunable parameters; drives the sidebar and the initial values. */
  params: ShaderParamSchema;

  /** Raw GLSL fragment source. The renderer compiles this. */
  fragmentSource: string;
  /** Optional custom vertex source; defaults to a full-screen quad. */
  vertexSource?: string;

  /** Builds the renderer for this shader against a host canvas. */
  createRenderer: CreateShaderRenderer;

  /** Builds the copyable export snippet from current values. */
  toSnippet: ExportSnippet;
}

/** Helper: derive the initial `ShaderValues` from a module's schema. */
export function defaultValues(schema: ShaderParamSchema): ShaderValues {
  const values: ShaderValues = {};
  for (const param of schema) {
    values[param.key] = param.defaultValue;
  }
  return values;
}

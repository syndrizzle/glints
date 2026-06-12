/**
 * Public entry point for the shader system.
 *
 * App code (gallery, tuner route, sidebar, canvas) imports from here only:
 *   import { listShaders, getShader } from "@/lib/shaders";
 *
 * This keeps the shell decoupled from individual shader modules.
 */

export type {
  ShaderModule,
  ShaderParam,
  ShaderParamSchema,
  ShaderValues,
  ShaderRenderer,
  CreateShaderRenderer,
  ExportSnippet,
  ParamKind,
} from "./types";

export { defaultValues } from "./types";
export { listShaders, getShader, shaderIds } from "./registry";

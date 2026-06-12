/**
 * ShaderCanvas: hosts a single shader's <canvas> and drives its renderer.
 *
 * Responsibilities (when implemented):
 * - Create the renderer once via `module.createRenderer(canvas, values)`.
 * - On `values` change, call `renderer.setValues(values)`.
 * - On resize (ResizeObserver + devicePixelRatio), call `renderer.resize(...)`.
 * - Run a requestAnimationFrame loop calling `renderer.frame(timeSeconds)`.
 * - On unmount / module change, call `renderer.dispose()`.
 *
 * The canvas is library-agnostic: it only uses the `ShaderRenderer` interface,
 * so a shader can render with raw WebGL, OGL, react-three, etc.
 *
 * CONTRACT ONLY: render loop + GL lifecycle are intentionally left unimplemented.
 */

"use client";

import type { ShaderModule, ShaderValues } from "@/lib/shaders";

export interface ShaderCanvasProps {
  module: ShaderModule;
  values: ShaderValues;
  /** Whether the animation loop runs. Default true. */
  playing?: boolean;
  className?: string;
}

export function ShaderCanvas(_props: ShaderCanvasProps) {
  // const ref = useRef<HTMLCanvasElement>(null);
  // useEffect(() => { /* create renderer, RAF loop, resize, dispose */ }, [module]);
  // useEffect(() => { renderer.setValues(values); }, [values]);
  // return <canvas ref={ref} className={className} />;
  return null;
}

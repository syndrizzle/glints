/**
 * Tuner state: the single owner of a shader's live, tuned values.
 *
 * One hook instance per tuner page. The sidebar controls write to it, the
 * canvas reads from it (and pushes into the renderer via `setValues`), and the
 * export button reads from it (passing into `module.toSnippet`). This shared
 * ownership is what keeps the three views in sync.
 *
 * Values are initialised from the module's schema defaults, so resetting is
 * just re-deriving the defaults.
 *
 * CONTRACT ONLY: the implementation below is a minimal `useState`-based stub.
 * Swap in a store (Zustand, context + reducer, etc.) when building the UI if
 * cross-component access without prop drilling is needed. Keep this hook's
 * return shape stable so consumers don't change.
 */

"use client";

import { useCallback, useMemo, useState } from "react";

import type { ShaderModule, ShaderValues } from "@/lib/shaders";
import { defaultValues } from "@/lib/shaders";

export interface UseShaderValues {
  /** Current live values, keyed by param key. */
  values: ShaderValues;
  /** Update one param by key. */
  setValue: (key: string, value: ShaderValues[string]) => void;
  /** Reset all params back to the module's schema defaults. */
  reset: () => void;
}

export function useShaderValues(module: ShaderModule): UseShaderValues {
  const initial = useMemo(() => defaultValues(module.params), [module.params]);
  const [values, setValues] = useState<ShaderValues>(initial);

  const setValue = useCallback((key: string, value: ShaderValues[string]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  }, []);

  const reset = useCallback(() => setValues(initial), [initial]);

  return { values, setValue, reset };
}

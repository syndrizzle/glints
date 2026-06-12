/**
 * Tuner (`/shaders/[slug]`): view + tune a single shader.
 *
 * Resolves the module from the registry by slug. If missing, render a 404. The
 * actual interactive tuner (canvas + sidebar + live state) lives in a client
 * component (`ShaderTuner`) because state and WebGL are client-only; this page
 * stays a thin server component that just resolves the module and hands it off.
 *
 * NOTE: Modified Next.js 16 — params handling, `generateStaticParams`, and
 * `notFound()` usage may differ from older versions. Verify against
 * `node_modules/next/dist/docs/` before implementing.
 *
 * CONTRACT ONLY.
 */

import { getShader, shaderIds } from "@/lib/shaders";

export function generateStaticParams() {
  return shaderIds().map((slug) => ({ slug }));
}

export default function ShaderTunerPage({
  params,
}: {
  // In modified Next.js 16, params may be async (a Promise). Verify in docs.
  params: { slug: string };
}) {
  const module = getShader(params.slug);
  // if (!module) notFound();
  // return <ShaderTuner module={module} />;  // client component: canvas + sidebar + useShaderValues
  void module;
  return null;
}

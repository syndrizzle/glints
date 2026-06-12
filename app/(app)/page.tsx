/**
 * Gallery (`/`): lists every registered shader.
 *
 * Reads the registry (never individual modules) and renders a grid of cards,
 * each linking to `/shaders/[id]`. No sidebar here — the shell renders without
 * one for the gallery.
 *
 * CONTRACT ONLY: render the list of `listShaders()` as HeroUI `Card`s linking
 * to the tuner.
 */

import { listShaders } from "@/lib/shaders";

export default function GalleryPage() {
  const shaders = listShaders();
  // Render shaders as a grid of HeroUI <Card> -> <Link href={`/shaders/${s.id}`} />
  void shaders;
  return null;
}

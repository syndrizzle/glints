/**
 * Gallery (`/`): lists every registered shader.
 *
 * Reads the registry (never individual modules) and renders a grid of cards,
 * each linking to `/shaders/[id]`. No sidebar here — the shell renders without
 * one for the gallery.
 *
 * Stays a server component: it only reads `listShaders()` and renders static
 * markup. Navigation is handled by `next/link` wrapping each HeroUI `Card`.
 */

import Link from "next/link";

import { Card } from "@heroui/react";

import { listShaders } from "@/lib/shaders";

export default function GalleryPage() {
  const shaders = listShaders();

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-medium tracking-tight">Shaders</h1>
        <p className="text-foreground-secondary mt-1 text-sm">
          View, tune, and copy WebGL shaders.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shaders.map((shader) => (
          <li key={shader.id}>
            <Link
              href={`/shaders/${shader.id}`}
              className="block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              aria-label={`Open ${shader.name} in the tuner`}
            >
              <Card variant="secondary" className="h-full transition-colors hover:bg-surface">
                <Card.Header>
                  <Card.Title>{shader.name}</Card.Title>
                  <Card.Description>{shader.description}</Card.Description>
                </Card.Header>
                {shader.tags && shader.tags.length > 0 ? (
                  <Card.Footer>
                    <div className="flex flex-wrap gap-1.5">
                      {shader.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-default px-2 py-0.5 text-xs text-default-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Card.Footer>
                ) : null}
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Header: the fixed top chrome shared by every page.
 *
 * Client component because it composes interactive HeroUI elements (the GitHub
 * link uses Button's `render` prop, and <ThemeToggle /> is client-only). Keeping
 * it isolated lets <AppShell> stay a server component that just lays out the
 * shell and passes the routed page through.
 *
 * Layout is a three-column grid so the brand stays optically centered
 * regardless of the left/right control widths: GitHub link (left), brand
 * (center), <ThemeToggle /> (right).
 */

"use client";

import { Github01FreeIcons } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@heroui/react";

import { ThemeToggle } from "@/components/app-shell/ThemeToggle";

const GITHUB_URL = "https://github.com/syndrizzle/glints";

export function Header() {
  return (
    <header className="grid grid-cols-3 items-center border-b border-default px-4 py-3">
      <div className="flex items-center justify-start">
        <Button
          isIconOnly
          variant="ghost"
          size="sm"
          aria-label="View Glints on GitHub"
          render={({ ref: _ref, ...props }) => (
            <a
              {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            />
          )}
        >
          <HugeiconsIcon icon={Github01FreeIcons} size={18} aria-hidden />
        </Button>
      </div>

      <div className="flex items-center justify-center">
        <span className="text-lg font-medium tracking-tight">glints.</span>
      </div>

      <div className="flex items-center justify-end">
        <ThemeToggle />
      </div>
    </header>
  );
}

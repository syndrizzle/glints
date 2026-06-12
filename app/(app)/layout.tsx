/**
 * Persistent app-shell layout (route group `(app)`).
 *
 * Everything under this group shares the same chrome. Because Next.js keeps a
 * shared layout mounted across navigations within the group, the shell does not
 * remount when moving between the gallery (`/`) and a tuner (`/shaders/[slug]`)
 * — only the page content swaps. This is what makes Glints feel like one app.
 *
 * NOTE: This project runs a modified Next.js 16 (see AGENTS.md). Verify the
 * layout/segment conventions against `node_modules/next/dist/docs/` before
 * extending this file.
 */

import type { ReactNode } from "react";

import { AppShell } from "@/components/app-shell/AppShell";

export default function AppLayout({ children }: { children: ReactNode }) {
  return <AppShell>{children}</AppShell>;
}

/**
 * AppShell: the persistent application chrome.
 *
 * Renders the fixed structure shared by every page so it "feels like an app":
 * a header/brand, a sidebar slot on desktop, and a main content region. Only
 * the `children` (the routed page) and the `sidebar` slot change between
 * routes; the shell itself never remounts.
 *
 * The shell takes `sidebar` as a slot rather than rendering a specific shader's
 * controls, so the gallery (no sidebar) and the tuner (shader sidebar) share
 * the same shell.
 *
 * CONTRACT ONLY.
 */

import type { ReactNode } from "react";

export interface AppShellProps {
  /** The routed page content (gallery or tuner canvas). */
  children: ReactNode;
  /** Optional left rail; the tuner passes <ShaderSidebar>, the gallery passes none. */
  sidebar?: ReactNode;
}

export function AppShell(_props: AppShellProps) {
  // Header carries the brand + <ThemeToggle /> (components/app-shell/ThemeToggle).
  // <div className="flex h-dvh flex-col">
  //   <header className="flex items-center justify-between ...">
  //     <span>Glints</span>
  //     <ThemeToggle />
  //   </header>
  //   <div className="flex flex-1 overflow-hidden">
  //     {sidebar ? <aside className="w-80 shrink-0">{sidebar}</aside> : null}
  //     <main className="flex-1 overflow-auto">{children}</main>
  //   </div>
  // </div>
  return null;
}

/**
 * Client providers mounted once at the root.
 *
 * `next-themes` drives light/dark by toggling the `data-theme` attribute on
 * <html> between "light" and "dark" — the exact selectors the Mint theme
 * (`app/themes/mint.css`) keys off. HeroUI v3 needs NO provider of its own.
 */

"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="light"
      themes={["light", "dark"]}
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}

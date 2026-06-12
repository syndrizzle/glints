/**
 * ThemeToggle: light/dark switch backed by next-themes.
 *
 * HeroUI rules: uses `Button` with `onPress` (never onClick), `isIconOnly`, and
 * a semantic `tertiary` variant. Icons are inline SVG to avoid an icon-library
 * dependency.
 *
 * Renders a stable placeholder until mounted so server and client markup match
 * (theme is only known on the client).
 */

"use client";

import { Button } from "@heroui/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      isIconOnly
      variant="tertiary"
      aria-label={
        mounted
          ? `Switch to ${isDark ? "light" : "dark"} theme`
          : "Toggle theme"
      }
      onPress={() => setTheme(isDark ? "light" : "dark")}
    >
      {/* Until mounted, render a fixed icon to keep SSR/CSR markup identical. */}
      {!mounted ? <SunIcon /> : isDark ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
}

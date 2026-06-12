/**
 * ThemeToggle: light/dark switch backed by next-themes.
 *
 * HeroUI rules: uses `Button` with `onPress` (never onClick), `isIconOnly`, and
 * the semantic `ghost` variant (transparent until hover) so the icon shows
 * without a filled background. Icons come from hugeicons (@hugeicons/react +
 * @hugeicons/core-free-icons).
 *
 * Renders a stable placeholder until mounted so server and client markup match
 * (theme is only known on the client).
 */

"use client";

import { Moon02FreeIcons, Sun03FreeIcons } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@heroui/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      isIconOnly
      variant="ghost"
      size="sm"
      aria-label={
        mounted
          ? `Switch to ${isDark ? "light" : "dark"} theme`
          : "Toggle theme"
      }
      onPress={() => setTheme(isDark ? "light" : "dark")}
    >
      {/* Until mounted, render a fixed icon to keep SSR/CSR markup identical. */}
      <HugeiconsIcon
        icon={!mounted ? Sun03FreeIcons : isDark ? Sun03FreeIcons : Moon02FreeIcons}
        size={18}
        aria-hidden
      />
    </Button>
  );
}

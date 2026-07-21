"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { IconButton } from "@/components/ui/IconButton";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <IconButton
      aria-label={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
      variant="ghost"
      onClick={toggleTheme}
      className={className}
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </IconButton>
  );
}

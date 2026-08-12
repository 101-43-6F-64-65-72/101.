"use client";
import { MoonIcon, SunIcon } from "@/components/icons";
import { useTheme } from "@/components/theme-provider";
export function ThemeToggle() { const { theme, toggleTheme } = useTheme(); return <button type="button" onClick={toggleTheme} className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] text-[var(--foreground)] transition-colors hover:border-[var(--accent)]" aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>{theme === "light" ? <MoonIcon className="h-4 w-4" /> : <SunIcon className="h-4 w-4" />}</button>; }

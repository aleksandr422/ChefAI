import { useTheme } from "@core/hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label="Toggle theme"
      aria-pressed={isDark}
      onClick={toggleTheme}
    >
      <span className="icon" aria-hidden="true">{isDark ? "☀️" : "🌙"}</span>
    </button>
  );
}

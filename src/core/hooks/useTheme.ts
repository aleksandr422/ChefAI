import { useEffect } from "react";
import { useAppStore } from "../store/useAppStore";

export function useTheme() {
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const setTheme = useAppStore((s) => s.setTheme);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return { theme, toggleTheme, setTheme };
}

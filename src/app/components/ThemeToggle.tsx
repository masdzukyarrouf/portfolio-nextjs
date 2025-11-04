import { useTheme } from "@/app/providers/ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg border dark:border-gray-600 hover:bg-gray-300  transition text-gray-900 dark:text-white dark:bg-gray-800 dark:hover:bg-gray-400"
    >
      {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}

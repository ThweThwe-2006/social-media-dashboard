import { useTheme } from "../Context/ThemeContext";

export function ThemeToggle() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className="flex items-center justify-between gap-3 pt-4 sm:pt-0 border-t border-slate-300/70 dark:border-slate-700/70 sm:border-0">
      <label
        htmlFor="theme-toggle"
        className="text-sm font-bold text-[#63687e] dark:text-[#8b97c6] cursor-pointer select-none"
      >
        Dark Mode
      </label>

      <button
        id="theme-toggle"
        type="button"
        role="switch"
        aria-checked={darkMode}
        onClick={toggleTheme}
        className="group relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center rounded-full p-1 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3e89c] bg-gradient-to-r from-[#378fe6] to-[#3e89c] dark:from-[#378fe6] dark:to-[#3e89c] [&[aria-checked='false']]:bg-none [&[aria-checked='false']]:bg-[#aeb3cb] hover:[&[aria-checked='false']]:bg-gradient-to-r hover:[&[aria-checked='false']]:from-[#378fe6] hover:[&[aria-checked='false']]:to-[#3e89c]"
      >
        <span
          className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white dark:bg-[#1e202a] transition-transform duration-200 ${
            darkMode ? "translate-x-0" : "translate-x-6"
          }`}
        />
      </button>
    </div>
  );
}

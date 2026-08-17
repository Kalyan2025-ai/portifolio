import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ThemeToggle = ({ className = "" }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className={`p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
        isDark
          ? "bg-slate-800/80 border-slate-700 text-amber-300 hover:bg-slate-700 hover:text-amber-200 shadow-sm"
          : "bg-slate-100 border-slate-300 text-indigo-600 hover:bg-slate-200 shadow-sm"
      } ${className}`}
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
};

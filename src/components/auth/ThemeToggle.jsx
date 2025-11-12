// src/components/auth/ThemeToggle.jsx
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-yellow-400 
                 hover:bg-gray-300 dark:hover:bg-gray-600 
                 transition-all duration-200 
                 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 
                 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-900"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
}
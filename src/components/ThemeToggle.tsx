import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { Theme } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="relative inline-flex items-center justify-center w-16 h-8 bg-gray-200 dark:bg-gray-700 rounded-full transition-all duration-500 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950 shadow-lg hover:shadow-xl group"
      aria-label="Toggle theme"
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 rounded-full bg-gradient-to-r transition-all duration-500 ${
        theme === 'dark' 
          ? 'from-indigo-500 to-purple-600 opacity-100' 
          : 'from-yellow-400 to-orange-500 opacity-100'
      }`}></div>
      
      {/* Toggle circle */}
      <div
        className={`relative w-7 h-7 bg-white dark:bg-gray-800 rounded-full shadow-2xl transform transition-all duration-500 flex items-center justify-center group-hover:scale-110 ${
          theme === 'dark' ? 'translate-x-4' : '-translate-x-4'
        }`}
      >
        {theme === 'dark' ? (
          <Moon className="w-4 h-4 text-indigo-600 group-hover:rotate-12 transition-transform duration-300" />
        ) : (
          <Sun className="w-4 h-4 text-orange-500 group-hover:rotate-12 transition-transform duration-300" />
        )}
      </div>
    </button>
  );
};
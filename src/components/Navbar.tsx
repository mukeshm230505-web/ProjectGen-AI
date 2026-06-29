import React from "react";
import { Sparkles, Sun, Moon, ArrowLeft, BookOpen } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onBack?: () => void;
  title?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onBack,
  title,
}) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              id="nav-back-btn"
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-900 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors duration-200"
              title="Go Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 dark:shadow-indigo-500/10">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <span className="font-sans font-extrabold tracking-tight text-lg bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-900 dark:from-white dark:via-indigo-200 dark:to-white bg-clip-text text-transparent">
                ProjectGen AI
              </span>
              <span className="ml-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30">
                Mentor v1.2
              </span>
            </div>
          </div>
        </div>

        {title && (
          <div className="hidden md:flex items-center gap-2 text-sm text-gray-500 dark:text-slate-400 max-w-xs lg:max-w-md truncate font-medium bg-gray-100 dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-gray-200/50 dark:border-slate-800/50">
            <BookOpen className="w-4 h-4 text-indigo-500 flex-shrink-0" />
            <span className="truncate">{title}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          {/* Light/Dark Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            id="theme-toggle-btn"
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-900 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-all duration-200"
            aria-label="Toggle Theme"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-indigo-600" />
            )}
          </button>
          
          <a
            href="https://ai.studio/build"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center text-xs text-indigo-600 dark:text-indigo-400 font-semibold px-3 py-1.5 rounded-lg border border-indigo-100 dark:border-indigo-900/30 bg-indigo-50/50 dark:bg-indigo-950/30 hover:bg-indigo-100 dark:hover:bg-indigo-950/50 transition-colors"
          >
            SaaS Dashboard
          </a>
        </div>
      </div>
    </header>
  );
};

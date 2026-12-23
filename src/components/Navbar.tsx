import React, { useEffect, useState } from 'react';
import { BarChart3, BookOpen, Layers, LayoutDashboard, Moon, Sun, Timer } from 'lucide-react';

export type NavTab = 'dashboard' | 'mini' | 'sectional' | 'topics' | 'analytics';

interface NavbarProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
  totalQuestions: number;
  completedCount: number;
}

const THEME_KEY = 'afcatprepp_theme';

function WndrrMark({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="5" width="3.5" height="3.5" rx="1" fill="currentColor" />
      <rect x="7" y="10.5" width="3.5" height="3.5" rx="1" fill="currentColor" />
      <rect x="10.25" y="15.5" width="3.5" height="3.5" rx="1" fill="currentColor" />
      <rect x="13.5" y="10.5" width="3.5" height="3.5" rx="1" fill="currentColor" />
      <rect x="18.5" y="5" width="3.5" height="3.5" rx="1" fill="currentColor" />
    </svg>
  );
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onNavigate,
  totalQuestions,
  completedCount,
}) => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const navItems: Array<{ id: NavTab; label: string; icon: React.ReactNode }> = [
    { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'mini', label: 'Mini AFCAT', icon: <Layers className="h-4 w-4" /> },
    { id: 'sectional', label: 'Sectional & Full', icon: <Timer className="h-4 w-4" /> },
    { id: 'topics', label: 'Topics', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="h-4 w-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f4f4f6]/85 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-black/80">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="group flex flex-col items-start text-left focus:outline-none"
        >
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#d71921] animate-glyph-pulse dark:bg-[#ff2d37]" />
            <span className="font-nothing text-xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
              afcatprepp
            </span>
          </span>
          <sub className="mt-0.5 inline-flex items-center gap-1.5 text-[10px] font-medium tracking-wider text-zinc-500 lowercase dark:text-zinc-400">
            <WndrrMark className="h-3 w-3 text-zinc-800 transition-transform duration-300 group-hover:translate-x-0.5 dark:text-zinc-200" />
            <span>powered by wndrr</span>
          </sub>
        </button>

        <nav className="order-3 flex w-full items-center gap-1 overflow-x-auto rounded-full border border-black/10 bg-white/80 p-1 md:order-2 md:w-auto dark:border-white/10 dark:bg-[#0c0c0e]">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-zinc-950 text-white shadow-xs dark:bg-white dark:text-black'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="order-2 flex items-center gap-2.5 md:order-3">
          <div className="hidden items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600 font-mono-num sm:flex dark:border-white/10 dark:bg-[#0c0c0e] dark:text-zinc-300">
            <span>{totalQuestions.toLocaleString()} Qs</span>
            <span className="opacity-30">•</span>
            <span>{completedCount} Done</span>
          </div>

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-900 transition-all duration-200 hover:border-black/30 active:scale-95 dark:border-white/15 dark:bg-[#0c0c0e] dark:text-white dark:hover:border-white/35"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#ff2d37]" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-zinc-900" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

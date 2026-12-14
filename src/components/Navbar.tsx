import React from 'react';
import {
  BarChart3,
  BookOpen,
  Compass,
  Layers,
  Plane,
  Target,
} from 'lucide-react';

export type NavTab = 'dashboard' | 'mini' | 'sectional' | 'topics' | 'analytics';

interface NavbarProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
  totalQuestions: number;
  completedCount: number;
}

const NAV_ITEMS: Array<{ id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'dashboard', label: 'Overview', icon: Compass },
  { id: 'mini', label: 'Mini AFCATs', icon: Target },
  { id: 'sectional', label: 'Sectional & Full', icon: Layers },
  { id: 'topics', label: 'Topic Practice', icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onNavigate,
  totalQuestions,
  completedCount,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
            <Plane className="h-5 w-5 text-sky-400" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="whitespace-nowrap text-base font-bold tracking-tight text-slate-900">
                AFCAT Command Prep
              </span>
              <span className="hidden whitespace-nowrap rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700 border border-sky-200 lg:inline-block">
                PYQ 2011–2025
              </span>
            </div>
            <p className="whitespace-nowrap text-xs text-slate-500">
              {totalQuestions.toLocaleString()} Solved PYQs • +3 / -1 Official Marking
            </p>
          </div>
        </button>

        <nav className="hidden shrink-0 items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
                {item.id === 'analytics' && completedCount > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                      active ? 'bg-sky-500 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {completedCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Nav */}
      <div className="flex overflow-x-auto border-t border-slate-100 px-3 py-1.5 md:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};

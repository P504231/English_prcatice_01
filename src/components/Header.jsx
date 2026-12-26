import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Moon, Sun, Search, BookOpenCheck, Menu } from 'lucide-react';

export default function Header({ theme, toggleTheme, streak, onOpenMobileNav }) {
  const [jumpId, setJumpId] = useState('');
  const navigate = useNavigate();

  const handleJump = (e) => {
    e.preventDefault();
    const num = parseInt(jumpId, 10);
    if (num >= 1 && num <= 700) {
      navigate(`/practice/${num}`);
      setJumpId('');
    } else if (jumpId.trim()) {
      navigate(`/practice?q=${encodeURIComponent(jumpId.trim())}`);
      setJumpId('');
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md px-4 lg:px-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileNav}
          className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Open Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="lg:hidden flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <BookOpenCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <span>GrammarMaster 700</span>
        </div>
        <form onSubmit={handleJump} className="hidden sm:flex items-center relative w-64 md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input
            type="text"
            value={jumpId}
            onChange={(e) => setJumpId(e.target.value)}
            placeholder="Jump to Q# (1-700) or search..."
            className="w-full pl-9 pr-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </form>
      </div>

      <div className="flex items-center gap-3">
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-semibold"
          title="Current Daily Study Streak"
        >
          <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span>{streak || 0}d streak</span>
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          aria-label="Toggle Theme"
          title="Toggle Light / Dark Mode"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
        </button>
      </div>
    </header>
  );
}

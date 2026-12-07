/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { memo } from 'react';
import { Compass, Sparkles } from 'lucide-react';
import { STUDIO_NAVIGATION } from '../config/studioNavigation';
import { StudioTab } from '../types/studio';

interface NavbarProps {
  activeTab: StudioTab;
  setActiveTab: (tab: StudioTab) => void;
  onLaunchSandbox: () => void;
}

export const Navbar: React.FC<NavbarProps> = memo(({ activeTab, setActiveTab, onLaunchSandbox }) => {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 lg:gap-8 px-4 sm:px-6 lg:px-8 py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors">
      {/* Zone 1: Brand wordmark */}
      <div className="flex min-w-0 items-center gap-3 shrink-0 cursor-pointer" onClick={() => setActiveTab('lab')}>
        <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
          <Compass className="w-5 h-5" />
        </div>
        <div>
          <span className="block max-w-[calc(100vw-8rem)] truncate text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
            Artiliadin & Pleccative
          </span>
          <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 tracking-wider uppercase block">
            Polarity Studio
          </span>
        </div>
      </div>

      {/* Zone 2: Nav links */}
      <nav className="order-3 flex min-w-0 w-full items-center gap-5 lg:gap-6 text-sm font-medium text-slate-600 dark:text-slate-300 overflow-x-auto pb-0.5 lg:order-none lg:w-auto lg:flex-1 lg:justify-center">
        {STUDIO_NAVIGATION.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`whitespace-nowrap shrink-0 transition-colors py-1 ${
              activeTab === item.id
                ? 'text-indigo-600 dark:text-indigo-400 font-semibold border-b-2 border-indigo-600 dark:border-indigo-400'
                : 'hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Zone 3: Primary action */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={onLaunchSandbox}
          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition-all whitespace-nowrap shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Launch Lab</span>
        </button>
      </div>
    </header>
  );
});

Navbar.displayName = 'Navbar';

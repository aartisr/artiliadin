/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { PolarityLab } from './components/PolarityLab';
import { MathematicalDefense } from './components/MathematicalDefense';
import { ApplicationsView } from './components/ApplicationsView';
import { TutorWorkbench } from './components/TutorWorkbench';
import { PresentationView } from './components/PresentationView';
import { Compass, Shield, Zap } from 'lucide-react';
import { StudioTab } from './types/studio';

const FOOTER_SIGNALS = [
  { label: 'Riemannian Manifold Invariant', icon: Shield, tone: 'text-indigo-500' },
  { label: '60FPS Tensor Simulation', icon: Zap, tone: 'text-emerald-500' },
] as const;

const PUBLIC_LINKS = [
  { label: 'Documentation', href: 'https://aartisr.github.io/artiliadin/' },
  { label: 'GitHub Wiki', href: 'https://github.com/aartisr/artiliadin/wiki' },
  { label: 'Source', href: 'https://github.com/aartisr/artiliadin' },
] as const;

export default function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>('defense');
  const openLab = useCallback(() => setActiveTab('lab'), []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#090d16] text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLaunchSandbox={openLab}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {activeTab === 'lab' && <PolarityLab />}
        {activeTab === 'defense' && <MathematicalDefense />}
        {activeTab === 'applications' && <ApplicationsView />}
        {activeTab === 'tutor' && <TutorWorkbench />}
        {activeTab === 'presentation' && <PresentationView onOpenLab={() => setActiveTab('lab')} />}
      </main>

      {/* Clean Institutional Footer */}
      <footer className="bg-white px-4 py-8 transition-colors sm:px-8 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Compass className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold text-slate-900 dark:text-white">
              Artiliadin & Pleccative Polarity Studio
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {FOOTER_SIGNALS.map(({ label, icon: Icon, tone }) => (
              <span key={label} className="flex items-center gap-1.5">
                <Icon className={`h-3.5 w-3.5 ${tone}`} />
                <span>{label}</span>
              </span>
            ))}
          </div>

          <div>
            <span>© 2026 Artiliadin Mathematical Foundation</span>
            <nav aria-label="Public project links" className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 md:justify-end">
              {PUBLIC_LINKS.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="text-indigo-600 underline-offset-2 hover:underline dark:text-indigo-400">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
};

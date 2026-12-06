/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { PolarityLab } from './components/PolarityLab';
import { MathematicalDefense } from './components/MathematicalDefense';
import { ApplicationsView } from './components/ApplicationsView';
import { TutorWorkbench } from './components/TutorWorkbench';
import { PresentationView } from './components/PresentationView';
import { Compass, Shield, Zap } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('defense');

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#090d16] text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLaunchSandbox={() => setActiveTab('lab')}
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
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-8 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Compass className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold text-slate-900 dark:text-white">
              Artiliadin & Pleccative Polarity Studio
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-indigo-500" />
              <span>Riemannian Manifold Invariant</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-emerald-500" />
              <span>60FPS Tensor Simulation</span>
            </span>
          </div>

          <div>
            <span>© 2026 Artiliadin Mathematical Foundation</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

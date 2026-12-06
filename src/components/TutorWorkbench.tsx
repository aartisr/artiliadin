/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TUTOR_MODULES } from '../domain/mathEngine';
import { MathView } from './MathView';
import { BookOpen, Sparkles, CheckCircle } from 'lucide-react';

export const TutorWorkbench: React.FC = () => {
  const [activeLevel, setActiveLevel] = useState<'Intuitive' | 'Undergraduate' | 'Nobel Laureate'>('Intuitive');

  const currentModule = TUTOR_MODULES.find(m => m.level === activeLevel) || TUTOR_MODULES[0];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-2">
          <span>Interactive Socratic Workbench</span>
          <span>·</span>
          <span>Progressive Tutoring</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Guided Tutoring & Formal Proofs
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
          Master Artiliadin Theory and Pleccative numbers step-by-step from everyday analogies to rigorous Nobel-caliber tensor topology.
        </p>
      </div>

      {/* Level Selector Tabs */}
      <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl max-w-lg">
        {(['Intuitive', 'Undergraduate', 'Nobel Laureate'] as const).map(level => (
          <button
            key={level}
            onClick={() => setActiveLevel(level)}
            className={`flex-1 py-2 px-4 text-xs font-semibold rounded-xl transition-all ${
              activeLevel === level
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            {level} Tier
          </button>
        ))}
      </div>

      {/* Active Tutor Content Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-8">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                {activeLevel} Pedagogy Tier
              </span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {currentModule.title}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-semibold">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Core Concept Verified</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Conceptual Analogy & Intuition
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
              {currentModule.analogy}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Formal Mathematical Derivation
            </h3>
            <div className="space-y-4 bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentModule.formalText}
              </p>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-indigo-600 dark:text-indigo-400 text-center">
                <MathView latex={currentModule.keyEquation} display={true} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

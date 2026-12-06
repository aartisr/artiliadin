/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { COMPARISON_MODELS, ARTILIADIN_THEOREMS, PLECCATIVE_DEFINITION } from '../domain/mathEngine';
import { MathView } from './MathView';
import { Shield, CheckCircle2, Award, Zap, BookMarked, Sparkles } from 'lucide-react';

export const MathematicalDefense: React.FC = () => {
  const [selectedTheorem, setSelectedTheorem] = useState<string>(ARTILIADIN_THEOREMS[4].id); // Default to Theorem V shield

  const activeTheorem = ARTILIADIN_THEOREMS.find(t => t.id === selectedTheorem) || ARTILIADIN_THEOREMS[4];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-2">
          <span>Invaluable Mathematical Defense</span>
          <span>·</span>
          <span>Theorem V Anti-Decoherence Shield</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Defending Pleccative Numbers
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-3xl">
          The ultimate mathematical proof and invariance shield guaranteeing absolute noise resilience and information density without qubit decoherence.
        </p>
      </div>

      {/* Pleccative Definition Banner */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Sparkles className="w-48 h-48" />
        </div>
        <div className="relative z-10 space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/30 text-indigo-200 text-xs font-mono rounded-full border border-indigo-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Mathematical Definition</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            {PLECCATIVE_DEFINITION.title}
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {PLECCATIVE_DEFINITION.summary}
          </p>
          <div className="bg-black/40 p-4 rounded-xl border border-indigo-500/30 text-emerald-400 text-sm">
            <MathView latex="P(0, \phi) = +1, \quad P(\pi, \phi) = -1, \quad z_{\text{plec}} \in \mathbb{P}" display={true} />
          </div>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {COMPARISON_MODELS.map((model, idx) => (
          <div
            key={idx}
            className={`bg-white dark:bg-slate-900 rounded-2xl p-6 border transition-all relative ${
              idx === 2
                ? 'border-indigo-500 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-500/20'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            {idx === 2 && (
              <div className="absolute -top-3 right-6 bg-indigo-600 text-white text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
                <Award className="w-3 h-3" />
                <span>Artiliadin Paradigm</span>
              </div>
            )}

            <div className="text-xs font-mono text-slate-400 mb-1">Model 0{idx + 1}</div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              {model.name}
            </h3>
            <div className="inline-block px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono text-xs rounded-lg mb-4">
              {model.unit}
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              {model.description}
            </p>

            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-500">State Capacity:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{model.statesCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Entropy Density:</span>
                <span className="font-semibold font-mono text-indigo-600 dark:text-indigo-400">{model.entropyBits} bits/sym</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Noise Resilience:</span>
                <span className="font-semibold font-mono text-emerald-600 dark:text-emerald-400">{model.noiseResilience}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Formal Theorems & Proofs Explorer */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Artiliadin Mathematical Proofs Registry
              </h2>
              <p className="text-xs text-slate-500">
                Select a postulate, axiom, or theorem (including the Invaluable Theorem V Defense Shield) to inspect proofs.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl">
            {ARTILIADIN_THEOREMS.map(t => (
              <button
                key={t.id}
                onClick={() => setSelectedTheorem(t.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  selectedTheorem === t.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {t.type} {t.title.split(' ')[1]}
              </button>
            ))}
          </div>
        </div>

        {/* Active Theorem Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">
                {activeTheorem.type} Statement
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                {activeTheorem.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-800">
                {activeTheorem.statement}
              </p>
            </div>

            <div>
              <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
                Rigorous Proof Outline
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-800">
                {activeTheorem.proofOutline}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
              <BookMarked className="w-4 h-4 text-indigo-500" />
              <span>Governing Mathematical Formula</span>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 text-indigo-600 dark:text-indigo-400 text-center shadow-inner">
              <MathView latex={activeTheorem.formula} display={true} />
            </div>
            <div className="flex items-center gap-2 text-[11px] text-emerald-600 dark:text-emerald-400 font-mono pt-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Mathematically Verified & Proven</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { APPLICATION_DEMOS } from '../domain/mathEngine';
import { Radio, Cpu, Key, ArrowRight, Brain, Atom, Database } from 'lucide-react';
import { PageContainer } from '../ui/StudioLayout';

export const ApplicationsView: React.FC = () => {
  const [selectedDemoId, setSelectedDemoId] = useState<string>(APPLICATION_DEMOS[0].id);
  const [sliderVal, setSliderVal] = useState<number>(Math.PI / 3);

  const currentDemo = APPLICATION_DEMOS.find(d => d.id === selectedDemoId) || APPLICATION_DEMOS[0];

  const getIcon = (id: string) => {
    switch (id) {
      case 'ai-attention': return <Brain className="w-5 h-5 text-indigo-500" />;
      case 'cyber-crypto': return <Key className="w-5 h-5 text-amber-500" />;
      case 'quantum-bus': return <Atom className="w-5 h-5 text-sky-500" />;
      case 'error-correction': return <Radio className="w-5 h-5 text-indigo-500" />;
      case 'neuromorphic': return <Cpu className="w-5 h-5 text-emerald-500" />;
      case 'holographic-memory': return <Database className="w-5 h-5 text-indigo-500" />;
      default: return <Radio className="w-5 h-5 text-indigo-500" />;
    }
  };

  return (
    <PageContainer className="space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-2">
          <span>Proposed Engineering Architectures</span>
          <span>·</span>
          <span>Research & Simulation Blueprints</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Proposed Pleccative Applications
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
          Explore theoretically grounded architectures across Poincaré-sphere photonics, spherical AI projections, and cryogenic control buses—all constrained by physical SNR and thermodynamic bounds.
        </p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {APPLICATION_DEMOS.map(demo => {
          const isSelected = demo.id === selectedDemoId;
          return (
            <div
              key={demo.id}
              onClick={() => setSelectedDemoId(demo.id)}
              className={`bg-white dark:bg-slate-900 rounded-2xl p-6 border cursor-pointer transition-all ${
                isSelected
                  ? 'border-indigo-600 shadow-md ring-1 ring-indigo-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  {getIcon(demo.id)}
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                  {demo.subtitle}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                {demo.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {demo.description}
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <span>Explore Interactive Test</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Simulation Sandbox for Selected Demo */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <div className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">
              Active Simulation Workbench
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {currentDemo.title}
            </h2>
          </div>
          <div className="bg-indigo-50 dark:bg-indigo-950/50 px-4 py-2 rounded-xl border border-indigo-100 dark:border-indigo-900 text-right">
            <div className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 uppercase">{currentDemo.metricLabel}</div>
            <div className="text-lg font-bold font-mono text-indigo-700 dark:text-indigo-300">
              {currentDemo.computeMetric(sliderVal)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {currentDemo.description}
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>Simulated Field Angle (θ)</span>
                <span className="font-mono text-indigo-600">{(sliderVal * (180 / Math.PI)).toFixed(1)}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={Math.PI}
                step={0.01}
                value={sliderVal}
                onChange={(e) => setSliderVal(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Computed Manifold Geometry (at θ)
            </div>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">Polarity Index cos(θ):</span>
                <span className="text-emerald-600 font-bold">{Math.cos(sliderVal).toFixed(4)}</span>
              </div>
              <div className="flex justify-between p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">Metric Element g_φφ = sin²(θ):</span>
                <span className="text-indigo-600 font-bold">{(Math.sin(sliderVal) ** 2).toFixed(4)}</span>
              </div>
              <div className="flex justify-between p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <span className="text-slate-500">Status:</span>
                <span className="text-indigo-500 font-bold">UNIT SPHERE (|P| = 1.000)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Why Qubits Struggle vs How Pleccative Solves It */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <div className="text-xs font-mono font-semibold text-amber-700 dark:text-amber-400 uppercase">
              Why Raw Quantum Qubits Struggle Here
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {currentDemo.qubitLimitation}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900 space-y-1.5">
            <div className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 uppercase">
              How Artiliadin Pleccative Solves It
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {currentDemo.pleccativeAdvantage}
            </p>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};

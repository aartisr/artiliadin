/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PleccativeState, computePleccativeState } from '../domain/mathEngine';
import { PolarityCanvas } from '../visualizers/PolarityCanvas';
import { Sliders, Activity, Cpu, ShieldCheck, RefreshCw } from 'lucide-react';

export const PolarityLab: React.FC = () => {
  const [theta, setTheta] = useState<number>(Math.PI / 4); // 45 degrees
  const [phi, setPhi] = useState<number>(0.0);
  const [radius, setRadius] = useState<number>(1.0);
  const [canvasMode, setCanvasMode] = useState<'manifold' | 'comparison' | 'interference'>('comparison');

  const state: PleccativeState = computePleccativeState(theta, phi, radius);

  const handleReset = () => {
    setTheta(Math.PI / 4);
    setPhi(0.0);
    setRadius(1.0);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">
      {/* Hero Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-2">
            <span>Artiliadin Theory Workbench</span>
            <span>·</span>
            <span>Pleccative Continuum Field P(θ,φ)</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Polarity Lab & Interactive Manifold
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            Explore continuous polarity angles beyond binary bits and quantum qubits. Drag sliders to adjust Riemannian curvature and observe real-time tensor density.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setCanvasMode('comparison')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              canvasMode === 'comparison'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Comparison Matrix
          </button>
          <button
            onClick={() => setCanvasMode('manifold')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              canvasMode === 'manifold'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Riemannian Manifold
          </button>
          <button
            onClick={() => setCanvasMode('interference')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              canvasMode === 'interference'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Signal Interference
          </button>
        </div>
      </div>

      {/* Main Grid: Visualizer + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Canvas Visualizer (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Live Spatial Projection
              </span>
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-indigo-600 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Default</span>
              </button>
            </div>
            <PolarityCanvas state={state} mode={canvasMode} />
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Activity className="w-3.5 h-3.5 text-indigo-500" />
                <span>Polarity Index</span>
              </div>
              <div className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                {state.polarityIndex > 0 ? `+${state.polarityIndex}` : state.polarityIndex}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Range [-1.0, +1.0]</div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Cpu className="w-3.5 h-3.5 text-emerald-500" />
                <span>Information Entropy</span>
              </div>
              <div className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                {state.entropy} bits
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Artiliadin Differential</div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Sliders className="w-3.5 h-3.5 text-amber-500" />
                <span>Tensor Density</span>
              </div>
              <div className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                {state.tensorDensity}x
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">vs. Classical Bit</div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
                <span>Coherence Score</span>
              </div>
              <div className="text-lg font-bold font-mono text-slate-900 dark:text-white">
                {state.coherenceScore}%
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Decoherence Resistant</div>
            </div>
          </div>
        </div>

        {/* Right Column: Parameter Controls (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Pleccative Field Parameters
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Adjust continuous Riemannian manifold coordinates to evaluate Artiliadin conservation equations.
            </p>
          </div>

          {/* Theta Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Polarity Angle (θ): {(theta * (180 / Math.PI)).toFixed(1)}°
              </span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">
                {theta.toFixed(3)} rad
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.PI}
              step={0.01}
              value={theta}
              onChange={(e) => setTheta(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>0° (+1 Pole)</span>
              <span>90° (Equator)</span>
              <span>180° (-1 Pole)</span>
            </div>
          </div>

          {/* Phi Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Phase Rotation (φ): {(phi * (180 / Math.PI)).toFixed(1)}°
              </span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                {phi.toFixed(3)} rad
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.PI * 2}
              step={0.01}
              value={phi}
              onChange={(e) => setPhi(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>0°</span>
              <span>180°</span>
              <span>360°</span>
            </div>
          </div>

          {/* Radius Magnitude Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Manifold Radius Magnitude (r)
              </span>
              <span className="font-mono text-amber-600 dark:text-amber-400">
                {radius.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min={0.5}
              max={2.0}
              step={0.05}
              value={radius}
              onChange={(e) => setRadius(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />
          </div>

          {/* Equation Breakdown Box */}
          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
              Governing Equation
            </div>
            <div className="font-mono text-xs text-indigo-600 dark:text-indigo-400 bg-white dark:bg-slate-900 p-2.5 rounded border border-slate-200 dark:border-slate-800 overflow-x-auto">
              z<sub>plec</sub> = {radius} · P({(theta * (180 / Math.PI)).toFixed(0)}°, {(phi * (180 / Math.PI)).toFixed(0)}°)
            </div>
            <div className="text-[11px] text-slate-500 leading-relaxed">
              Real component: <span className="font-mono text-slate-700 dark:text-slate-300">{state.real.toFixed(4)}</span> | Imaginary component: <span className="font-mono text-slate-700 dark:text-slate-300">{state.imag.toFixed(4)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

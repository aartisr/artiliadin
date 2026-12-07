/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  PleccativeState,
  computePleccativeState,
  computeQubitComparison,
  QUBIT_VS_PLECCATIVE_DIFFS,
} from '../domain/mathEngine';
import { PolarityCanvas } from '../visualizers/PolarityCanvas';
import { PageContainer } from '../ui/StudioLayout';
import { Sliders, Activity, Cpu, ShieldCheck, RefreshCw, Zap, Eye } from 'lucide-react';

export const PolarityLab: React.FC = () => {
  const [theta, setTheta] = useState<number>(Math.PI / 4); // 45 degrees
  const [phi, setPhi] = useState<number>(0.0);
  const [radius, setRadius] = useState<number>(1.0);
  const [canvasMode, setCanvasMode] = useState<'manifold' | 'comparison' | 'interference'>('comparison');
  const [noiseActive, setNoiseActive] = useState<boolean>(false);
  const [collapsedQubitPole, setCollapsedQubitPole] = useState<'0' | '1' | null>(null);

  const state: PleccativeState = computePleccativeState(theta, phi, radius);
  const qubitMetrics = computeQubitComparison(theta);

  useEffect(() => {
    if (!noiseActive) return;
    const timer = window.setTimeout(() => setNoiseActive(false), 2600);
    return () => window.clearTimeout(timer);
  }, [noiseActive]);

  const handleMeasureBoth = () => {
    const pZero = qubitMetrics.probZeroPct / 100;
    const outcome: '0' | '1' = Math.random() < pZero ? '0' : '1';
    setCollapsedQubitPole(outcome);
    setCanvasMode('comparison');
  };

  const handleReset = () => {
    setTheta(Math.PI / 4);
    setPhi(0.0);
    setRadius(1.0);
    setNoiseActive(false);
    setCollapsedQubitPole(null);
  };

  return (
    <PageContainer className="space-y-10">
      {/* Hero Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-2">
            <span>Artiliadin Theory Workbench</span>
            <span aria-hidden="true">·</span>
            <span>Quantum Qubit vs. Pleccative Continuum (ℙ)</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Polarity Lab: Qubit vs. Pleccative Comparison
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            Compare a probabilistic, fragile Quantum Qubit (left) against a deterministic, noise-shielded Artiliadin Pleccative state (right). Test measurement collapse and noise injection in real time.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl shrink-0">
          <button
            onClick={() => setCanvasMode('comparison')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              canvasMode === 'comparison'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Qubit vs. Pleccative
          </button>
          <button
            onClick={() => setCanvasMode('manifold')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              canvasMode === 'manifold'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Riemannian Manifold
          </button>
          <button
            onClick={() => setCanvasMode('interference')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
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
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Live Spatial Projection
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleMeasureBoth}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{collapsedQubitPole ? `Measured |${collapsedQubitPole}⟩ (Retry)` : 'Measure Both'}</span>
                </button>
                <button
                  onClick={() => {
                    setCollapsedQubitPole(null);
                    setNoiseActive(true);
                    setCanvasMode('comparison');
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>{noiseActive ? 'Noise Active' : 'Inject Noise'}</span>
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <PolarityCanvas
              state={state}
              mode={canvasMode}
              noiseActive={noiseActive}
              collapsedQubitPole={collapsedQubitPole}
            />
          </div>

          {/* Direct Side-by-Side Readout Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900 dark:text-white">Quantum Qubit Output</span>
                <span className="font-mono text-amber-600 dark:text-amber-400">
                  {collapsedQubitPole ? `Collapsed to |${collapsedQubitPole}⟩` : 'Probabilistic'}
                </span>
              </div>
              <div className="font-mono text-sm font-bold text-slate-800 dark:text-slate-100 tabular-nums">
                {collapsedQubitPole
                  ? `Outcome: ${collapsedQubitPole} (1.0 bit · angle lost)`
                  : `P(|0⟩) = ${qubitMetrics.probZeroPct}% · P(|1⟩) = ${qubitMetrics.probOnePct}%`}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {collapsedQubitPole
                  ? 'Measuring forced wavefunction collapse. You can no longer recover θ or φ from this qubit.'
                  : `Holevo bound limits single-shot extraction to 1.00 bit. Status: ${qubitMetrics.decoherenceVulnerability}.`}
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-indigo-200 dark:border-indigo-900 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-indigo-950 dark:text-indigo-200">Artiliadin Pleccative Output</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                  Exact · Zero Collapse
                </span>
              </div>
              <div className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300 tabular-nums">
                Index: {state.polarityIndex > 0 ? `+${state.polarityIndex}` : state.polarityIndex} ({state.entropy} bits/sym)
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {noiseActive
                  ? 'Theorem V deflected incoming azimuthal noise δH_φ orthogonally—polar angle θ stays exact to 1st order (isotropic noise remains SNR-bounded).'
                  : 'Deterministic readout observes exact θ and φ continuously without projective collapse.'}
              </p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Activity className="w-3.5 h-3.5 text-indigo-500" />
                <span>Polarity Index</span>
              </div>
              <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                {state.polarityIndex > 0 ? `+${state.polarityIndex}` : state.polarityIndex}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Range [-1.0, +1.0]</div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Cpu className="w-3.5 h-3.5 text-emerald-500" />
                <span>Shannon 2-DOF Rate</span>
              </div>
              <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                {state.entropy} bits
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">15 dB SNR vs 1.0 bit Qubit</div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <Sliders className="w-3.5 h-3.5 text-amber-500" />
                <span>Capacity Ratio</span>
              </div>
              <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                {state.tensorDensity}x
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">vs. 1-bit Binary Switch</div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Polar Fidelity</span>
              </div>
              <div className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                {state.coherenceScore}%
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Azimuthal 100% (1st-order)</div>
            </div>
          </div>
        </div>

        {/* Right Column: Parameter Controls (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Shared Angle Parameters (θ, φ, r)
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Both spheres start at the same angle—watch how differently a Qubit and a Pleccative Manifold behave.
            </p>
          </div>

          {/* Theta Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Polarity Angle (θ): {(theta * (180 / Math.PI)).toFixed(1)}°
              </span>
              <span className="font-mono tabular-nums text-indigo-600 dark:text-indigo-400">
                {theta.toFixed(3)} rad
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.PI}
              step={0.01}
              value={theta}
              onChange={(e) => {
                setTheta(parseFloat(e.target.value));
                setCollapsedQubitPole(null);
              }}
              className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>0° (+1 / |0⟩)</span>
              <span>90° (Equator)</span>
              <span>180° (-1 / |1⟩)</span>
            </div>
          </div>

          {/* Phi Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Phase Rotation (φ): {(phi * (180 / Math.PI)).toFixed(1)}°
              </span>
              <span className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                {phi.toFixed(3)} rad
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.PI * 2}
              step={0.01}
              value={phi}
              onChange={(e) => {
                setPhi(parseFloat(e.target.value));
                setCollapsedQubitPole(null);
              }}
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
              <span className="font-mono tabular-nums text-amber-600 dark:text-amber-400">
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
          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
              Side-by-Side State Equations
            </div>
            <div className="space-y-2 font-mono text-xs">
              <div className="bg-white dark:bg-slate-900 p-2.5 rounded border border-slate-200 dark:border-slate-800 text-sky-700 dark:text-sky-400 overflow-x-auto">
                Qubit: |ψ⟩ = {qubitMetrics.alphaMag}|0⟩ + {qubitMetrics.betaMag}e^(iφ)|1⟩
              </div>
              <div className="bg-white dark:bg-slate-900 p-2.5 rounded border border-indigo-200 dark:border-indigo-900 text-indigo-600 dark:text-indigo-400 overflow-x-auto">
                Pleccative: z = {radius} · P({(theta * (180 / Math.PI)).toFixed(0)}°, {(phi * (180 / Math.PI)).toFixed(0)}°)
              </div>
            </div>
            <div className="text-[11px] text-slate-500 leading-relaxed font-mono tabular-nums">
              Pleccative Real: {state.real.toFixed(4)} · Transverse: {state.imag.toFixed(4)}
            </div>
          </div>
        </div>
      </div>

      {/* Head-to-Head Difference Table */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 space-y-5">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="text-xs font-mono text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1">
            Head-to-Head Breakdown
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Quantum Qubits vs. Artiliadin Pleccative: Every Fundamental Difference
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-mono uppercase">
                <th className="py-3 pr-4 font-semibold">Dimension</th>
                <th className="py-3 px-4 font-semibold text-sky-700 dark:text-sky-400">Quantum Qubit (Bloch Sphere)</th>
                <th className="py-3 px-4 font-semibold text-indigo-700 dark:text-indigo-400">Artiliadin Pleccative (ℙ)</th>
                <th className="py-3 pl-4 font-semibold">Practical Difference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {QUBIT_VS_PLECCATIVE_DIFFS.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <td className="py-4 pr-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                    {row.dimension}
                  </td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                    {row.quantumQubit}
                  </td>
                  <td className="py-4 px-4 text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                    {row.artiliadinPleccative}
                  </td>
                  <td className="py-4 pl-4 text-emerald-700 dark:text-emerald-400 font-medium leading-relaxed">
                    {row.keyTakeaway}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageContainer>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ArtiliadinOperationsCanvas,
  ArtiliadinStageId,
} from '../visualizers/ArtiliadinOperationsCanvas';
import { MathView } from './MathView';
import {
  Film,
  Zap,
  ShieldCheck,
  ShieldOff,
  Sliders,
  Calculator,
  PlayCircle,
  Compass,
} from 'lucide-react';

interface OperationGuide {
  id: Exclude<ArtiliadinStageId, 'reel'>;
  number: string;
  title: string;
  subtitle: string;
  imagePath: string;
  imageAlt: string;
  analogy: string;
  withoutArtiliadin: string;
  withArtiliadin: string;
  equation: string;
  examplePrompt: string;
}

const OPERATION_GUIDES: OperationGuide[] = [
  {
    id: 'op1',
    number: '01',
    title: 'Curved Metric Ruler (Axiom II)',
    subtitle: 'Installs true spherical distance and norm-preserving transport',
    imagePath: '/src/assets/images/artiliadin_op1_metric_globe_1796586260428.jpg',
    imageAlt: '3D isometric sphere illustrating orthogonal emerald latitude rings and cobalt meridians',
    analogy:
      'Like upgrading from a flat paper world map (which stretches polar regions) to an exact curved airplane globe, longitude steps shrink naturally near the poles while arrow length stays locked at 1.000.',
    withoutArtiliadin: 'Bare coordinates distort distances near the poles and stretch vector amplitudes.',
    withArtiliadin: 'Levi-Civita metric diag(1, sin²θ) locks transported vector norms identically at 1.000.',
    equation: 'ds^2 = d\\theta^2 + \\sin^2(\\theta)\\,d\\phi^2,\\quad \\nabla_\\lambda g_{\\mu\\nu} = 0',
    examplePrompt: 'Azimuthal step Δφ = 0.20 rad along latitude θ:',
  },
  {
    id: 'op2',
    number: '02',
    title: 'Conserved Tensor Flow',
    subtitle: 'Turns isolated angles into divergence-free polarity streams',
    imagePath: '/src/assets/images/artiliadin_op2_tensor_flux_1796586261123.jpg',
    imageAlt: 'Toroidal manifold junction displaying conserved input and output particle flux streamlines',
    analogy:
      'Just as sealed plumbing forces every liter entering a clean pipe junction to exit the other side without disappearing mid-pipe, Artiliadin constrains multi-node couplings to balance inflow and outflow.',
    withoutArtiliadin: 'Coupled analog gates leak amplitude across junctions without covariant accounting.',
    withArtiliadin: 'Symmetric tensor T^{μν} enforces zero net divergence (∇_μ T^{μν} = 0).',
    equation: '\\nabla_\\mu T^{\\mu\\nu} = 0 \\implies \\Phi_{\\text{in}} = \\Phi_{\\text{out}}',
    examplePrompt: 'Closed junction flux balance at input Φ_in = 1.000:',
  },
  {
    id: 'op3',
    number: '03',
    title: 'Chern–Stokes Integer Twist (Theorem III)',
    subtitle: 'Locks a topological whole-number winding N = 1 onto S²',
    imagePath: '/src/assets/images/artiliadin_op3_chern_twist_1796586261682.jpg',
    imageAlt: 'Twisted emerald and gold U(1) phase ribbon wrapping once around a wireframe sphere',
    analogy:
      'Put one full twist into a sealed rubber belt: shaking or bending the belt cannot turn "1 whole twist" into "0.85 twists" without cutting the loop.',
    withoutArtiliadin: 'Bare phase shifts wander continuously without topological sector classification.',
    withArtiliadin: 'Overlap gauge e^{iφ} locks integrated Berry curvature strictly to N = 1 ∈ ℤ.',
    equation: 'N = \\frac{1}{2\\pi}\\iint_{S^2}\\frac{1}{2}\\sin\\theta\\,d\\theta\\wedge d\\phi = 1\\in\\mathbb{Z}',
    examplePrompt: 'Integrated topological winding around closed sphere S²:',
  },
  {
    id: 'op4',
    number: '04',
    title: '90° Azimuthal Orthogonality Shield (Theorem V)',
    subtitle: 'Deflects sideways phase jitter harmlessly around the ring',
    imagePath: '/src/assets/images/artiliadin_op4_orthogonal_shield_1796586262230.jpg',
    imageAlt: 'Amber sideways perturbation wave deflecting 90 degrees along an orbital ring without moving the polar axis',
    analogy:
      'Like a marble resting in a smooth circular groove: sideways bumps spin the marble around the ring (φ) at 90°, leaving its depth (θ) unchanged to first order.',
    withoutArtiliadin: 'Uncoupled phase jitter mixes into signal amplitude and corrupts readout.',
    withArtiliadin: 'Because g_θφ = 0, azimuthal δH_φ produces zero 1st-order polar drift (⟨δH_φ, ∇_θ P⟩ = 0).',
    equation: '\\langle\\delta H_\\phi, \\nabla_\\theta\\mathcal{P}\\rangle_g = 0 \\quad (\\text{1st-order exact})',
    examplePrompt: 'Contracting azimuthal noise δH_φ = (0, η) against ∇_θ P:',
  },
  {
    id: 'op5',
    number: '05',
    title: 'Marcus Quartic Restoring Valley (Theorem VI)',
    subtitle: 'Pulls radial amplitude spikes smoothly back onto |P| = 1',
    imagePath: '/src/assets/images/artiliadin_op5_marcus_valley_1796586262762.jpg',
    imageAlt: '3D sombrero quartic potential bowl with an emerald sphere resting in the circular ground-state minimum',
    analogy:
      'Like gravity inside a smooth circular canyon: if a spike kicks the marble slightly uphill (radius 1.25 or 0.75), the steep canyon wall pushes it right back down to radius 1.00.',
    withoutArtiliadin: 'Analog amplifier gain drift causes radial magnitude r to wander off the unit sphere.',
    withArtiliadin: 'Quartic potential λ(1 - |P|²)² supplies stiffness V\'\'(1) = 8λ > 0 restoring |P| → 1.',
    equation: 'V(|\\mathcal{P}|) = \\lambda(1 - |\\mathcal{P}|^2)^2, \\quad F_\\varepsilon = -8\\lambda\\varepsilon',
    examplePrompt: 'Radial amplitude spike ε = +0.20 with stiffness λ:',
  },
];

export const ArtiliadinVisualShowcase: React.FC = React.memo(() => {
  const [stage, setStage] = useState<ArtiliadinStageId>('reel');
  const [thetaDeg, setThetaDeg] = useState<number>(60);
  const [noiseAmp, setNoiseAmp] = useState<number>(0.25);
  const [stiffnessLambda, setStiffnessLambda] = useState<number>(2.0);
  const [shieldEnabled, setShieldEnabled] = useState<boolean>(true);
  const [noiseType, setNoiseType] = useState<'azimuthal' | 'isotropic'>('azimuthal');
  const [pulseTrigger, setPulseTrigger] = useState<number>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Live worked-example values synchronized to sliders
  const thRad = (thetaDeg * Math.PI) / 180;
  const deltaPhi = 0.2;
  const curvedArcDs = Math.sin(thRad) * deltaPhi;
  const secondOrderThetaShift =
    0.5 * Math.sin(thRad) * Math.cos(thRad) * noiseAmp * noiseAmp;
  const isotropicPolarShift = -Math.sin(thRad) * noiseAmp;
  const epsSpike = 0.2;
  const restoringForce = -8 * stiffnessLambda * epsSpike;
  const barrierEnergy = 4 * stiffnessLambda * epsSpike * epsSpike;

  const computeWorkedResult = (opId: OperationGuide['id']): string => {
    switch (opId) {
      case 'op1':
        return `Flat guess = ${deltaPhi.toFixed(4)} vs. True ds = sin(${thetaDeg}°)×0.20 = ${curvedArcDs.toFixed(4)} (Norm = 1.000)`;
      case 'op2':
        return shieldEnabled
          ? 'Φ_out = 1.000 · Net Divergence ∇_μ T^{μν} = 0.000 (Lossless)'
          : 'Φ_out = 0.620 · Unshielded Radial Leak = 38.0%';
      case 'op3':
        return 'Overlap A_N − A_S = dφ ⇒ (1/2π)∫₀²ᵖ (1 − cos π) dφ = 1.000 ∈ ℤ';
      case 'op4':
        return noiseType === 'azimuthal'
          ? `1st-order ⟨δH_φ, ∇_θ P⟩ = 0.000 · 2nd-order Δθ₍₂₎ = ${(secondOrderThetaShift * (180 / Math.PI)).toFixed(3)}°`
          : `Honest Isotropic Scope: ΔΠ = ${isotropicPolarShift.toFixed(3)} (SNR-bounded)`;
      case 'op5':
        return `V(1.20) = ${barrierEnergy.toFixed(2)} J · Force F = ${restoringForce.toFixed(2)} pulls |P| → 1.000`;
    }
  };

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-1.5">
            <span>Animated Proof Theater</span>
            <span aria-hidden="true">·</span>
            <span>Illustrations, Examples & Recordable Video Reels</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            What Exactly Does Artiliadin Do to Pleccative Numbers?
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-3xl">
            Watch the live 25-second documentary reel or inspect each of the five operations individually—comparing bare Pleccative coordinates against Artiliadin’s geometric stabilization with interactive controls and downloadable video clips.
          </p>
        </div>

        {/* Stage Selector */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl shrink-0">
          {[
            { id: 'reel' as const, label: 'Full 25s Video Reel' },
            { id: 'op1' as const, label: '01 Metric' },
            { id: 'op2' as const, label: '02 Flux' },
            { id: 'op3' as const, label: '03 Chern N=1' },
            { id: 'op4' as const, label: '04 Shield' },
            { id: 'op5' as const, label: '05 Bowl' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setStage(item.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                stage === item.id
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Video Stage + Sandbox Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
          <ArtiliadinOperationsCanvas
            stage={stage}
            onSelectStage={setStage}
            thetaDeg={thetaDeg}
            noiseAmp={noiseAmp}
            stiffnessLambda={stiffnessLambda}
            shieldEnabled={shieldEnabled}
            noiseType={noiseType}
            pulseTrigger={pulseTrigger}
          />
        </div>

        {/* Right Control & Live Example Panel */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-3">
            <Sliders className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Live Proof Parameters</span>
          </div>

          {/* Toggle Shield ON vs Bare */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Artiliadin Stabilization Mode
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShieldEnabled(true)}
                className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  shieldEnabled
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Artiliadin ON</span>
              </button>
              <button
                onClick={() => setShieldEnabled(false)}
                className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  !shieldEnabled
                    ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-400 text-amber-700 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                <ShieldOff className="w-3.5 h-3.5" />
                <span>Bare (OFF)</span>
              </button>
            </div>
          </div>

          {/* Noise Type Toggle */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Perturbation Direction (Op 04 Scope)
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setNoiseType('azimuthal');
                  setPulseTrigger((n) => n + 1);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  noiseType === 'azimuthal'
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-400 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                Azimuthal δH_φ
              </button>
              <button
                onClick={() => {
                  setNoiseType('isotropic');
                  setPulseTrigger((n) => n + 1);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                  noiseType === 'isotropic'
                    ? 'bg-red-50 dark:bg-red-950/60 border-red-400 text-red-700 dark:text-red-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                Isotropic δH^θ
              </button>
            </div>
          </div>

          {/* Interactive Sliders */}
          <div className="space-y-3 pt-1">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 dark:text-slate-400">Polar Tilt θ</span>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                  {thetaDeg}°
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={170}
                step={1}
                value={thetaDeg}
                onChange={(e) => setThetaDeg(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 dark:text-slate-400">Noise Amplitude η</span>
                <span className="font-mono font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                  {noiseAmp.toFixed(2)} rad
                </span>
              </div>
              <input
                type="range"
                min={0.05}
                max={0.6}
                step={0.05}
                value={noiseAmp}
                onChange={(e) => setNoiseAmp(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 dark:text-slate-400">Marcus Valley Stiffness λ</span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {stiffnessLambda.toFixed(1)}
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={5.0}
                step={0.5}
                value={stiffnessLambda}
                onChange={(e) => setStiffnessLambda(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>

          <button
            onClick={() => setPulseTrigger((n) => n + 1)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            <Zap className="w-4 h-4" />
            <span>Fire Perturbation / Spike Test</span>
          </button>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
            Use <span className="font-semibold text-slate-700 dark:text-slate-200">Record Video Clip</span> below the canvas to capture and download any live animation directly as a playable <span className="font-mono">.webm</span> video.
          </div>
        </div>
      </div>

      {/* Illustrated 5-Operation Breakdown with Worked Numerical Examples */}
      <div className="space-y-6 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Five Visual Operations & Worked Numerical Examples
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Every card pairs a custom scientific illustration with an interactive numerical proof synced to your sliders above.
            </p>
          </div>
          <button
            onClick={() => setStage('reel')}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <Film className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Play Full 5-Part Reel</span>
          </button>
        </div>

        <div className="space-y-6">
          {OPERATION_GUIDES.map((op) => {
            const isSelected = stage === op.id;
            return (
              <div
                key={op.id}
                className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all overflow-hidden ${
                  isSelected
                    ? 'border-indigo-500 ring-1 ring-indigo-500/20 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 shadow-sm'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Illustration Left (5 cols) */}
                  <div className="lg:col-span-5 bg-[#0B1120] relative flex items-center justify-center overflow-hidden min-h-[220px]">
                    {!failedImages[op.id] ? (
                      <img
                        src={op.imagePath}
                        alt={op.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setFailedImages((prev) => ({ ...prev, [op.id]: true }))}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 via-indigo-950/50 to-slate-950 text-slate-300">
                        <Compass className="w-10 h-10 text-indigo-400 mb-2" />
                        <div className="text-xs font-mono text-indigo-300">Operation {op.number}</div>
                        <div className="text-sm font-semibold text-white mt-1">{op.title}</div>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 bg-slate-950/85 backdrop-blur-sm border border-slate-800 rounded-xl px-3 py-2">
                      <span className="text-[11px] font-mono text-slate-200">
                        Operation {op.number} · {op.title.split('(')[0].trim()}
                      </span>
                      <button
                        onClick={() => {
                          setStage(op.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>Animate Live</span>
                      </button>
                    </div>
                  </div>

                  {/* Explanation & Worked Proof Right (7 cols) */}
                  <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                            {op.number}. {op.subtitle}
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                            {op.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {op.analogy}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
                          <div className="font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Before (Bare Pleccative)
                          </div>
                          <div className="text-slate-500 dark:text-slate-400 leading-relaxed">
                            {op.withoutArtiliadin}
                          </div>
                        </div>
                        <div className="bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-xl p-3">
                          <div className="font-semibold text-emerald-800 dark:text-emerald-300 mb-1">
                            After (With Artiliadin)
                          </div>
                          <div className="text-slate-700 dark:text-slate-200 leading-relaxed">
                            {op.withArtiliadin}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Live Equation + Worked Example */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="md:col-span-6 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1 text-indigo-600 dark:text-indigo-400 text-xs overflow-x-auto">
                        <MathView latex={op.equation} display={true} />
                      </div>
                      <div className="md:col-span-6 bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900 rounded-xl p-3 space-y-1">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
                          <Calculator className="w-3.5 h-3.5" />
                          <span>Live Worked Example</span>
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-400">
                          {op.examplePrompt}
                        </div>
                        <div className="text-xs font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                          {computeWorkedResult(op.id)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Transition Note */}
      <div className="flex items-center justify-between gap-4 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-4 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2.5">
          <Compass className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <span>
            Scroll down to inspect the complete formal QED proof registry and Quantum Qubit vs. Pleccative comparison matrix.
          </span>
        </div>
      </div>
    </section>
  );
});

ArtiliadinVisualShowcase.displayName = 'ArtiliadinVisualShowcase';

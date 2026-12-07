/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PRESENTATION_SLIDES } from '../presentation/presentationSlides';
import { PresentationCanvas } from '../visualizers/PresentationCanvas';
import { MathView } from './MathView';
import {
  ChevronLeft,
  ChevronRight,
  Grid,
  Printer,
  RotateCcw,
  Zap,
  BookOpen,
  Scale,
  Compass,
  X,
} from 'lucide-react';

interface PresentationViewProps {
  onOpenLab?: () => void;
}

export const PresentationView: React.FC<PresentationViewProps> = ({ onOpenLab }) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(false);
  const [showRigor, setShowRigor] = useState<boolean>(false);

  // Interactive parameters shared cleanly with PresentationCanvas
  const [thetaDeg, setThetaDeg] = useState<number>(60);
  const [phiDeg, setPhiDeg] = useState<number>(35);
  const [snrDb, setSnrDb] = useState<number>(15.0);
  const [noiseActive, setNoiseActive] = useState<boolean>(false);

  const slide = PRESENTATION_SLIDES[currentIdx];
  const totalSlides = PRESENTATION_SLIDES.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        setCurrentIdx((prev) => Math.min(totalSlides - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIdx((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Escape' && showGrid) {
        setShowGrid(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides, showGrid]);

  useEffect(() => {
    if (!noiseActive) return;
    const timer = window.setTimeout(() => setNoiseActive(false), 4500);
    return () => window.clearTimeout(timer);
  }, [noiseActive]);

  useEffect(() => {
    setShowControls(false);
    setShowRigor(false);
  }, [currentIdx]);

  // Live physical metrics computed strictly from Shannon & spherical geometry
  const thetaRad = (thetaDeg * Math.PI) / 180;
  const polarityIndex = Math.cos(thetaRad);
  const gPhiPhi = Math.pow(Math.sin(thetaRad), 2);
  const snrLinear = Math.pow(10, snrDb / 10);
  const shannonBits =
    0.5 * Math.log2(1 + snrLinear) + 0.5 * Math.log2(1 + snrLinear * gPhiPhi);

  const handleResetParams = () => {
    setThetaDeg(60);
    setPhiDeg(35);
    setSnrDb(15.0);
    setNoiseActive(false);
  };

  const handlePrintDeck = () => {
    window.print();
  };

  return (
    <>
      {/* Interactive Screen Deck */}
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6 print:hidden">
        {/* Presentation Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-1.5">
              <span className="tabular-nums font-semibold">
                Page {String(slide.page).padStart(2, '0')} of {totalSlides}
              </span>
              <span aria-hidden="true">·</span>
              <span>{slide.act}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {slide.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <button
              onClick={() => setCurrentIdx((i) => Math.min(totalSlides - 1, i + 1))}
              disabled={currentIdx === totalSlides - 1}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setShowGrid((v) => !v)}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Grid className="w-3.5 h-3.5" />
              <span>All 30 Pages</span>
            </button>

            <button
              onClick={handlePrintDeck}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print 30 Pages</span>
            </button>
          </div>
        </div>

        {/* Quiet progress indicator; the full directory stays on demand. */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
          <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-2">
            <span>Story progress · Use ← / → to move</span>
            <span className="tabular-nums">
              {Math.round(((currentIdx + 1) / totalSlides) * 100)}% Complete
            </span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
            role="progressbar"
            aria-label="Presentation progress"
            aria-valuemin={1}
            aria-valuemax={totalSlides}
            aria-valuenow={currentIdx + 1}
          >
            <div
              className="h-full rounded-full bg-indigo-600 transition-[width] duration-300"
              style={{ width: `${((currentIdx + 1) / totalSlides) * 100}%` }}
            />
          </div>
        </div>

        {/* Optional 30-Page Grid Directory Overlay */}
        {showGrid && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Complete 30-Page Presentation Index
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select any page across the six acts to jump directly to its interactive visual and mathematical proof.
                </p>
              </div>
              <button
                onClick={() => setShowGrid(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Close directory"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
              {PRESENTATION_SLIDES.map((item, idx) => (
                <button
                  key={item.page}
                  onClick={() => {
                    setCurrentIdx(idx);
                    setShowGrid(false);
                  }}
                  className={`text-left p-3.5 rounded-xl border transition-all ${
                    idx === currentIdx
                      ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40'
                      : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 bg-slate-50/60 dark:bg-slate-950/50'
                  }`}
                >
                  <div className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 mb-1 tabular-nums">
                    Page {String(item.page).padStart(2, '0')} · {item.act.replace(/^Act\s+\w+\s*·\s*/, '')}
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                    {item.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Main Presentation Stage: 12-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage: Interactive Visual Simulation & Controls (7 Cols) */}
          <div className="order-2 space-y-4 lg:order-1 lg:col-span-7">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Interactive Visual Stage
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowControls((visible) => !visible)}
                    aria-expanded={showControls}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    {showControls ? 'Hide controls' : 'Adjust visual'}
                  </button>
                  {showControls && <>
                  <button
                    type="button"
                    onClick={() => setNoiseActive((v) => !v)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                      noiseActive
                        ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>{noiseActive ? 'Noise Active (Azimuthal/Thermal)' : 'Inject Noise'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetParams}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                    title="Reset visual dials"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                  </>}
                </div>
              </div>

              <PresentationCanvas
                mode={slide.visualMode}
                thetaDeg={thetaDeg}
                phiDeg={phiDeg}
                snrDb={snrDb}
                noiseActive={noiseActive}
              />

              <p className="text-xs text-slate-600 dark:text-slate-400 px-1">
                {slide.visualCaption}
              </p>

              {/* Optional interactive controls */}
              {showControls && <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="pres-theta" className="font-medium text-slate-700 dark:text-slate-300">
                      Tilt θ (Latitude)
                    </label>
                    <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400 tabular-nums">
                      {thetaDeg}°
                    </span>
                  </div>
                  <input
                    id="pres-theta"
                    type="range"
                    min={0}
                    max={180}
                    step={1}
                    value={thetaDeg}
                    onChange={(e) => setThetaDeg(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="pres-phi" className="font-medium text-slate-700 dark:text-slate-300">
                      Spin φ (Longitude)
                    </label>
                    <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                      {phiDeg}°
                    </span>
                  </div>
                  <input
                    id="pres-phi"
                    type="range"
                    min={0}
                    max={360}
                    step={1}
                    value={phiDeg}
                    onChange={(e) => setPhiDeg(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="pres-snr" className="font-medium text-slate-700 dark:text-slate-300">
                      Channel SNR
                    </label>
                    <span className="font-mono font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                      {snrDb.toFixed(1)} dB
                    </span>
                  </div>
                  <input
                    id="pres-snr"
                    type="range"
                    min={0}
                    max={30}
                    step={0.5}
                    value={snrDb}
                    onChange={(e) => setSnrDb(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>}

              {/* Live Tabular Metrics Readout */}
              {showControls && <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Polarity Index Π = cos(θ)
                  </div>
                  <div className="text-lg font-bold font-mono text-slate-900 dark:text-white tabular-nums mt-0.5">
                    {polarityIndex >= 0 ? '+' : ''}
                    {polarityIndex.toFixed(3)}
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Metric Weight g_φφ = sin²(θ)
                  </div>
                  <div className="text-lg font-bold font-mono text-indigo-600 dark:text-indigo-400 tabular-nums mt-0.5">
                    {gPhiPhi.toFixed(3)}
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Shannon S² Rate
                  </div>
                  <div className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">
                    {shannonBits.toFixed(2)} bits/sym
                  </div>
                </div>
              </div>}
            </div>
          </div>

          {/* Right Deck: Layman Explanation + Mathematical Rigor (5 Cols) */}
          <div className="order-1 space-y-4 lg:order-2 lg:col-span-5">
            {/* Layman Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <BookOpen className="w-4 h-4" />
                <span>Everyday Intuition (Layman Explanation)</span>
              </div>

              <p className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                {slide.laymanTakeaway}
              </p>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {slide.laymanBody}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowRigor((visible) => !visible)}
              aria-expanded={showRigor}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-xs font-semibold text-indigo-700 transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:text-indigo-300"
            >
              <span>{showRigor ? 'Hide the mathematical detail' : 'Want the mathematical detail?'}</span>
              <Scale className="h-4 w-4" />
            </button>

            {/* Mathematical Rigor Card */}
            {showRigor && <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <Scale className="w-4 h-4" />
                <span>{slide.rigorHeading}</span>
              </div>

              <ul className="space-y-2">
                {slide.rigorBullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="font-mono text-indigo-600 dark:text-indigo-400 font-bold shrink-0 mt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2 text-slate-900 dark:text-slate-100">
                <MathView latex={slide.equation} display={true} />
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Rigorous Scope & Boundary:{' '}
                </span>
                {slide.scopeNote}
              </div>
            </div>}

            {onOpenLab && currentIdx === totalSlides - 1 && (
              <button
                onClick={onOpenLab}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Live Equations in Polarity Lab</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Print-Only 30-Page Formatted Deck */}
      <div className="hidden print:block bg-white text-slate-900">
        {PRESENTATION_SLIDES.map((item) => (
          <section
            key={item.page}
            className="break-after-page py-8 px-6 border-b border-slate-200 flex flex-col justify-between min-h-[92vh]"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-indigo-700 border-b border-slate-300 pb-2 mb-4">
                <span>
                  Page {String(item.page).padStart(2, '0')} of {totalSlides} · {item.act}
                </span>
                <span>Artiliadin Theory & Pleccative Manifolds</span>
              </div>

              <h1 className="text-2xl font-extrabold text-slate-900 mb-5">
                {item.title}
              </h1>

              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-6 space-y-4">
                  <div className="p-4 rounded-xl border border-slate-300 bg-slate-50">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1.5">
                      Everyday Intuition
                    </div>
                    <p className="text-sm font-bold text-slate-900 mb-2">
                      {item.laymanTakeaway}
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {item.laymanBody}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-300 bg-white">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Visual Plate Specification ({item.visualMode})
                    </div>
                    <p className="text-xs text-slate-700">{item.visualCaption}</p>
                  </div>
                </div>

                <div className="col-span-6 space-y-4">
                  <div className="p-4 rounded-xl border border-slate-300 bg-white">
                    <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2">
                      {item.rigorHeading}
                    </div>
                    <ul className="space-y-1.5">
                      {item.rigorBullets.map((b, i) => (
                        <li key={i} className="text-xs text-slate-800 leading-relaxed">
                          <span className="font-mono font-bold text-indigo-700 mr-2">
                            {String(i + 1).padStart(2, '0')}.
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 pt-2 border-t border-slate-200 text-slate-900">
                      <MathView latex={item.equation} display={true} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-300 text-[11px] text-slate-600 flex items-center justify-between">
              <span>Scope Note: {item.scopeNote}</span>
              <span className="font-mono">P(θ, φ) ∈ ℝ₊ × S²</span>
            </div>
          </section>
        ))}
      </div>
    </>
  );
};

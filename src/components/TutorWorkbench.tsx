/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  TUTOR_CURRICULUM,
  TIER_DESCRIPTIONS,
  TUTOR_GLOSSARY,
  TutorTier,
} from '../tutor-engine/tutorCurriculum';
import { MathView } from './MathView';
import { LaymanComparisonStage3D, LessonVisualCanvas } from '../visualizers/TutorVisuals3D';
import { PageContainer } from '../ui/StudioLayout';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  Calculator,
  Sparkles,
  Zap,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';

const TIER_LABELS: Record<TutorTier, string> = {
  Intuitive: 'Start Here',
  Undergraduate: 'Build the Math',
  'Nobel Laureate': 'Research Depth',
};

export const TutorWorkbench: React.FC = () => {
  const [activeTier, setActiveTier] = useState<TutorTier>('Intuitive');
  const [lessonIndex, setLessonIndex] = useState<number>(0);
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>({});
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<string>(TUTOR_GLOSSARY[0].term);
  const [showSandbox, setShowSandbox] = useState(false);
  const [showGlossary, setShowGlossary] = useState(false);

  // Interactive Layman Analogy Playground State
  const [dimmerDeg, setDimmerDeg] = useState<number>(60); // 0° (+1) to 180° (-1)
  const [phiDeg, setPhiDeg] = useState<number>(35); // 0° to 360° phase spin
  const [noiseBumpActive, setNoiseBumpActive] = useState<boolean>(false);
  const [qubitDriftDeg, setQubitDriftDeg] = useState<number>(0);

  const lessons = TUTOR_CURRICULUM[activeTier];
  const currentLesson = lessons[lessonIndex] || lessons[0];
  const tierMeta = TIER_DESCRIPTIONS[activeTier];

  // Reset quiz selection when switching lesson or tier
  useEffect(() => {
    setSelectedOptionIdx(null);
  }, [activeTier, lessonIndex]);

  // Simulate realistic qubit instability when user triggers "Simulate Noise Bump"
  useEffect(() => {
    if (!noiseBumpActive) {
      setQubitDriftDeg(0);
      return;
    }
    const timer = window.setTimeout(() => {
      setNoiseBumpActive(false);
    }, 1800);

    const wobble = Math.round((Math.random() - 0.5) * 140);
    setQubitDriftDeg(wobble === 0 ? 58 : wobble);

    return () => window.clearTimeout(timer);
  }, [noiseBumpActive]);

  const handleTierChange = (tier: TutorTier) => {
    setActiveTier(tier);
    setLessonIndex(0);
  };

  const handleAnswerSelect = (idx: number, isCorrect: boolean) => {
    setSelectedOptionIdx(idx);
    if (isCorrect) {
      setCompletedLessons((prev) => ({ ...prev, [currentLesson.id]: true }));
    }
  };

  const dimmerRad = (dimmerDeg * Math.PI) / 180;
  const pleccativeValue = Math.cos(dimmerRad);
  const classicalSnapped = pleccativeValue >= 0 ? '+1 (ON)' : '-1 (OFF)';
  const classicalLostPrecision = Math.abs(pleccativeValue) < 0.98;
  const completedCount = lessons.filter((l) => completedLessons[l.id]).length;

  const activeGlossaryItem =
    TUTOR_GLOSSARY.find((g) => g.term === activeGlossaryTerm) || TUTOR_GLOSSARY[0];

  return (
    <PageContainer className="space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-2">
            <span>Guided Tutoring Workbench</span>
            <span aria-hidden="true">·</span>
            <span>Plain-English to Formal Proofs</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white text-balance">
            Learn Pleccative Numbers Step by Step
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl leading-relaxed">
            Start with an interactive everyday dimmer analogy, decode every mathematical symbol in plain English, follow concrete worked numbers, and test your intuition.
          </p>
        </div>

        {/* Tier Selector */}
        <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
            {(['Intuitive', 'Undergraduate', 'Nobel Laureate'] as const).map((tier) => (
              <button
                key={tier}
                onClick={() => handleTierChange(tier)}
                className={`py-2 px-4 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  activeTier === tier
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {TIER_LABELS[tier]}
              </button>
            ))}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-700 dark:text-slate-300">{tierMeta.audience}</span>
            <span aria-hidden="true"> · </span>
            <span className="font-mono tabular-nums">
              {completedCount}/{lessons.length} checked
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Layman Playground: Switch vs. Coin vs. Pleccative Dimmer */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
              <Lightbulb className="w-4 h-4" />
              <span>Interactive Layman Sandbox</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              See It in Action: Wall Switch vs. Spinning Coin vs. Pleccative Dimmer
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Slide the dimmer between Positive (+1) and Negative (-1), then click &ldquo;Simulate Noise Bump&rdquo; to see why Pleccative geometry wins.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowSandbox((visible) => !visible)}
              aria-expanded={showSandbox}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{showSandbox ? 'Hide Sandbox' : 'Try the Sandbox'}</span>
            </button>
            {showSandbox && (
              <>
            <button
              type="button"
              onClick={() => setNoiseBumpActive(true)}
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{noiseBumpActive ? 'Noise Impact Active' : 'Simulate Noise Bump'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setDimmerDeg(60);
                setPhiDeg(35);
                setNoiseBumpActive(false);
              }}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
              </>
            )}
          </div>
        </div>

        {showSandbox && <div className="space-y-6">
        {/* Live 3D & Animated Comparison Stage */}
        <LaymanComparisonStage3D
          dimmerDeg={dimmerDeg}
          phiDeg={phiDeg}
          noiseBumpActive={noiseBumpActive}
          qubitDriftDeg={qubitDriftDeg}
        />

        {/* Dimmer & Compass Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Dimmer Tilt (θ):{' '}
                <span className="font-mono tabular-nums text-indigo-600 dark:text-indigo-400">
                  {dimmerDeg}°
                </span>
              </span>
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                Polarity = {pleccativeValue > 0 ? `+${pleccativeValue.toFixed(3)}` : pleccativeValue.toFixed(3)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={180}
              step={1}
              value={dimmerDeg}
              onChange={(e) => setDimmerDeg(Number(e.target.value))}
              aria-label="Dimmer Polarity Angle in degrees"
              className="w-full h-2.5 rounded-lg appearance-none cursor-pointer bg-gradient-to-r from-emerald-500 via-indigo-500 to-slate-400 accent-indigo-600"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span>0° (+1.000)</span>
              <span>90° (0.000)</span>
              <span>180° (-1.000)</span>
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Compass Spin (φ):{' '}
                <span className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                  {phiDeg}°
                </span>
              </span>
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                Longitude Phase Ring
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              step={1}
              value={phiDeg}
              onChange={(e) => setPhiDeg(Number(e.target.value))}
              aria-label="Compass Spin Phase Angle in degrees"
              className="w-full h-2.5 rounded-lg appearance-none cursor-pointer bg-gradient-to-r from-indigo-500 via-emerald-500 to-indigo-500 accent-emerald-600"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span>0°</span>
              <span>180°</span>
              <span>360°</span>
            </div>
          </div>
        </div>

        {/* 3 Live Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Classical Bit */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-900 dark:text-white">1. Classical Wall Switch</span>
              <span className="font-mono text-slate-500">Binary Bit</span>
            </div>
            <div className="text-xl font-bold font-mono tabular-nums text-slate-800 dark:text-slate-100">
              {classicalSnapped}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {classicalLostPrecision
                ? `Forced to round your ${pleccativeValue.toFixed(2)} setting to ${classicalSnapped}. Every subtle shade in between is thrown away.`
                : 'Matches only at the exact +1 or -1 extremes.'}
            </p>
          </div>

          {/* Quantum Qubit */}
          <div
            className={`p-5 rounded-xl border space-y-2.5 transition-colors ${
              noiseBumpActive
                ? 'border-amber-400 bg-amber-50/60 dark:bg-amber-950/30'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950'
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-900 dark:text-white">2. Quantum Spinning Coin</span>
              <span className="font-mono text-slate-500">Qubit</span>
            </div>
            <div className="text-xl font-bold font-mono tabular-nums text-amber-700 dark:text-amber-300">
              {noiseBumpActive
                ? `Drifted ${qubitDriftDeg > 0 ? `+${qubitDriftDeg}°` : `${qubitDriftDeg}°`}!`
                : `${dimmerDeg}° (Unmeasured)`}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {noiseBumpActive
                ? 'Decoherence hit! The bump knocked the phase off course and collapsed the fragile superposition.'
                : 'Holds rich angles until measured or bumped—then environmental static scrambles it.'}
            </p>
          </div>

          {/* Pleccative Dimmer */}
          <div className="p-5 rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/40 dark:bg-indigo-950/20 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-indigo-950 dark:text-indigo-200">
                3. Pleccative Dimmer
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Shielded</span>
              </span>
            </div>
            <div className="text-xl font-bold font-mono tabular-nums text-indigo-700 dark:text-indigo-300">
              {pleccativeValue > 0 ? `+${pleccativeValue.toFixed(3)}` : pleccativeValue.toFixed(3)} ({dimmerDeg}°)
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {noiseBumpActive
                ? 'Theorem V deflected the sideways azimuthal bump around the ring—polar tilt θ stayed exact to 1st order!'
                : 'Holds your exact smooth shade continuously—readable anytime with zero projective collapse.'}
            </p>
          </div>
        </div>
        </div>}
      </section>

      {/* Progressive Lesson Step Bar */}
      <div className="space-y-4" aria-label="Course progress">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
            <span className="mr-2 inline-flex items-center rounded-full bg-indigo-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
              Step 1 of 3
            </span>
              <span className="font-semibold text-slate-900 dark:text-white">{TIER_LABELS[activeTier]}:</span>{' '}
            {tierMeta.goal}
          </div>
          <div className="text-xs font-mono text-slate-500 tabular-nums">
            Lesson {lessonIndex + 1} of {lessons.length}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {lessons.map((lesson, idx) => {
            const isActive = idx === lessonIndex;
            const isDone = Boolean(completedLessons[lesson.id]);
            return (
              <button
                key={lesson.id}
                onClick={() => setLessonIndex(idx)}
                className={`text-left p-4 rounded-xl border transition-all flex flex-col justify-between gap-2 ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 border-indigo-600 ring-1 ring-indigo-600/20 shadow-sm'
                    : 'bg-white/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className={isActive ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : 'text-slate-500'}>
                    Step 0{lesson.stepNumber} · {lesson.readTime}
                  </span>
                  {isDone && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                  {lesson.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Lesson Detail Workbench */}
      <article className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 space-y-8">
        {/* Lesson Title Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
              <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400">
                <span>{TIER_LABELS[activeTier]}</span>
                <span aria-hidden="true">·</span>
                <span>Lesson {currentLesson.stepNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{currentLesson.readTime} read</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                {currentLesson.title}
              </h2>
            </div>
          </div>

              <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setLessonIndex((i) => Math.max(0, i - 1))}
              disabled={lessonIndex === 0}
              className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              onClick={() => setLessonIndex((i) => Math.min(lessons.length - 1, i + 1))}
              disabled={lessonIndex === lessons.length - 1}
              className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg bg-indigo-600 text-white disabled:opacity-40 hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Next Lesson</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Section 1: In Plain English + Everyday Analogy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white">1</span>
              <span>Understand the idea</span>
            </div>
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold">
                In Plain English (The 15-Second Idea)
              </div>
              <p className="text-base font-medium text-slate-900 dark:text-white leading-relaxed">
                {currentLesson.plainEnglishSummary}
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Everyday Analogy: {currentLesson.everydayAnalogyTitle}</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentLesson.everydayAnalogy}
              </p>
            </div>

            <div className="bg-emerald-50/60 dark:bg-emerald-950/20 p-5 rounded-xl border border-emerald-200/80 dark:border-emerald-900 space-y-1.5">
              <div className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold">
                Why This Matters in Practice
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentLesson.whyItMatters}
              </p>
            </div>

            {/* Interactive Lesson-Specific 3D & Animated Explainer */}
            <LessonVisualCanvas lessonId={currentLesson.id} />
          </div>

          {/* Section 2: Formal Equation + Symbol-by-Symbol Decoder */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-500 text-white">2</span>
              <span>Optional: see the math</span>
            </div>
            <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  {currentLesson.formalDerivationTitle}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                  {currentLesson.formalText}
                </p>
              </div>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-indigo-600 dark:text-indigo-400">
                <MathView latex={currentLesson.keyEquation} display={true} />
              </div>
            </div>

            {/* Symbol-by-Symbol Decoder */}
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                What Every Symbol Means
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-950">
                {currentLesson.symbolBreakdown.map((item, idx) => (
                  <div key={idx} className="p-4 flex items-start gap-4">
                    <div className="min-w-[68px] px-2 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-center text-sm font-semibold shrink-0">
                      <MathView latex={item.symbol} />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {item.name}
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        {item.laymanMeaning}
                      </p>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        Formal: {item.formalMeaning}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Step-by-Step Logic & Worked Numerical Example */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-slate-100 dark:border-slate-800">
          {/* Step-by-Step Logical Breakdown */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-500 text-white">3</span>
              <span>Connect the dots</span>
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
              How It Works, Step by Step
            </div>
            <ol className="space-y-3">
              {currentLesson.stepByStepLogic.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  <span className="w-6 h-6 rounded-md bg-indigo-600 text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Worked Numerical Example */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500">
              <Calculator className="w-4 h-4 text-indigo-500" />
              <span>Worked Example with Real Numbers</span>
            </div>
            <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {currentLesson.workedExample.scenario}
                </div>
                <div className="text-xs font-mono text-indigo-600 dark:text-indigo-400 mt-1">
                  Inputs: {currentLesson.workedExample.inputs}
                </div>
              </div>

              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentLesson.workedExample.steps.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-slate-400 select-none">→</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>

              <div className="p-3.5 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                Result: {currentLesson.workedExample.result}
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Interactive Socratic Check */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
            <HelpCircle className="w-4 h-4" />
            <span>Final step · Quick intuition check</span>
          </div>
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            {currentLesson.socraticCheck.prompt}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {currentLesson.socraticCheck.options.map((opt, idx) => {
              const isSelected = selectedOptionIdx === idx;
              let cardStyle =
                'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-indigo-400';
              if (isSelected) {
                cardStyle = opt.isCorrect
                  ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                  : 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/30';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(idx, opt.isCorrect)}
                  className={`text-left p-4 rounded-xl border transition-all space-y-2 ${cardStyle}`}
                >
                  <div className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                    {opt.label}
                  </div>
                  {isSelected && (
                    <div
                      className={`text-xs leading-relaxed ${
                        opt.isCorrect
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      {opt.isCorrect ? 'Correct — ' : 'Not quite — '}
                      {opt.explanation}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </article>

      {/* Plain-English Glossary Reference */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Plain-English Dictionary for Every Term
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click any concept below to compare its simple everyday meaning with its formal mathematical definition.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowGlossary((visible) => !visible)}
            aria-expanded={showGlossary}
            className="self-start rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-indigo-300"
          >
            {showGlossary ? 'Hide Dictionary' : 'Open Dictionary'}
          </button>
        </div>

        {showGlossary && <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 flex flex-wrap gap-2">
            {TUTOR_GLOSSARY.map((entry) => {
              const active = entry.term === activeGlossaryItem.term;
              return (
                <button
                  key={entry.term}
                  onClick={() => setActiveGlossaryTerm(entry.term)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  {entry.term}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400">
              <span>{activeGlossaryItem.term}</span>
              <span aria-hidden="true">·</span>
              <span>{activeGlossaryItem.shortTag}</span>
            </div>
            <p className="text-sm font-medium text-slate-900 dark:text-white leading-relaxed">
              {activeGlossaryItem.laymanDefinition}
            </p>
            <p className="text-xs font-mono text-slate-600 dark:text-slate-400 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800">
              Technical Definition: {activeGlossaryItem.technicalDefinition}
            </p>
          </div>
        </div>}
      </section>
    </PageContainer>
  );
};

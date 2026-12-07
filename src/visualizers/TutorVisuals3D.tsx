/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface Sandbox3DProps {
  dimmerDeg: number;
  phiDeg: number;
  noiseBumpActive: boolean;
  qubitDriftDeg: number;
}

/**
 * Interactive 60fps 3D & Animated Visual Stage comparing:
 * 1) Classical Switch (snaps abruptly)
 * 2) Quantum Spinning Coin / Qubit (wobbles and collapses on bump)
 * 3) Pleccative 3D Optical Dimmer Manifold (smooth 3D globe + orthogonal noise deflection)
 */
export const LaymanComparisonStage3D: React.FC<Sandbox3DProps> = ({
  dimmerDeg,
  phiDeg,
  noiseBumpActive,
  qubitDriftDeg,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [orbit, setOrbit] = useState({ x: 0.32, y: 0.45 });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef({ x: 0, y: 0 });
  const bumpTimeRef = useRef(0);

  useEffect(() => {
    if (noiseBumpActive) {
      bumpTimeRef.current = 1.0;
    }
  }, [noiseBumpActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    let t = 0;

    const draw = () => {
      t += 0.025;
      if (bumpTimeRef.current > 0) {
        bumpTimeRef.current = Math.max(0, bumpTimeRef.current - 0.014);
      }
      const bumpPulse = bumpTimeRef.current;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(600, rect.width || 900);
      const h = 320;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Clean dark observatory backdrop for high contrast luminous 3D geometry
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, h);

      // Subtle Swiss grid lines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.07)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Column dividers
      const colW = w / 3;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
      ctx.beginPath();
      ctx.moveTo(colW, 18);
      ctx.lineTo(colW, h - 18);
      ctx.moveTo(colW * 2, 18);
      ctx.lineTo(colW * 2, h - 18);
      ctx.stroke();

      const thetaRad = (dimmerDeg * Math.PI) / 180;
      const phiRad = (phiDeg * Math.PI) / 180;
      const polarity = Math.cos(thetaRad);

      // ============================================================
      // ZONE 1: Classical Wall Switch + Light Bulb
      // ============================================================
      const c1x = colW * 0.5;
      const c1y = h * 0.54;
      const isOn = polarity >= 0;

      ctx.fillStyle = '#E2E8F0';
      ctx.font = '600 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('1. Classical Switch (Binary)', c1x, 28);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '11px monospace';
      ctx.fillText(isOn ? 'Snapped to +1 (ON)' : 'Snapped to -1 (OFF)', c1x, 46);

      // Draw Light Bulb glow if ON
      if (isOn) {
        const bulbGlow = ctx.createRadialGradient(c1x, c1y - 24, 4, c1x, c1y - 24, 62);
        bulbGlow.addColorStop(0, 'rgba(16, 185, 129, 0.65)');
        bulbGlow.addColorStop(1, 'rgba(16, 185, 129, 0)');
        ctx.fillStyle = bulbGlow;
        ctx.beginPath();
        ctx.arc(c1x, c1y - 24, 62, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bulb outline
      ctx.fillStyle = isOn ? '#10B981' : '#1E293B';
      ctx.strokeStyle = isOn ? '#6EE7B7' : '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(c1x, c1y - 24, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Mechanical switch rocker below
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#475569';
      ctx.beginPath();
      ctx.roundRect(c1x - 36, c1y + 22, 72, 34, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isOn ? '#10B981' : '#64748B';
      ctx.beginPath();
      ctx.roundRect(isOn ? c1x : c1x - 32, c1y + 26, 32, 26, 5);
      ctx.fill();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '11px sans-serif';
      ctx.fillText('Only 2 states: loses all middle shades', c1x, h - 18);

      // ============================================================
      // ZONE 2: Quantum Spinning Coin (3D Wobble & Collapse on Bump)
      // ============================================================
      const c2x = colW * 1.5;
      const c2y = h * 0.54;

      ctx.fillStyle = '#E2E8F0';
      ctx.font = '600 12px sans-serif';
      ctx.fillText('2. Quantum Coin (Qubit)', c2x, 28);
      ctx.fillStyle = bumpPulse > 0.05 ? '#FBBF24' : '#94A3B8';
      ctx.font = '11px monospace';
      ctx.fillText(
        bumpPulse > 0.05
          ? `DECOHERENCE! Drifted ${qubitDriftDeg > 0 ? `+${qubitDriftDeg}°` : `${qubitDriftDeg}°`}`
          : 'Spinning in superposition',
        c2x,
        46
      );

      // Shockwave rings when bumped
      if (bumpPulse > 0.02) {
        const ringR = 25 + (1 - bumpPulse) * 85;
        ctx.strokeStyle = `rgba(245, 158, 11, ${bumpPulse * 0.8})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(c2x, c2y, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Spinning 3D coin / Bloch ring
      const spinAngle = t * 2.2 + (bumpPulse > 0 ? Math.sin(t * 25) * 0.9 * bumpPulse : 0);
      const coinTilt =
        thetaRad + (bumpPulse > 0 ? ((qubitDriftDeg * Math.PI) / 180) * bumpPulse : 0);
      const jitterX = bumpPulse > 0 ? Math.sin(t * 40) * 6 * bumpPulse : 0;
      const jitterY = bumpPulse > 0 ? Math.cos(t * 35) * 5 * bumpPulse : 0;

      // Outer faint sphere
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(c2x + jitterX, c2y + jitterY, 56, 0, Math.PI * 2);
      ctx.stroke();

      // Coin ellipse projected in 3D spin
      const coinWidth = Math.max(6, Math.abs(Math.cos(spinAngle)) * 46);
      ctx.save();
      ctx.translate(c2x + jitterX, c2y + jitterY);
      ctx.rotate(coinTilt - Math.PI / 2);
      ctx.fillStyle = bumpPulse > 0.05 ? 'rgba(245, 158, 11, 0.35)' : 'rgba(56, 189, 248, 0.28)';
      ctx.strokeStyle = bumpPulse > 0.05 ? '#F59E0B' : '#38BDF8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, coinWidth, 46, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '11px sans-serif';
      ctx.fillText(
        bumpPulse > 0.05 ? 'Bumps scramble fragile quantum phase' : 'Fragile: try clicking Simulate Noise Bump',
        c2x,
        h - 18
      );

      // ============================================================
      // ZONE 3: 3D Pleccative Dimmer Globe + Theorem V Deflection Shield
      // ============================================================
      const c3x = colW * 2.5;
      const c3y = h * 0.54;
      const r3 = 68;

      ctx.fillStyle = '#E2E8F0';
      ctx.font = '600 12px sans-serif';
      ctx.fillText('3. Pleccative 3D Manifold (Artiliadin)', c3x, 28);
      ctx.fillStyle = '#34D399';
      ctx.font = '11px monospace';
      ctx.fillText(
        bumpPulse > 0.05 ? 'SHIELDED: Azimuthal bump deflected 90°' : `Locked at ${dimmerDeg}° (${polarity >= 0 ? '+' : ''}${polarity.toFixed(2)})`,
        c3x,
        46
      );

      const cosY = Math.cos(orbit.y + t * 0.15);
      const sinY = Math.sin(orbit.y + t * 0.15);
      const cosX = Math.cos(orbit.x);
      const sinX = Math.sin(orbit.x);

      const proj = (x: number, y: number, z: number) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        return { px: c3x + x1, py: c3y + y2, pz: z2 };
      };

      // Luminous inner core matching polarity brightness
      const brightnessFactor = (polarity + 1) / 2; // 0 to 1
      const coreGlow = ctx.createRadialGradient(c3x, c3y, 4, c3x, c3y, r3 + 12);
      coreGlow.addColorStop(
        0,
        `rgba(${Math.round(79 - 63 * brightnessFactor)}, ${Math.round(70 + 115 * brightnessFactor)}, ${Math.round(229 - 100 * brightnessFactor)}, 0.45)`
      );
      coreGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(c3x, c3y, r3 + 12, 0, Math.PI * 2);
      ctx.fill();

      // 3D wireframe latitude rings
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.22)';
      ctx.lineWidth = 1;
      for (let lat = -Math.PI / 3; lat <= Math.PI / 3; lat += Math.PI / 6) {
        ctx.beginPath();
        const rl = r3 * Math.cos(lat);
        const yl = r3 * Math.sin(lat);
        for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.15) {
          const p = proj(rl * Math.cos(a), yl, rl * Math.sin(a));
          if (a === 0) ctx.moveTo(p.px, p.py);
          else ctx.lineTo(p.px, p.py);
        }
        ctx.stroke();
      }

      // Active latitude ring for current theta (shows orthogonal φ fiber ring!)
      const activeR = r3 * Math.sin(thetaRad);
      const activeY = -r3 * Math.cos(thetaRad);
      ctx.strokeStyle = bumpPulse > 0.05 ? '#34D399' : 'rgba(52, 211, 153, 0.75)';
      ctx.lineWidth = bumpPulse > 0.05 ? 2.5 : 1.8;
      ctx.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.12) {
        const p = proj(activeR * Math.cos(a), activeY, activeR * Math.sin(a));
        if (a === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.stroke();

      // North (+1) & South (-1) pole axis
      const np = proj(0, -r3 - 10, 0);
      const sp = proj(0, r3 + 10, 0);
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(np.px, np.py);
      ctx.lineTo(sp.px, sp.py);
      ctx.stroke();

      ctx.fillStyle = '#34D399';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('+1', np.px, np.py - 4);
      ctx.fillStyle = '#F87171';
      ctx.fillText('-1', sp.px, sp.py + 12);

      // Active 3D Pleccative Vector
      const vx = activeR * Math.cos(phiRad);
      const vz = activeR * Math.sin(phiRad);
      const vy = activeY;
      const originP = proj(0, 0, 0);
      const tipP = proj(vx, vy, vz);

      ctx.strokeStyle = '#818CF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(originP.px, originP.py);
      ctx.lineTo(tipP.px, tipP.py);
      ctx.stroke();

      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(tipP.px, tipP.py, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(tipP.px, tipP.py, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Animated Theorem V orthogonal noise deflection arrows when bumped
      if (bumpPulse > 0.04) {
        const arcOffset = (1 - bumpPulse) * 1.4;
        const tangentP = proj(
          activeR * Math.cos(phiRad + arcOffset),
          activeY,
          activeR * Math.sin(phiRad + arcOffset)
        );
        ctx.strokeStyle = '#FBBF24';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(tipP.px - 36 * bumpPulse, tipP.py - 12 * bumpPulse);
        ctx.lineTo(tipP.px, tipP.py);
        ctx.lineTo(tangentP.px, tangentP.py);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.fillStyle = '#94A3B8';
      ctx.font = '11px sans-serif';
      ctx.fillText('Drag to orbit 3D globe · Zero 1st-order polar drift', c3x, h - 18);

      ctx.restore();
      frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frameId);
  }, [dimmerDeg, phiDeg, qubitDriftDeg, orbit]);

  return (
    <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
      <canvas
        ref={canvasRef}
        onMouseDown={(e) => {
          setDragging(true);
          dragOrigin.current = { x: e.clientX, y: e.clientY };
        }}
        onMouseMove={(e) => {
          if (!dragging) return;
          const dx = e.clientX - dragOrigin.current.x;
          const dy = e.clientY - dragOrigin.current.y;
          dragOrigin.current = { x: e.clientX, y: e.clientY };
          setOrbit((prev) => ({
            x: Math.max(-1.2, Math.min(1.2, prev.x + dy * 0.008)),
            y: prev.y + dx * 0.008,
          }));
        }}
        onMouseUp={() => setDragging(false)}
        onMouseLeave={() => setDragging(false)}
        className="w-full h-[min(320px,72vw)] min-h-[240px] block cursor-grab active:cursor-grabbing"
      />
    </div>
  );
};

interface LessonVisualProps {
  lessonId: string;
}

/**
 * Interactive 3D & Animated Explainer tailored to each specific Tutor Lesson.
 * Visually demonstrates 3D globes, orthogonal Theorem V shields, geodesic arc lengths,
 * topological twist invariants, and coupled Marcus pendulums.
 */
export const LessonVisualCanvas: React.FC<LessonVisualProps> = ({ lessonId }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [thetaDeg, setThetaDeg] = useState(55);
  const [phiDeg, setPhiDeg] = useState(40);
  const [orbit, setOrbit] = useState({ x: 0.35, y: 0.4 });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef({ x: 0, y: 0 });
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;

    const render = () => {
      if (playing) {
        timeRef.current += 0.024;
      }
      const t = timeRef.current;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(420, rect.width || 560);
      const h = 290;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#0B1120';
      ctx.fillRect(0, 0, w, h);

      // Subtle coordinate grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.07)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 28) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 28) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      const theta = (thetaDeg * Math.PI) / 180;
      const phi = (phiDeg * Math.PI) / 180 + (playing ? t * 0.45 : 0);

      const cosY = Math.cos(orbit.y + (playing ? t * 0.12 : 0));
      const sinY = Math.sin(orbit.y + (playing ? t * 0.12 : 0));
      const cosX = Math.cos(orbit.x);
      const sinX = Math.sin(orbit.x);

      const project3D = (cx: number, cy: number, x: number, y: number, z: number) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        return { px: cx + x1, py: cy + y2, pz: z2 };
      };

      // Route visual mode cleanly by lesson topic
      if (lessonId === 'int-3' || lessonId === 'nl-2') {
        // THEOREM V 3D SHIELD: Curved Bowl / Orthogonal Noise Deflection
        drawTheoremVShield3D(ctx, w, h, theta, phi, t, project3D);
      } else if (lessonId === 'int-4' || lessonId === 'ug-3') {
        // CHANNEL DENSITY: Square Wave vs Smooth Pleccative Wave + Density Gauge
        drawDensityWaveVisual(ctx, w, h, theta, phi, t);
      } else if (lessonId === 'nl-1') {
        // TOPOLOGICAL INVARIANT: 3D Twisted Ribbon / Closed Flux Sphere
        drawTopologicalInvariant3D(ctx, w, h, theta, t, project3D);
      } else if (lessonId === 'nl-3') {
        // MARCUS SPECTRAL COUPLING: Synchronized Pendulums on Coupled Beam
        drawMarcusCoupledPendulums(ctx, w, h, theta, t);
      } else {
        // DEFAULT: 1D Tightrope vs 3D Pleccative Earth Globe (int-1, int-2, ug-1, ug-2)
        drawGlobeVsLine3D(ctx, w, h, theta, phi, t, project3D);
      }

      ctx.restore();
      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frameId);
  }, [lessonId, playing, thetaDeg, phiDeg, orbit]);

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 border-b border-slate-800 text-xs">
        <span className="font-mono text-emerald-400 font-semibold">
          Interactive 3D Visual Concept
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors"
          >
            {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={() => {
              setThetaDeg(55);
              setPhiDeg(40);
              setOrbit({ x: 0.35, y: 0.4 });
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset View</span>
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        onMouseDown={(e) => {
          setDragging(true);
          dragOrigin.current = { x: e.clientX, y: e.clientY };
        }}
        onMouseMove={(e) => {
          if (!dragging) return;
          const dx = e.clientX - dragOrigin.current.x;
          const dy = e.clientY - dragOrigin.current.y;
          dragOrigin.current = { x: e.clientX, y: e.clientY };
          setOrbit((prev) => ({
            x: Math.max(-1.2, Math.min(1.2, prev.x + dy * 0.008)),
            y: prev.y + dx * 0.008,
          }));
        }}
        onMouseUp={() => setDragging(false)}
        onMouseLeave={() => setDragging(false)}
        className="w-full h-[min(290px,72vw)] min-h-[220px] block cursor-grab active:cursor-grabbing"
      />

      {/* Quick Inline Controls for Live Visual Manipulation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-4 py-3 bg-slate-900 border-t border-slate-800 text-[11px] text-slate-300">
        <label className="flex items-center gap-3">
          <span className="font-mono whitespace-nowrap text-indigo-300">Tilt θ: {thetaDeg}°</span>
          <input
            type="range"
            min={5}
            max={175}
            value={thetaDeg}
            onChange={(e) => setThetaDeg(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </label>
        <label className="flex items-center gap-3">
          <span className="font-mono whitespace-nowrap text-emerald-300">Spin φ: {phiDeg}°</span>
          <input
            type="range"
            min={0}
            max={360}
            value={phiDeg}
            onChange={(e) => setPhiDeg(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </label>
      </div>
    </div>
  );
};

// ============================================================================
// Visual Drawing Helpers
// ============================================================================

type ProjFn = (
  cx: number,
  cy: number,
  x: number,
  y: number,
  z: number
) => { px: number; py: number; pz: number };

function drawGlobeVsLine3D(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theta: number,
  phi: number,
  t: number,
  proj: ProjFn
) {
  // Left side: 1D Line (Binary / Tightrope)
  const lx = w * 0.23;
  const ly = h * 0.52;

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Flat 1D Number Line', lx, 28);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px sans-serif';
  ctx.fillText('Only + / - direction', lx, 45);

  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(lx, ly - 75);
  ctx.lineTo(lx, ly + 75);
  ctx.stroke();

  const dotY = ly - Math.cos(theta) * 75;
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(lx, ly - 75, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F87171';
  ctx.beginPath();
  ctx.arc(lx, ly + 75, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#818CF8';
  ctx.beginPath();
  ctx.arc(lx, dotY, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '10px monospace';
  ctx.fillText('+1', lx + 18, ly - 71);
  ctx.fillText('-1', lx + 18, ly + 79);

  // Right side: 3D Pleccative Globe
  const gx = w * 0.67;
  const gy = h * 0.54;
  const R = 82;

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px sans-serif';
  ctx.fillText('3D Pleccative Polarity Globe (Drag to Rotate)', gx, 28);
  ctx.fillStyle = '#34D399';
  ctx.font = '11px monospace';
  ctx.fillText(
    `Latitude cos(θ)=${Math.cos(theta).toFixed(2)} · Longitude Ring Width sin(θ)=${Math.sin(theta).toFixed(2)}`,
    gx,
    45
  );

  // Wireframe latitudes
  ctx.strokeStyle = 'rgba(129, 140, 248, 0.2)';
  ctx.lineWidth = 1;
  for (let lat = -Math.PI / 3; lat <= Math.PI / 3; lat += Math.PI / 6) {
    const rl = R * Math.cos(lat);
    const yl = R * Math.sin(lat);
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.14) {
      const p = proj(gx, gy, rl * Math.cos(a), yl, rl * Math.sin(a));
      if (a === 0) ctx.moveTo(p.px, p.py);
      else ctx.lineTo(p.px, p.py);
    }
    ctx.stroke();
  }

  // Highlighted latitude ring for current theta
  const activeR = R * Math.sin(theta);
  const activeY = -R * Math.cos(theta);
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.1) {
    const p = proj(gx, gy, activeR * Math.cos(a), activeY, activeR * Math.sin(a));
    if (a === 0) ctx.moveTo(p.px, p.py);
    else ctx.lineTo(p.px, p.py);
  }
  ctx.stroke();

  // State A and State B separated by 90 degrees on the same latitude ring
  const pCenter = proj(gx, gy, 0, 0, 0);
  const pStateA = proj(gx, gy, activeR * Math.cos(phi), activeY, activeR * Math.sin(phi));
  const pStateB = proj(
    gx,
    gy,
    activeR * Math.cos(phi + Math.PI / 2),
    activeY,
    activeR * Math.sin(phi + Math.PI / 2)
  );

  ctx.strokeStyle = '#6366F1';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(pCenter.px, pCenter.py);
  ctx.lineTo(pStateA.px, pStateA.py);
  ctx.stroke();

  ctx.fillStyle = '#34D399';
  ctx.beginPath();
  ctx.arc(pStateA.px, pStateA.py, 6 + Math.sin(t * 4) * 0.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.arc(pStateB.px, pStateB.py, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '10px monospace';
  ctx.fillText('State A', pStateA.px + 24, pStateA.py - 6);
  ctx.fillStyle = '#7DD3FC';
  ctx.fillText('State B (+90°)', pStateB.px + 34, pStateB.py + 12);
}

function drawTheoremVShield3D(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theta: number,
  phi: number,
  t: number,
  proj: ProjFn
) {
  const cx = w * 0.5;
  const cy = h * 0.55;
  const R = 88;

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Theorem V: Orthogonal Noise Deflection Shield (3D)', cx, 28);
  ctx.fillStyle = '#FBBF24';
  ctx.font = '11px monospace';
  ctx.fillText('Incoming Noise δH strikes at 90° and slides harmlessly around the ring', cx, 46);

  // Curved manifold mesh
  ctx.strokeStyle = 'rgba(99, 102, 241, 0.22)';
  ctx.lineWidth = 1;
  for (let lat = -Math.PI / 3; lat <= Math.PI / 3; lat += Math.PI / 6) {
    const rl = R * Math.cos(lat);
    const yl = R * Math.sin(lat);
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.14) {
      const p = proj(cx, cy, rl * Math.cos(a), yl, rl * Math.sin(a));
      if (a === 0) ctx.moveTo(p.px, p.py);
      else ctx.lineTo(p.px, p.py);
    }
    ctx.stroke();
  }

  // Protected θ-ring (geodesic rim)
  const activeR = R * Math.sin(theta);
  const activeY = -R * Math.cos(theta);
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.1) {
    const p = proj(cx, cy, activeR * Math.cos(a), activeY, activeR * Math.sin(a));
    if (a === 0) ctx.moveTo(p.px, p.py);
    else ctx.lineTo(p.px, p.py);
  }
  ctx.stroke();

  const pTip = proj(cx, cy, activeR * Math.cos(phi), activeY, activeR * Math.sin(phi));
  const pOrigin = proj(cx, cy, 0, 0, 0);

  // Polar gradient vector (uphill/downhill along meridian)
  const pNorth = proj(
    cx,
    cy,
    R * Math.sin(Math.max(0.1, theta - 0.35)) * Math.cos(phi),
    -R * Math.cos(Math.max(0.1, theta - 0.35)),
    R * Math.sin(Math.max(0.1, theta - 0.35)) * Math.sin(phi)
  );

  ctx.strokeStyle = '#818CF8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(pOrigin.px, pOrigin.py);
  ctx.lineTo(pTip.px, pTip.py);
  ctx.stroke();

  // Gradient tangent arrow ∇_θ P
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pTip.px, pTip.py);
  ctx.lineTo(pNorth.px, pNorth.py);
  ctx.stroke();

  // Animated incoming noise pulse hitting tangent & deflecting along φ ring
  const pulse = (t * 0.9) % 1;
  const pNoiseStart = { px: pTip.px - 95 * (1 - pulse), py: pTip.py - 20 * (1 - pulse) };
  ctx.fillStyle = '#FBBF24';
  ctx.beginPath();
  ctx.arc(pNoiseStart.px, pNoiseStart.py, 4.5, 0, Math.PI * 2);
  ctx.fill();

  const deflectAngle = phi + pulse * 1.1;
  const pDeflect = proj(
    cx,
    cy,
    activeR * Math.cos(deflectAngle),
    activeY,
    activeR * Math.sin(deflectAngle)
  );
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(pTip.px, pTip.py);
  ctx.lineTo(pDeflect.px, pDeflect.py);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(pTip.px, pTip.py, 6.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#7DD3FC';
  ctx.font = '10px monospace';
  ctx.fillText('∇_θ P (Signal)', pNorth.px, pNorth.py - 8);
  ctx.fillStyle = '#FBBF24';
  ctx.fillText('δH deflected 90°', pDeflect.px + 34, pDeflect.py + 12);
}

function drawDensityWaveVisual(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theta: number,
  phi: number,
  t: number
) {
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Information Packing: Blocky Binary vs. Continuous Pleccative Wave', w * 0.5, 28);

  const midY = h * 0.54;
  const left = 36;
  const right = w - 36;

  // Baseline
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(left, midY);
  ctx.lineTo(right, midY);
  ctx.stroke();

  // Classical square wave (1 bit per pulse)
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.5)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let x = left; x <= right; x += 2) {
    const val = Math.sin(x * 0.03 + t * 2) >= 0 ? -36 : 36;
    if (x === left) ctx.moveTo(x, midY + val);
    else ctx.lineTo(x, midY + val);
  }
  ctx.stroke();

  // Pleccative continuous harmonic wave
  ctx.strokeStyle = '#6366F1';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  for (let x = left; x <= right; x += 1) {
    const env = Math.cos(theta) * 28 + Math.sin(theta) * 52 * Math.sin(x * 0.045 + t * 2.5 + phi);
    const mod = Math.cos(x * 0.015 - t);
    const y = midY + env * (0.65 + 0.35 * mod);
    if (x === left) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Envelope harmonic
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let x = left; x <= right; x += 2) {
    const y = midY + Math.sin(theta) * 42 * Math.cos(x * 0.025 + t * 1.8);
    if (x === left) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  const snr = 31.6228; // 15 dB reference SNR
  const density = (
    0.5 * Math.log2(1 + snr) +
    0.5 * Math.log2(1 + snr * Math.sin(theta) * Math.sin(theta))
  ).toFixed(2);
  ctx.fillStyle = '#34D399';
  ctx.font = '11px monospace';
  ctx.fillText(
    `Gray: Binary (1.00 bit)  |  Indigo/Emerald: S² Carrier (${density} bits @ 15 dB SNR)`,
    w * 0.5,
    h - 18
  );
}

function drawTopologicalInvariant3D(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theta: number,
  t: number,
  proj: ProjFn
) {
  const cx = w * 0.5;
  const cy = h * 0.54;
  const R = 75;
  const ribbonW = 24;

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Theorem III: Locked 3D Topological Twist (N = 1 Invariant)', cx, 28);
  ctx.fillStyle = '#34D399';
  ctx.font = '11px monospace';
  ctx.fillText('Shaking or stretching the loop cannot undo the integer twist', cx, 46);

  const wobble = Math.sin(t * 3) * 6 * Math.sin(theta);

  // Draw 3D Möbius-like twisted manifold strip
  const steps = 64;
  for (let i = 0; i < steps; i++) {
    const u1 = (i / steps) * Math.PI * 2;
    const u2 = ((i + 1) / steps) * Math.PI * 2;
    const halfTwist1 = u1 * 0.5;
    const halfTwist2 = u2 * 0.5;

    const r1 = R + wobble * Math.cos(u1 * 3);
    const r2 = R + wobble * Math.cos(u2 * 3);

    const p1a = proj(
      cx,
      cy,
      (r1 + ribbonW * Math.cos(halfTwist1)) * Math.cos(u1),
      ribbonW * Math.sin(halfTwist1),
      (r1 + ribbonW * Math.cos(halfTwist1)) * Math.sin(u1)
    );
    const p1b = proj(
      cx,
      cy,
      (r1 - ribbonW * Math.cos(halfTwist1)) * Math.cos(u1),
      -ribbonW * Math.sin(halfTwist1),
      (r1 - ribbonW * Math.cos(halfTwist1)) * Math.sin(u1)
    );
    const p2a = proj(
      cx,
      cy,
      (r2 + ribbonW * Math.cos(halfTwist2)) * Math.cos(u2),
      ribbonW * Math.sin(halfTwist2),
      (r2 + ribbonW * Math.cos(halfTwist2)) * Math.sin(u2)
    );
    const p2b = proj(
      cx,
      cy,
      (r2 - ribbonW * Math.cos(halfTwist2)) * Math.cos(u2),
      -ribbonW * Math.sin(halfTwist2),
      (r2 - ribbonW * Math.cos(halfTwist2)) * Math.sin(u2)
    );

    ctx.strokeStyle = i % 2 === 0 ? 'rgba(99, 102, 241, 0.7)' : 'rgba(16, 185, 129, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(p1a.px, p1a.py);
    ctx.lineTo(p2a.px, p2a.py);
    ctx.lineTo(p2b.px, p2b.py);
    ctx.lineTo(p1b.px, p1b.py);
    ctx.closePath();
    ctx.stroke();
  }

  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px sans-serif';
  ctx.fillText('Stokes Boundary Integral = 2πN (Coherence stays strictly > 0)', cx, h - 18);
}

function drawMarcusCoupledPendulums(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theta: number,
  t: number
) {
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Marcus Spectral Coupling: Self-Synchronizing Multi-Node Array', w * 0.5, 28);

  const beamY = 74;
  const left = w * 0.18;
  const right = w * 0.82;

  // Shared resonant beam
  ctx.strokeStyle = '#6366F1';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(left, beamY);
  ctx.lineTo(right, beamY);
  ctx.stroke();

  const count = 6;
  const syncStrength = Math.sin(theta);
  for (let i = 0; i < count; i++) {
    const px = left + ((right - left) * i) / (count - 1);
    const phaseLag = (1 - syncStrength) * i * 0.65;
    const swing = Math.sin(t * 2.6 - phaseLag) * 0.42;
    const len = 115;
    const bx = px + Math.sin(swing) * len;
    const by = beamY + Math.cos(swing) * len;

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, beamY);
    ctx.lineTo(bx, by);
    ctx.stroke();

    ctx.fillStyle = i % 2 === 0 ? '#10B981' : '#818CF8';
    ctx.beginPath();
    ctx.arc(bx, by, 11, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#34D399';
  ctx.font = '11px monospace';
  ctx.fillText(
    `Coupling Coherence: ${(syncStrength * 100).toFixed(0)}% (Adjust θ toward 90° for full phase lock)`,
    w * 0.5,
    h - 18
  );
}

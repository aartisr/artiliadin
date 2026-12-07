/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { PresentationVisualMode } from '../presentation/presentationSlides';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface PresentationCanvasProps {
  mode: PresentationVisualMode;
  thetaDeg: number;
  phiDeg: number;
  snrDb: number;
  noiseActive: boolean;
}

export const PresentationCanvas: React.FC<PresentationCanvasProps> = ({
  mode,
  thetaDeg,
  phiDeg,
  snrDb,
  noiseActive,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [orbit, setOrbit] = useState({ x: 0.34, y: 0.45 });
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
      const w = Math.max(480, rect.width || 680);
      const h = 340;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep observatory slate stage
      ctx.fillStyle = '#0B1120';
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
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

      const theta = (thetaDeg * Math.PI) / 180;
      const phi = (phiDeg * Math.PI) / 180 + (playing ? t * 0.35 : 0);

      const cosY = Math.cos(orbit.y + (playing ? t * 0.1 : 0));
      const sinY = Math.sin(orbit.y + (playing ? t * 0.1 : 0));
      const cosX = Math.cos(orbit.x);
      const sinX = Math.sin(orbit.x);

      const proj = (cx: number, cy: number, x: number, y: number, z: number) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        return { px: cx + x1, py: cy + y2, pz: z2 };
      };

      switch (mode) {
        case 'switch-vs-dimmer':
        case 'readout-showdown':
          drawSwitchCoinDimmer(ctx, w, h, theta, phi, t, noiseActive, mode === 'readout-showdown', proj);
          break;
        case 'qubit-coin':
          drawQubitCoinFocus(ctx, w, h, theta, t, noiseActive);
          break;
        case 'tightrope-vs-earth':
        case 'poles-compat':
          drawLineVsGlobe(ctx, w, h, theta, phi, t, mode === 'poles-compat', proj);
          break;
        case 'unit-sphere-norm':
          drawPythagoreanSphere(ctx, w, h, theta);
          break;
        case 'frobenius-map':
          drawFrobeniusDimensions(ctx, w, h, t);
          break;
        case 'shannon-curve':
        case 'snr-equator':
          drawShannonCharts(ctx, w, h, theta, snrDb, mode === 'snr-equator');
          break;
        case 'marcus-valley':
          drawMarcusValley(ctx, w, h, t);
          break;
        case 'theorem-v-split':
        case 'azimuthal-vs-isotropic':
          drawTheoremVComparison(ctx, w, h, theta, phi, t, noiseActive, mode === 'azimuthal-vs-isotropic', proj);
          break;
        case 'chern-bundle':
          drawChernTwist3D(ctx, w, h, theta, t, proj);
          break;
        case 'parallel-transport':
        case 'metric-curvature':
        case 'tensor-flux':
          drawRiemannianGeometry(ctx, w, h, theta, phi, t, mode, proj);
          break;
        case 'falsifiability-lab':
          drawFalsifiabilityBER(ctx, w, h, t);
          break;
        case 'master-matrix':
        case 'hardware-env':
          drawComparisonBars(ctx, w, h, mode === 'hardware-env');
          break;
        case 'poincare-fiber':
        case 'cryo-control':
          drawOpticalFiberStage(ctx, w, h, theta, phi, t, mode === 'cryo-control');
          break;
        case 'lean4-stack':
        case 'adoption-roadmap':
          drawPipelineDiagram(ctx, w, h, mode === 'adoption-roadmap', t);
          break;
        default:
          drawHeroManifold3D(ctx, w, h, theta, phi, t, noiseActive, mode, proj);
          break;
      }

      ctx.restore();
      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frameId);
  }, [mode, thetaDeg, phiDeg, snrDb, noiseActive, playing, orbit]);

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs">
        <span className="font-mono text-emerald-400">Interactive Visual Stage · Drag 3D views to orbit</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors whitespace-nowrap shrink-0"
          >
            {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={() => setOrbit({ x: 0.34, y: 0.45 })}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Angle</span>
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
        className="w-full h-[min(340px,72vw)] min-h-[240px] block cursor-grab active:cursor-grabbing"
      />
    </div>
  );
};

// ============================================================================
// Parametric Visual Renderers
// ============================================================================

type ProjFn = (cx: number, cy: number, x: number, y: number, z: number) => { px: number; py: number; pz: number };

function drawWireframeSphere(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  R: number,
  theta: number,
  proj: ProjFn
) {
  ctx.strokeStyle = 'rgba(129, 140, 248, 0.22)';
  ctx.lineWidth = 1;
  for (let lat = -Math.PI / 3; lat <= Math.PI / 3; lat += Math.PI / 6) {
    const rl = R * Math.cos(lat);
    const yl = R * Math.sin(lat);
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.06; a += 0.14) {
      const p = proj(cx, cy, rl * Math.cos(a), yl, rl * Math.sin(a));
      if (a === 0) ctx.moveTo(p.px, p.py);
      else ctx.lineTo(p.px, p.py);
    }
    ctx.stroke();
  }
  const activeR = R * Math.sin(theta);
  const activeY = -R * Math.cos(theta);
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.75)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let a = 0; a <= Math.PI * 2 + 0.06; a += 0.1) {
    const p = proj(cx, cy, activeR * Math.cos(a), activeY, activeR * Math.sin(a));
    if (a === 0) ctx.moveTo(p.px, p.py);
    else ctx.lineTo(p.px, p.py);
  }
  ctx.stroke();
}

function drawHeroManifold3D(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theta: number,
  phi: number,
  t: number,
  noiseActive: boolean,
  mode: PresentationVisualMode,
  proj: ProjFn
) {
  const cx = w * 0.5;
  const cy = h * 0.53;
  const R = 96;

  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  const titleMap: Partial<Record<PresentationVisualMode, string>> = {
    'hero-globe': 'Pleccative Polarity Manifold (ℙ ≅ ℝ₊ × S²) with Artiliadin Stabilization',
    'three-dials': 'Three Coordinates: Polar Tilt (θ), Azimuthal Spin (φ), & Radius (r)',
    'hopf-rotor': 'Hopf Projection π_Hopf(q) = q·k·q̄ from SU(2) Unit Quaternions onto S²',
    'bare-analog-drift': 'Bare Analog Coordinate vs. Artiliadin Metric & Potential Confinement',
    'ai-hypersphere': 'Unit-Sphere S² Attention Projections (|P| = 1 Prevents Norm Divergence)',
    'closing-synthesis': 'Unified Artiliadin–Pleccative Architecture (All 5 Operations Active)',
  };
  ctx.fillText(titleMap[mode] || 'Artiliadin Pleccative Manifold (S²)', cx, 28);

  drawWireframeSphere(ctx, cx, cy, R, theta, proj);

  const np = proj(cx, cy, 0, -R - 14, 0);
  const sp = proj(cx, cy, 0, R + 14, 0);
  ctx.strokeStyle = 'rgba(99, 102, 241, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(np.px, np.py);
  ctx.lineTo(sp.px, sp.py);
  ctx.stroke();
  ctx.fillStyle = '#34D399';
  ctx.font = 'bold 11px monospace';
  ctx.fillText('+1 (North Pole)', np.px, np.py - 5);
  ctx.fillStyle = '#F87171';
  ctx.fillText('-1 (South Pole)', sp.px, sp.py + 13);

  const rLat = R * Math.sin(theta);
  const yLat = -R * Math.cos(theta);
  const p0 = proj(cx, cy, 0, 0, 0);
  const pTip = proj(cx, cy, rLat * Math.cos(phi), yLat, rLat * Math.sin(phi));

  ctx.strokeStyle = '#6366F1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(p0.px, p0.py);
  ctx.lineTo(pTip.px, pTip.py);
  ctx.stroke();

  if (mode === 'hopf-rotor' || mode === 'ai-hypersphere') {
    const p2 = proj(cx, cy, R * Math.sin(theta * 0.7) * Math.cos(phi + 1.4), -R * Math.cos(theta * 0.7), R * Math.sin(theta * 0.7) * Math.sin(phi + 1.4));
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(p0.px, p0.py);
    ctx.lineTo(p2.px, p2.py);
    ctx.stroke();
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(p2.px, p2.py, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  if (noiseActive) {
    const jitterPhi = phi + Math.sin(t * 7) * 0.55;
    const pDef = proj(cx, cy, rLat * Math.cos(jitterPhi), yLat, rLat * Math.sin(jitterPhi));
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(pTip.px, pTip.py);
    ctx.lineTo(pDef.px, pDef.py);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(pTip.px, pTip.py, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(pTip.px, pTip.py, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px monospace';
  ctx.fillText(
    `θ = ${(theta * 180 / Math.PI).toFixed(0)}° · Polarity Index cos(θ) = ${Math.cos(theta).toFixed(3)} · |P| = 1.000`,
    cx,
    h - 16
  );
}

function drawSwitchCoinDimmer(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theta: number,
  phi: number,
  t: number,
  noiseActive: boolean,
  showCollapse: boolean,
  proj: ProjFn
) {
  const colW = w / 3;
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
  ctx.beginPath();
  ctx.moveTo(colW, 20);
  ctx.lineTo(colW, h - 20);
  ctx.moveTo(colW * 2, 20);
  ctx.lineTo(colW * 2, h - 20);
  ctx.stroke();

  const pol = Math.cos(theta);
  const isOn = pol >= 0;

  // Col 1: Wall Switch
  const c1x = colW * 0.5;
  const c1y = h * 0.54;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px sans-serif';
  ctx.fillText('Classical Bit {0, 1}', c1x, 28);
  ctx.fillStyle = isOn ? '#10B981' : '#64748B';
  ctx.beginPath();
  ctx.arc(c1x, c1y - 18, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px monospace';
  ctx.fillText(isOn ? 'Snapped: +1 (1 bit)' : 'Snapped: -1 (1 bit)', c1x, c1y + 34);
  ctx.fillText('Discards middle shades', c1x, h - 18);

  // Col 2: Quantum Coin
  const c2x = colW * 1.5;
  const c2y = h * 0.54;
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px sans-serif';
  ctx.fillText('Quantum Qubit (ℂP¹)', c2x, 28);
  const collapsed = showCollapse && Math.sin(t * 1.2) > 0.25;
  const spinW = collapsed ? 42 : Math.max(6, Math.abs(Math.cos(t * 2.5)) * 42);
  ctx.save();
  ctx.translate(c2x, c2y - 12);
  ctx.fillStyle = collapsed || noiseActive ? 'rgba(245, 158, 11, 0.35)' : 'rgba(56, 189, 248, 0.28)';
  ctx.strokeStyle = collapsed || noiseActive ? '#F59E0B' : '#38BDF8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 0, spinW, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = collapsed ? '#FBBF24' : '#38BDF8';
  ctx.font = '11px monospace';
  ctx.fillText(collapsed ? 'COLLAPSED to |0⟩ (angle lost)' : `P(|0⟩)=${(Math.cos(theta / 2) ** 2 * 100).toFixed(0)}% (≤1 bit)`, c2x, c2y + 52);
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('Born-rule projective readout', c2x, h - 18);

  // Col 3: Pleccative Dimmer Globe
  const c3x = colW * 2.5;
  const c3y = h * 0.52;
  const R = 58;
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px sans-serif';
  ctx.fillText('Artiliadin Pleccative (ℙ)', c3x, 28);
  drawWireframeSphere(ctx, c3x, c3y, R, theta, proj);
  const pTip = proj(c3x, c3y, R * Math.sin(theta) * Math.cos(phi), -R * Math.cos(theta), R * Math.sin(theta) * Math.sin(phi));
  const p0 = proj(c3x, c3y, 0, 0, 0);
  ctx.strokeStyle = '#6366F1';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(p0.px, p0.py);
  ctx.lineTo(pTip.px, pTip.py);
  ctx.stroke();
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(pTip.px, pTip.py, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#34D399';
  ctx.font = '11px monospace';
  ctx.fillText(`Exact: ${pol >= 0 ? '+' : ''}${pol.toFixed(3)} (0 collapse)`, c3x, h - 18);
}

function drawQubitCoinFocus(ctx: CanvasRenderingContext2D, w: number, h: number, theta: number, t: number, noiseActive: boolean) {
  const cx = w * 0.5;
  const cy = h * 0.52;
  const R = 92;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('Quantum Bloch Vector & Projective Born Collapse', cx, 28);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(cx, cy, R, R * 0.3, 0, 0, Math.PI * 2);
  ctx.stroke();

  const collapsePhase = (t * 0.4) % 2 > 1.35;
  const angle = collapsePhase ? 0 : theta + (noiseActive ? Math.sin(t * 14) * 0.4 : Math.sin(t * 2) * 0.08);
  const vx = cx + R * Math.sin(angle);
  const vy = cy - R * Math.cos(angle);

  ctx.strokeStyle = collapsePhase || noiseActive ? '#F59E0B' : '#38BDF8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(vx, vy);
  ctx.stroke();
  ctx.fillStyle = collapsePhase ? '#F59E0B' : '#38BDF8';
  ctx.beginPath();
  ctx.arc(vx, vy, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#38BDF8';
  ctx.font = '11px monospace';
  ctx.fillText('|0⟩', cx, cy - R - 10);
  ctx.fillText('|1⟩', cx, cy + R + 16);
  ctx.fillStyle = collapsePhase ? '#FBBF24' : '#94A3B8';
  ctx.fillText(
    collapsePhase ? 'MEASURED → Snapped to |0⟩! Continuous θ & φ permanently erased.' : `Unmeasured Superposition · P(|0⟩)=${(Math.cos(theta / 2) ** 2 * 100).toFixed(1)}% · Holevo limit ≤ 1.0 bit`,
    cx,
    h - 18
  );
}

function drawLineVsGlobe(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theta: number,
  phi: number,
  t: number,
  showPolesOnly: boolean,
  proj: ProjFn
) {
  const lx = w * 0.24;
  const ly = h * 0.54;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px sans-serif';
  ctx.fillText(showPolesOnly ? 'Signed Binary Poles' : '1D Tightrope (Single Axis)', lx, 28);

  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(lx, ly - 75);
  ctx.lineTo(lx, ly + 75);
  ctx.stroke();
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(lx, ly - 75, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#EF4444';
  ctx.beginPath();
  ctx.arc(lx, ly + 75, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#818CF8';
  ctx.beginPath();
  ctx.arc(lx, ly - Math.cos(theta) * 75, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px monospace';
  ctx.fillText('+1', lx + 20, ly - 71);
  ctx.fillText('-1', lx + 20, ly + 79);

  const gx = w * 0.68;
  const gy = h * 0.54;
  const R = 84;
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 12px sans-serif';
  ctx.fillText('2-Angle Pleccative Globe (S²)', gx, 28);
  drawWireframeSphere(ctx, gx, gy, R, theta, proj);
  const rLat = R * Math.sin(theta);
  const yLat = -R * Math.cos(theta);
  const pA = proj(gx, gy, rLat * Math.cos(phi), yLat, rLat * Math.sin(phi));
  const pB = proj(gx, gy, rLat * Math.cos(phi + Math.PI / 2), yLat, rLat * Math.sin(phi + Math.PI / 2));

  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(pA.px, pA.py, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#38BDF8';
  ctx.beginPath();
  ctx.arc(pB.px, pB.py, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#34D399';
  ctx.font = '11px monospace';
  ctx.fillText(`sin(θ)=${Math.sin(theta).toFixed(2)} · Phase Ring Circumference`, gx, h - 18);
  void t;
}

function drawPythagoreanSphere(ctx: CanvasRenderingContext2D, w: number, h: number, theta: number) {
  const cx = w * 0.5;
  const cy = h * 0.53;
  const R = 95;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('Lemma 2.1: Pythagorean Norm Conservation (cos²θ + sin²θ = 1)', cx, 28);

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();

  const x = cx + R * Math.sin(theta);
  const y = cy - R * Math.cos(theta);

  // Triangle legs: vertical = cos(theta), horizontal = sin(theta)
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, y);
  ctx.stroke();

  ctx.strokeStyle = '#38BDF8';
  ctx.beginPath();
  ctx.moveTo(cx, y);
  ctx.lineTo(x, y);
  ctx.stroke();

  ctx.strokeStyle = '#818CF8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(x, y);
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(x, y, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '11px monospace';
  ctx.fillStyle = '#34D399';
  ctx.fillText(`cos θ = ${Math.cos(theta).toFixed(3)}`, cx - 64, (cy + y) / 2);
  ctx.fillStyle = '#38BDF8';
  ctx.fillText(`sin θ = ${Math.sin(theta).toFixed(3)}`, (cx + x) / 2, y - 10);
  ctx.fillStyle = '#A5B4FC';
  ctx.fillText(`|P|² = ${(Math.cos(theta) ** 2).toFixed(3)} + ${(Math.sin(theta) ** 2).toFixed(3)} = 1.000`, cx, h - 18);
}

function drawFrobeniusDimensions(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('Frobenius & Hurwitz Taxonomy vs. Riemannian Manifold ℙ', w * 0.5, 28);

  const boxes = [
    { label: 'ℝ (Dim 1)', sub: 'Ordered Field', x: 0.14, color: '#94A3B8' },
    { label: 'ℂ (Dim 2)', sub: 'Commutative Field', x: 0.32, color: '#38BDF8' },
    { label: 'ℍ (Dim 4)', sub: 'Non-Commutative', x: 0.50, color: '#818CF8' },
    { label: '𝕆 (Dim 8)', sub: 'Non-Associative', x: 0.68, color: '#F59E0B' },
    { label: 'ℙ = ℝ₊×S²', sub: 'Riemannian Manifold', x: 0.87, color: '#10B981' },
  ];

  boxes.forEach((b, i) => {
    const bx = w * b.x;
    const by = h * 0.52 + Math.sin(t * 2 + i) * 4;
    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = b.color;
    ctx.lineWidth = i === 4 ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.roundRect(bx - 54, by - 42, 108, 84, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = b.color;
    ctx.font = 'bold 13px monospace';
    ctx.fillText(b.label, bx, by - 6);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '10px sans-serif';
    ctx.fillText(b.sub, bx, by + 16);
  });

  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px monospace';
  ctx.fillText('No 3D division algebra exists — ℙ avoids contradiction via SU(2) → S² rotor manifold', w * 0.5, h - 18);
}

function drawShannonCharts(ctx: CanvasRenderingContext2D, w: number, h: number, theta: number, snrDb: number, focusEquator: boolean) {
  const padL = 64;
  const padR = w - 36;
  const padT = 54;
  const padB = h - 46;
  const plotW = padR - padL;
  const plotH = padB - padT;

  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText(
    focusEquator
      ? `Theorem IV Capacity Breakdown at θ = ${(theta * 180 / Math.PI).toFixed(0)}° & SNR = ${snrDb.toFixed(1)} dB`
      : 'Shannon Capacity vs. SNR (0 to 30 dB): BPSK vs. 1D PAM vs. Pleccative S²',
    w * 0.5,
    28
  );

  // Axes
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padL, padT);
  ctx.lineTo(padL, padB);
  ctx.lineTo(padR, padB);
  ctx.stroke();

  const maxBits = 10;
  const mapX = (db: number) => padL + (db / 30) * plotW;
  const mapY = (bits: number) => padB - (Math.min(maxBits, bits) / maxBits) * plotH;

  // BPSK line (1 bit cap)
  ctx.strokeStyle = '#94A3B8';
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  for (let db = 0; db <= 30; db += 1) {
    const lin = Math.pow(10, db / 10);
    const b = Math.min(1.0, Math.log2(1 + lin));
    if (db === 0) ctx.moveTo(mapX(db), mapY(b));
    else ctx.lineTo(mapX(db), mapY(b));
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // 1D Axis
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let db = 0; db <= 30; db += 0.5) {
    const lin = Math.pow(10, db / 10);
    const b = 0.5 * Math.log2(1 + lin);
    if (db === 0) ctx.moveTo(mapX(db), mapY(b));
    else ctx.lineTo(mapX(db), mapY(b));
  }
  ctx.stroke();

  // S^2 Sphere at current theta
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 3;
  const sinSq = Math.sin(theta) ** 2;
  ctx.beginPath();
  for (let db = 0; db <= 30; db += 0.5) {
    const lin = Math.pow(10, db / 10);
    const b = 0.5 * Math.log2(1 + lin) + 0.5 * Math.log2(1 + lin * sinSq);
    if (db === 0) ctx.moveTo(mapX(db), mapY(b));
    else ctx.lineTo(mapX(db), mapY(b));
  }
  ctx.stroke();

  // Active SNR marker
  const linNow = Math.pow(10, snrDb / 10);
  const bitsNow = 0.5 * Math.log2(1 + linNow) + 0.5 * Math.log2(1 + linNow * sinSq);
  const mx = mapX(snrDb);
  const my = mapY(bitsNow);
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(mx, my, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#34D399';
  ctx.font = '11px monospace';
  ctx.fillText(`S² (${bitsNow.toFixed(2)} bits @ ${snrDb.toFixed(0)} dB)`, Math.min(padR - 95, Math.max(padL + 95, mx)), my - 12);

  ctx.fillStyle = '#94A3B8';
  ctx.fillText('Gray Dashed: BPSK (1.0 bit max)  ·  Blue: 1D Polar  ·  Emerald: 2-DOF S² Sphere', w * 0.5, h - 16);
}

function drawMarcusValley(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const cx = w * 0.5;
  const baseY = h * 0.78;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('Theorem VI: Quartic Restoring Potential V(|P|) = λ(1 - |P|²)²', cx, 28);

  const mapX = (r: number) => cx + r * 110;
  const mapY = (v: number) => baseY - v * 120;

  ctx.strokeStyle = '#6366F1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let r = -1.6; r <= 1.6; r += 0.04) {
    const v = 0.7 * Math.pow(1 - r * r, 2);
    if (r === -1.6) ctx.moveTo(mapX(r), mapY(v));
    else ctx.lineTo(mapX(r), mapY(v));
  }
  ctx.stroke();

  // Oscillating marble settling into |P| = 1 trough
  const decay = Math.exp(-((t * 0.4) % 2.4) * 1.1);
  const rBall = 1.0 + 0.42 * decay * Math.cos(t * 7);
  const vBall = 0.7 * Math.pow(1 - rBall * rBall, 2);

  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(mapX(rBall), mapY(vBall) - 7, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#34D399';
  ctx.font = '11px monospace';
  ctx.fillText('|P| = -1', mapX(-1), baseY + 18);
  ctx.fillText('|P| = +1 (Ground Minimum)', mapX(1), baseY + 18);
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('Restoring Force F_ε = -8λε pulls amplitude deviations straight back to |P| = 1', cx, h - 14);
}

function drawTheoremVComparison(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theta: number,
  phi: number,
  t: number,
  noiseActive: boolean,
  showIsotropic: boolean,
  proj: ProjFn
) {
  const cx = showIsotropic ? w * 0.32 : w * 0.5;
  const cy = h * 0.54;
  const R = 82;

  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText(
    showIsotropic
      ? 'Theorem V Scope: Azimuthal Deflection (Left) vs. Isotropic Noise Impact (Right)'
      : 'Theorem V Tangent Splitting: ⟨δH_φ, ∇_θ P⟩_g = 0 (90° Deflection)',
    w * 0.5,
    28
  );

  drawWireframeSphere(ctx, cx, cy, R, theta, proj);
  const rLat = R * Math.sin(theta);
  const yLat = -R * Math.cos(theta);
  const pTip = proj(cx, cy, rLat * Math.cos(phi), yLat, rLat * Math.sin(phi));
  const pNorth = proj(cx, cy, R * Math.sin(Math.max(0.1, theta - 0.35)) * Math.cos(phi), -R * Math.cos(Math.max(0.1, theta - 0.35)), R * Math.sin(Math.max(0.1, theta - 0.35)) * Math.sin(phi));

  // Signal gradient
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(pTip.px, pTip.py);
  ctx.lineTo(pNorth.px, pNorth.py);
  ctx.stroke();

  // Azimuthal ring deflection
  const pulse = (t * 0.9) % 1;
  const pDef = proj(cx, cy, rLat * Math.cos(phi + pulse * 1.1), yLat, rLat * Math.sin(phi + pulse * 1.1));
  ctx.strokeStyle = '#FBBF24';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(pTip.px, pTip.py);
  ctx.lineTo(pDef.px, pDef.py);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(pTip.px, pTip.py, 6.5, 0, Math.PI * 2);
  ctx.fill();

  if (showIsotropic) {
    const rx = w * 0.72;
    const ry = h * 0.54;
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
    ctx.beginPath();
    ctx.arc(rx, ry, R, 0, Math.PI * 2);
    ctx.stroke();

    const isoTheta = theta + (noiseActive ? Math.sin(t * 8) * 0.25 : Math.sin(t * 3) * 0.1);
    const pIso = proj(rx, ry, R * Math.sin(isoTheta) * Math.cos(phi), -R * Math.cos(isoTheta), R * Math.sin(isoTheta) * Math.sin(phi));
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(pIso.px, pIso.py, 6.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FBBF24';
    ctx.font = '11px monospace';
    ctx.fillText('Isotropic δH^θ ≠ 0 shifts θ linearly', rx, h - 18);
    ctx.fillStyle = '#34D399';
    ctx.fillText('Pure δH_φ → 0 1st-order θ error', cx, h - 18);
  } else {
    ctx.fillStyle = '#34D399';
    ctx.font = '11px monospace';
    ctx.fillText('Blue: Polar Signal ∇_θ P   |   Amber Dashed: Sideways δH_φ Deflection (90°)', w * 0.5, h - 18);
  }
}

function drawChernTwist3D(ctx: CanvasRenderingContext2D, w: number, h: number, theta: number, t: number, proj: ProjFn) {
  const cx = w * 0.5;
  const cy = h * 0.53;
  const R = 78;
  const ribbonW = 24;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('Theorem III: Integer Chern–Stokes Twist Invariant (N = 1)', cx, 28);

  const wobble = Math.sin(t * 3) * 6 * Math.sin(theta);
  const steps = 60;
  for (let i = 0; i < steps; i++) {
    const u1 = (i / steps) * Math.PI * 2;
    const u2 = ((i + 1) / steps) * Math.PI * 2;
    const r1 = R + wobble * Math.cos(u1 * 3);
    const r2 = R + wobble * Math.cos(u2 * 3);
    const p1a = proj(cx, cy, (r1 + ribbonW * Math.cos(u1 * 0.5)) * Math.cos(u1), ribbonW * Math.sin(u1 * 0.5), (r1 + ribbonW * Math.cos(u1 * 0.5)) * Math.sin(u1));
    const p1b = proj(cx, cy, (r1 - ribbonW * Math.cos(u1 * 0.5)) * Math.cos(u1), -ribbonW * Math.sin(u1 * 0.5), (r1 - ribbonW * Math.cos(u1 * 0.5)) * Math.sin(u1));
    const p2a = proj(cx, cy, (r2 + ribbonW * Math.cos(u2 * 0.5)) * Math.cos(u2), ribbonW * Math.sin(u2 * 0.5), (r2 + ribbonW * Math.cos(u2 * 0.5)) * Math.sin(u2));
    const p2b = proj(cx, cy, (r2 - ribbonW * Math.cos(u2 * 0.5)) * Math.cos(u2), -ribbonW * Math.sin(u2 * 0.5), (r2 - ribbonW * Math.cos(u2 * 0.5)) * Math.sin(u2));
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(99, 102, 241, 0.75)' : 'rgba(16, 185, 129, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(p1a.px, p1a.py);
    ctx.lineTo(p2a.px, p2a.py);
    ctx.lineTo(p2b.px, p2b.py);
    ctx.lineTo(p1b.px, p1b.py);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.fillStyle = '#34D399';
  ctx.font = '11px monospace';
  ctx.fillText('N = (1/2π) ∬ ω = 1 ∈ ℤ (Continuous deformations cannot change an integer twist)', cx, h - 18);
}

function drawRiemannianGeometry(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theta: number,
  phi: number,
  t: number,
  mode: PresentationVisualMode,
  proj: ProjFn
) {
  const cx = w * 0.5;
  const cy = h * 0.53;
  const R = 92;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  const lbl =
    mode === 'metric-curvature'
      ? 'Axiom II: Curved Metric Tensor g_μν = diag(1, sin²θ)'
      : mode === 'parallel-transport'
      ? 'Corollary 4.2: Parallel Transport Preserves Vector Norm (DV/dt = 0)'
      : 'Divergence-Free Polarity Tensor Flux (∇_μ T^{μν} = 0)';
  ctx.fillText(lbl, cx, 28);

  drawWireframeSphere(ctx, cx, cy, R, theta, proj);
  // Geodesic arc
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let s = 0; s <= Math.PI / 2; s += 0.08) {
    const p = proj(cx, cy, R * Math.sin(s) * Math.cos(phi), -R * Math.cos(s), R * Math.sin(s) * Math.sin(phi));
    if (s === 0) ctx.moveTo(p.px, p.py);
    else ctx.lineTo(p.px, p.py);
  }
  ctx.stroke();

  const sNow = ((t * 0.5) % 1) * (Math.PI / 2);
  const pt = proj(cx, cy, R * Math.sin(sNow) * Math.cos(phi), -R * Math.cos(sNow), R * Math.sin(sNow) * Math.sin(phi));
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(pt.px, pt.py, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px monospace';
  ctx.fillText(`g_φφ = sin²(${(theta * 180 / Math.PI).toFixed(0)}°) = ${(Math.sin(theta) ** 2).toFixed(3)} · Norm Conserved = 1.000`, cx, h - 18);
}

function drawFalsifiabilityBER(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const padL = 70;
  const padR = w - 40;
  const padT = 56;
  const padB = h - 46;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('Pre-Registered Falsifiability Test: Polar Error vs. Noise Amplitude (η)', w * 0.5, 28);

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.beginPath();
  ctx.moveTo(padL, padT);
  ctx.lineTo(padL, padB);
  ctx.lineTo(padR, padB);
  ctx.stroke();

  // Linear isotropic noise O(η)
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let u = 0; u <= 1; u += 0.05) {
    const x = padL + u * (padR - padL);
    const y = padB - u * (padB - padT) * 0.85;
    if (u === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Quadratic azimuthal noise O(η²)
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let u = 0; u <= 1; u += 0.05) {
    const x = padL + u * (padR - padL);
    const y = padB - u * u * (padB - padT) * 0.55;
    if (u === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  const uDot = (t * 0.25) % 1;
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(padL + uDot * (padR - padL), padB - uDot * uDot * (padB - padT) * 0.55, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px monospace';
  ctx.fillText('Amber: Isotropic O(η) Linear Drift   |   Emerald: Pure Azimuthal O(η²) Quadratic Prediction', w * 0.5, h - 16);
}

function drawComparisonBars(ctx: CanvasRenderingContext2D, w: number, h: number, focusHardware: boolean) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText(
    focusHardware
      ? 'Operating Temperature & Error-Correction Overhead Profile'
      : 'Bits Per Symbol (15 dB SNR) Across Computing Paradigms',
    w * 0.5,
    28
  );

  const bars = focusHardware
    ? [
        { label: 'Classical CMOS', val: 95, desc: '300 K · Minimal Parity', color: '#94A3B8' },
        { label: 'Quantum Qubit (NISQ)', val: 18, desc: '15 mK Cryo · QEC Needed', color: '#38BDF8' },
        { label: 'Artiliadin Pleccative', val: 88, desc: '300 K Target · Azimuthal Shield', color: '#10B981' },
      ]
    : [
        { label: 'Classical Bit {0, 1}', val: 20, desc: '1.00 bit/sym', color: '#94A3B8' },
        { label: 'Quantum Qubit (Holevo)', val: 20, desc: '≤ 1.00 bit readout', color: '#38BDF8' },
        { label: 'Pleccative S² (15 dB)', val: 96, desc: '5.03 bits/sym (Shannon)', color: '#10B981' },
      ];

  bars.forEach((b, idx) => {
    const y = 85 + idx * 72;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 12px sans-serif';
    ctx.fillText(b.label, 48, y);

    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(48, y + 10, w - 96, 24, 6);
    ctx.fill();

    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.roundRect(48, y + 10, ((w - 96) * b.val) / 100, 24, 6);
    ctx.fill();

    ctx.textAlign = 'right';
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '11px monospace';
    ctx.fillText(b.desc, w - 48, y);
  });
}

function drawOpticalFiberStage(ctx: CanvasRenderingContext2D, w: number, h: number, theta: number, phi: number, t: number, cryo: boolean) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText(
    cryo
      ? 'Low-Thermal-Load Optical Control Fiber → 15 mK Cryo Quantum Stage'
      : 'Birefringent Poincaré-Sphere Optical Fiber Separating θ and φ',
    w * 0.5,
    28
  );

  // Fiber tube
  const fy = h * 0.52;
  ctx.fillStyle = 'rgba(30, 41, 59, 0.8)';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(60, fy - 42, w - 120, 84, 16);
  ctx.fill();
  ctx.stroke();

  // Sinusoidal polarized carrier inside fiber
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 75; x <= w - 75; x += 2) {
    const y = fy + Math.sin(theta) * 28 * Math.sin(x * 0.04 - t * 4 + phi);
    if (x === 75) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  if (cryo) {
    ctx.fillStyle = '#38BDF8';
    ctx.font = '11px monospace';
    ctx.fillText('300 K Classical Modulator', 120, fy - 54);
    ctx.fillText('15 mK Quantum Register', w - 125, fy - 54);
  }
  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px monospace';
  ctx.fillText(
    cryo ? 'Transports classical pulse parameters (θ, φ) — obeys No-Cloning Theorem' : `Optical Polarization State: θ=${(theta * 180 / Math.PI).toFixed(0)}°, φ=${(phi * 180 / Math.PI).toFixed(0)}°`,
    w * 0.5,
    h - 18
  );
}

function drawPipelineDiagram(ctx: CanvasRenderingContext2D, w: number, h: number, roadmap: boolean, t: number) {
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText(
    roadmap
      ? '24-Month Mainstream Transition Pipeline'
      : 'Lean 4 Formal Verification Dependency Graph',
    w * 0.5,
    28
  );

  const steps = roadmap
    ? ['1. Lean 4 Proofs', '2. Isotropic Bench', '3. Optics Lab Test', '4. 3-Paper Peer Review']
    : ['Axiom II Metric', 'Hopf Closure (N=1)', 'Theorem V Zero-Drift', 'Mathlib4 Build'];

  const activeIdx = Math.floor(t * 0.6) % steps.length;
  steps.forEach((s, idx) => {
    const sx = w * (0.15 + idx * 0.233);
    const sy = h * 0.52;
    const active = idx === activeIdx;

    ctx.fillStyle = active ? 'rgba(79, 70, 229, 0.28)' : '#1E293B';
    ctx.strokeStyle = active ? '#10B981' : '#475569';
    ctx.lineWidth = active ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.roundRect(sx - 66, sy - 34, 132, 68, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = active ? '#34D399' : '#E2E8F0';
    ctx.font = '600 11px sans-serif';
    ctx.fillText(s, sx, sy + 4);

    if (idx < steps.length - 1) {
      ctx.strokeStyle = '#64748B';
      ctx.beginPath();
      ctx.moveTo(sx + 68, sy);
      ctx.lineTo(sx + w * 0.233 - 68, sy);
      ctx.stroke();
    }
  });

  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px monospace';
  ctx.fillText('Every proof verified against mathlib4 and tested under 3D isotropic noise benchmarks', w * 0.5, h - 18);
}

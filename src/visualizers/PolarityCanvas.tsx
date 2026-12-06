/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { PleccativeState } from '../domain/mathEngine';

interface PolarityCanvasProps {
  state: PleccativeState;
  mode: 'manifold' | 'comparison' | 'interference';
  noiseActive?: boolean;
  collapsedQubitPole?: '0' | '1' | null;
}

export const PolarityCanvas: React.FC<PolarityCanvasProps> = ({
  state,
  mode,
  noiseActive = false,
  collapsedQubitPole = null,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [rotation, setRotation] = useState({ x: 0.3, y: 0.5 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2;

      if (mode === 'manifold') {
        // Draw Artiliadin Pleccative Polarity Sphere & Riemannian Geodesic
        drawPleccativeManifold(ctx, cx, cy, state, rotation, time);
      } else if (mode === 'comparison') {
        // Draw Side-by-Side: Quantum Bloch Sphere vs Artiliadin Polarity Sphere
        drawComparisonSpheres(ctx, width, height, state, rotation, time, noiseActive, collapsedQubitPole);
      } else {
        // Draw Signal Interference Waveforms
        drawInterferenceWaveform(ctx, width, height, state, time);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [state, mode, rotation, noiseActive, collapsedQubitPole]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setDragStart({ x: e.clientX, y: e.clientY });
    setRotation(prev => ({
      x: Math.max(-Math.PI / 2, Math.min(Math.PI / 2, prev.x + dy * 0.008)),
      y: prev.y + dx * 0.008
    }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="relative w-full bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-xl flex flex-col items-center">
      <div className="absolute top-3 left-4 z-10 flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-950/85 px-3 py-1.5 rounded-md border border-slate-800 backdrop-blur">
        <span>θ: {(state.theta * (180 / Math.PI)).toFixed(1)}°</span>
        <span>·</span>
        <span>φ: {(state.phi * (180 / Math.PI)).toFixed(1)}°</span>
        <span>·</span>
        <span>Index: {state.polarityIndex > 0 ? `+${state.polarityIndex}` : state.polarityIndex}</span>
      </div>

      <canvas
        ref={canvasRef}
        width={720}
        height={420}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="w-full h-[420px] cursor-grab active:cursor-grabbing"
      />

      <div className="absolute bottom-3 right-4 z-10 text-[11px] font-mono text-slate-400 bg-slate-950/80 px-2.5 py-1 rounded border border-slate-800 pointer-events-none">
        Click & Drag to Rotate Manifold
      </div>
    </div>
  );
};

// Helper drawing functions for Canvas
function drawPleccativeManifold(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  state: PleccativeState,
  rotation: { x: number; y: number },
  time: number
) {
  const radius = 120;

  // Background gradient grid
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  // Draw coordinate axes
  ctx.save();
  ctx.translate(cx, cy);

  // Rotate based on user drag
  // Simple 3D projection
  const cosY = Math.cos(rotation.y);
  const sinY = Math.sin(rotation.y);
  const cosX = Math.cos(rotation.x);
  const sinX = Math.sin(rotation.x);

  const project = (x: number, y: number, z: number) => {
    // rotate Y
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;
    // rotate X
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;
    return { px: x1, py: y2, pz: z2 };
  };

  // Draw Meridian and Latitude rings
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;

  for (let lat = -Math.PI / 3; lat <= Math.PI / 3; lat += Math.PI / 6) {
    ctx.beginPath();
    const rLat = radius * Math.cos(lat);
    const yLat = radius * Math.sin(lat);
    let first = true;
    for (let a = 0; a <= Math.PI * 2; a += 0.05) {
      const x = rLat * Math.cos(a);
      const z = rLat * Math.sin(a);
      const { px, py } = project(x, yLat, z);
      if (first) {
        ctx.moveTo(px, py);
        first = false;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();
  }

  // Draw Polar Axis (+1 to -1)
  const top = project(0, -radius - 20, 0);
  const bot = project(0, radius + 20, 0);
  ctx.strokeStyle = 'rgba(99, 102, 241, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(top.px, top.py);
  ctx.lineTo(bot.px, bot.py);
  ctx.stroke();

  // Labels for poles
  ctx.fillStyle = '#10b981';
  ctx.font = '12px monospace';
  ctx.fillText('+1 (Positive Pole)', top.px - 45, top.py - 10);

  ctx.fillStyle = '#ef4444';
  ctx.fillText('-1 (Negative Pole)', bot.px - 45, bot.py + 20);

  // Draw Sphere Wireframe Equator
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.beginPath();
  let firstEq = true;
  for (let a = 0; a <= Math.PI * 2; a += 0.05) {
    const x = radius * Math.cos(a);
    const z = radius * Math.sin(a);
    const { px, py } = project(x, 0, z);
    if (firstEq) {
      ctx.moveTo(px, py);
      firstEq = false;
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.stroke();

  // Draw Riemannian Geodesic trajectory
  ctx.strokeStyle = 'rgba(79, 70, 229, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  let firstGeo = true;
  for (let t = 0; t <= Math.PI * 2; t += 0.05) {
    const gx = radius * Math.sin(state.theta + Math.sin(t + time) * 0.1) * Math.cos(state.phi + t);
    const gz = radius * Math.sin(state.theta + Math.sin(t + time) * 0.1) * Math.sin(state.phi + t);
    const gy = radius * Math.cos(state.theta);
    const { px, py } = project(gx, gy, gz);
    if (firstGeo) {
      ctx.moveTo(px, py);
      firstGeo = false;
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.stroke();

  // Draw active Pleccative vector point P(theta, phi)
  const pxVal = radius * Math.sin(state.theta) * Math.cos(state.phi);
  const pyVal = radius * Math.cos(state.theta);
  const pzVal = radius * Math.sin(state.theta) * Math.sin(state.phi);
  const activePt = project(pxVal, pyVal, pzVal);

  // Connection vector from center
  const centerPt = project(0, 0, 0);
  ctx.strokeStyle = '#4f46e5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerPt.px, centerPt.py);
  ctx.lineTo(activePt.px, activePt.py);
  ctx.stroke();

  // Glowing point handle
  const gradient = ctx.createRadialGradient(activePt.px, activePt.py, 2, activePt.px, activePt.py, 16);
  gradient.addColorStop(0, '#10b981');
  gradient.addColorStop(0.5, 'rgba(79, 70, 229, 0.6)');
  gradient.addColorStop(1, 'transparent');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(activePt.px, activePt.py, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(activePt.px, activePt.py, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#38bdf8';
  ctx.font = '11px monospace';
  ctx.fillText(`P(θ,φ) [r=${state.r}]`, activePt.px + 12, activePt.py - 10);

  ctx.restore();
}

function drawComparisonSpheres(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: PleccativeState,
  rotation: { x: number; y: number },
  time: number,
  noiseActive: boolean,
  collapsedQubitPole: '0' | '1' | null
) {
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, width, height);

  // Center Divider
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width * 0.5, 24);
  ctx.lineTo(width * 0.5, height - 24);
  ctx.stroke();

  const leftCx = width * 0.26;
  const rightCx = width * 0.74;
  const cy = height / 2;
  const radius = 92;

  const cosY = Math.cos(rotation.y);
  const sinY = Math.sin(rotation.y);
  const cosX = Math.cos(rotation.x);
  const sinX = Math.sin(rotation.x);

  const project = (x: number, y: number, z: number) => {
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;
    const y2 = y * cosX - z1 * sinX;
    return { px: x1, py: y2 };
  };

  // --- LEFT: Quantum Bloch Sphere ---
  ctx.save();
  ctx.translate(leftCx, cy);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('Quantum Bloch Sphere (Qubit)', 0, -142);
  ctx.font = '11px monospace';
  ctx.fillStyle = collapsedQubitPole || noiseActive ? '#FBBF24' : '#38BDF8';
  ctx.fillText(
    collapsedQubitPole
      ? `COLLAPSED to |${collapsedQubitPole}⟩ (θ,φ lost!)`
      : noiseActive
      ? 'DECOHERING: Phase drifting under noise'
      : 'α|0⟩ + β|1⟩ · Probabilistic Superposition',
    0,
    -122
  );

  // Wireframe circle
  ctx.strokeStyle = noiseActive ? 'rgba(245, 158, 11, 0.4)' : 'rgba(148, 163, 184, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Equator ellipse
  ctx.beginPath();
  ctx.ellipse(0, 0, radius, radius * 0.35, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Poles
  ctx.fillStyle = '#38BDF8';
  ctx.font = '11px monospace';
  ctx.fillText('|0⟩ (+z)', 0, -radius - 10);
  ctx.fillText('|1⟩ (-z)', 0, radius + 18);

  // Bloch vector: collapses straight to pole if measured, or jitters under noise
  const pZero = Math.pow(Math.cos(state.theta / 2), 2) * 100;
  const pOne = Math.pow(Math.sin(state.theta / 2), 2) * 100;

  let bTheta = state.theta + Math.sin(time * 2.2) * (noiseActive ? 0.55 : 0.14);
  let bPhi = state.phi + (noiseActive ? Math.cos(time * 4.5) * 0.85 : Math.sin(time) * 0.1);
  if (collapsedQubitPole === '0') {
    bTheta = 0;
  } else if (collapsedQubitPole === '1') {
    bTheta = Math.PI;
  }

  const bx = radius * Math.sin(bTheta) * Math.cos(bPhi);
  const bz = radius * Math.sin(bTheta) * Math.sin(bPhi);
  const by = -radius * Math.cos(bTheta);
  const bp = project(bx, by, bz);

  ctx.strokeStyle = collapsedQubitPole || noiseActive ? '#F59E0B' : '#38BDF8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(bp.px, bp.py);
  ctx.stroke();

  ctx.fillStyle = collapsedQubitPole || noiseActive ? '#F59E0B' : '#38BDF8';
  ctx.beginPath();
  ctx.arc(bp.px, bp.py, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '11px monospace';
  ctx.fillText(
    `Readout: P(|0⟩)=${pZero.toFixed(0)}% · P(|1⟩)=${pOne.toFixed(0)}% (1 bit max)`,
    0,
    radius + 46
  );
  ctx.restore();

  // --- RIGHT: Artiliadin Pleccative Polarity Manifold ---
  ctx.save();
  ctx.translate(rightCx, cy);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('Artiliadin Pleccative Manifold (ℙ)', 0, -142);
  ctx.font = '11px monospace';
  ctx.fillStyle = '#10B981';
  ctx.fillText(
    noiseActive
      ? 'SHIELDED: Theorem V deflected noise at 90°'
      : 'r · P(θ, φ) · Deterministic & Non-Collapsing',
    0,
    -122
  );

  // Wireframe sphere
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.28)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(0, 0, radius, radius * 0.35, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Active θ latitude fiber ring
  const latR = radius * Math.sin(state.theta);
  const latY = -radius * Math.cos(state.theta);
  ctx.strokeStyle = noiseActive ? '#34D399' : 'rgba(99, 102, 241, 0.6)';
  ctx.lineWidth = noiseActive ? 2.2 : 1.5;
  ctx.beginPath();
  for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.12) {
    const ringPt = project(latR * Math.cos(a), latY, latR * Math.sin(a));
    if (a === 0) ctx.moveTo(ringPt.px, ringPt.py);
    else ctx.lineTo(ringPt.px, ringPt.py);
  }
  ctx.stroke();

  ctx.fillStyle = '#10B981';
  ctx.font = '11px monospace';
  ctx.fillText('+1 (Positive Pole)', 0, -radius - 10);
  ctx.fillStyle = '#EF4444';
  ctx.fillText('-1 (Negative Pole)', 0, radius + 18);

  // Pleccative active point (remains exact regardless of measurement or noise!)
  const pxVal = latR * Math.cos(state.phi);
  const pzVal = latR * Math.sin(state.phi);
  const pyVal = latY;
  const pp = project(pxVal, pyVal, pzVal);

  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(pp.px, pp.py);
  ctx.stroke();

  if (noiseActive) {
    const deflect = project(
      latR * Math.cos(state.phi + Math.sin(time * 6) * 0.6),
      latY,
      latR * Math.sin(state.phi + Math.sin(time * 6) * 0.6)
    );
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(pp.px, pp.py);
    ctx.lineTo(deflect.px, deflect.py);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(pp.px, pp.py, 6.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(pp.px, pp.py, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#34D399';
  ctx.font = '11px monospace';
  ctx.fillText(
    `Readout: Exact ${state.polarityIndex > 0 ? `+${state.polarityIndex}` : state.polarityIndex} (${state.entropy} bits · 0 Collapse)`,
    0,
    radius + 46
  );

  ctx.restore();
}

function drawInterferenceWaveform(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: PleccativeState,
  time: number
) {
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '13px sans-serif';
  ctx.fillText('Artiliadin Spectral Waveform & Riemannian Phase Coupling', 30, 35);

  const cy = height / 2;
  const amplitude = 60 * state.r;

  // Draw Axis
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(30, cy);
  ctx.lineTo(width - 30, cy);
  ctx.stroke();

  // Draw Classical Binary Wave (square-ish)
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let x = 30; x < width - 30; x += 2) {
    const val = Math.sin(x * 0.02 + time * 2) > 0 ? 30 : -30;
    if (x === 30) ctx.moveTo(x, cy + val);
    else ctx.lineTo(x, cy + val);
  }
  ctx.stroke();

  // Draw Pleccative Continuous Polarity Wave
  ctx.strokeStyle = '#4f46e5';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 30; x < width - 30; x += 1) {
    const freq = 0.025 + state.theta * 0.01;
    const val = amplitude * Math.sin(x * freq + time * 3 + state.phi) * Math.cos(state.polarityIndex * x * 0.005);
    if (x === 30) ctx.moveTo(x, cy + val);
    else ctx.lineTo(x, cy + val);
  }
  ctx.stroke();

  // Secondary harmonic
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let x = 30; x < width - 30; x += 1) {
    const val = (amplitude * 0.5) * Math.cos(x * 0.035 - time * 2);
    if (x === 30) ctx.moveTo(x, cy + val);
    else ctx.lineTo(x, cy + val);
  }
  ctx.stroke();

  // Legend
  ctx.fillStyle = '#94a3b8';
  ctx.font = '11px monospace';
  ctx.fillText('— Classical Binary Square Wave', 30, height - 25);
  ctx.fillStyle = '#4f46e5';
  ctx.fillText('— Artiliadin Continuous Pleccative Wave (θ-modulated)', 260, height - 25);
  ctx.fillStyle = '#10b981';
  ctx.fillText('— Marcus Spectral Harmonic', 570, height - 25);
}

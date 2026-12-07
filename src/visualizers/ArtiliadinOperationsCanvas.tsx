/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Video, Square, Download, Film } from 'lucide-react';

export type ArtiliadinStageId = 'reel' | 'op1' | 'op2' | 'op3' | 'op4' | 'op5';

interface ArtiliadinOperationsCanvasProps {
  stage: ArtiliadinStageId;
  onSelectStage: (stage: ArtiliadinStageId) => void;
  thetaDeg: number;
  noiseAmp: number;
  stiffnessLambda: number;
  shieldEnabled: boolean;
  noiseType: 'azimuthal' | 'isotropic';
  pulseTrigger: number;
}

const REEL_DURATION_SEC = 25.0;

interface ReelChapter {
  id: ArtiliadinStageId;
  start: number;
  end: number;
  label: string;
}

const REEL_CHAPTERS: ReelChapter[] = [
  { id: 'op1', start: 0, end: 5, label: '01 · Curved Metric Ruler' },
  { id: 'op2', start: 5, end: 10, label: '02 · Conserved Tensor Flux' },
  { id: 'op3', start: 10, end: 15, label: '03 · Chern Twist (N = 1)' },
  { id: 'op4', start: 15, end: 20, label: '04 · 90° Azimuthal Shield' },
  { id: 'op5', start: 20, end: 25, label: '05 · Marcus Restoring Bowl' },
];

export const ArtiliadinOperationsCanvas: React.FC<ArtiliadinOperationsCanvasProps> = ({
  stage,
  onSelectStage,
  thetaDeg,
  noiseAmp,
  stiffnessLambda,
  shieldEnabled,
  noiseType,
  pulseTrigger,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [reelTime, setReelTime] = useState<number>(0);
  const reelTimeRef = useRef<number>(0);
  const animTimeRef = useRef<number>(0);
  const pulseAgeRef = useRef<number>(99);

  // Real browser MediaRecorder state for genuine .webm video generation
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recordError, setRecordError] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    if (pulseTrigger > 0) {
      pulseAgeRef.current = 0;
    }
  }, [pulseTrigger]);

  useEffect(() => {
    return () => {
      if (recordedUrl) {
        URL.revokeObjectURL(recordedUrl);
      }
    };
  }, [recordedUrl]);

  const stopRecording = () => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleStartRecording = () => {
    const canvas = canvasRef.current;
    if (!canvas || typeof MediaRecorder === 'undefined' || !('captureStream' in canvas)) {
      setRecordError('Video export requires a browser supporting canvas MediaRecorder.');
      return;
    }
    setRecordError(null);
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
      setRecordedUrl(null);
    }

    try {
      const stream = canvas.captureStream(30);
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      const recorder = new MediaRecorder(stream, { mimeType });
      chunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mimeType });
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
        setIsRecording(false);
      };

      if (stage === 'reel') {
        reelTimeRef.current = 0;
        setReelTime(0);
      }
      setPlaying(true);
      recorder.start(200);
      recorderRef.current = recorder;
      setIsRecording(true);
    } catch {
      setRecordError('Unable to initialize browser video stream recording.');
      setIsRecording(false);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    let lastTs = performance.now();

    const drawGrid = (w: number, h: number) => {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.07)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    };

    const drawHeaderOverlay = (w: number, title: string, subtitle: string) => {
      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 13px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(title, 20, 26);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '11px ui-monospace, monospace';
      ctx.fillText(subtitle, 20, 44);

      if (isRecording) {
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(w - 92, 22, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FCA5A5';
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.textAlign = 'right';
        ctx.fillText('REC WEBM', w - 20, 26);
      }
    };

    // Scene 1: Curved Metric vs Flat Ruler + Parallel Transport
    const drawOp1Metric = (w: number, h: number, t: number) => {
      const thRad = (thetaDeg * Math.PI) / 180;
      const gPhiPhi = Math.pow(Math.sin(thRad), 2);
      const midX = w * 0.5;

      drawHeaderOverlay(
        w,
        'Operation 01 · Curved Metric Ruler & Norm-Conserving Transport',
        `θ = ${thetaDeg}° · g_φφ = sin²(θ) = ${gPhiPhi.toFixed(3)} · Vector Norm Locked = 1.000`
      );

      // Divider
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(midX, 62);
      ctx.lineTo(midX, h - 24);
      ctx.stroke();
      ctx.setLineDash([]);

      // Left: Bare Flat Coordinates (Distortion)
      const lx = w * 0.25;
      const cy = h * 0.54;
      ctx.fillStyle = '#94A3B8';
      ctx.font = 'bold 11px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('WITHOUT ARTILIADIN (Flat Paper Ruler)', lx, 74);

      const phase = (t * 0.9) % (Math.PI * 2);
      const stretch = 1 + 0.48 * Math.abs(Math.sin(phase));
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
      ctx.lineWidth = 1.5;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(lx - 80, cy + i * 24);
        ctx.lineTo(lx + 80, cy + i * 24);
        ctx.stroke();
      }
      // Stretched distorting arrow
      const flatLen = 46 * stretch;
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(lx - 15, cy + 16);
      ctx.lineTo(lx - 15 + flatLen * Math.cos(phase * 0.5), cy + 16 - flatLen * Math.sin(phase * 0.5));
      ctx.stroke();
      ctx.fillStyle = '#FBBF24';
      ctx.font = '11px ui-monospace, monospace';
      ctx.fillText(`Unbounded Norm: ${stretch.toFixed(2)}× Drift`, lx, h - 30);

      // Right: Artiliadin Curved S2 Metric & Parallel Transport
      const rx = w * 0.75;
      const R = Math.min(w * 0.17, 94);
      ctx.fillStyle = '#34D399';
      ctx.font = 'bold 11px Inter, system-ui, sans-serif';
      ctx.fillText('WITH ARTILIADIN (Axiom II Metric g_μν)', rx, 74);

      // Sphere wireframe
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(rx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Latitude ring at thetaDeg
      const ringY = cy - R * Math.cos(thRad);
      const ringRx = Math.max(8, R * Math.sin(thRad));
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(rx, ringY, ringRx, ringRx * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Meridian arc
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(rx, cy, R * 0.45, R, 0, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();

      // Parallel-transported point + fixed-length tangent vector
      const ang = t * 1.1;
      const px = rx + ringRx * Math.cos(ang);
      const py = ringY + ringRx * 0.3 * Math.sin(ang);

      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();

      // Tangent vector of constant metric length 32px
      const tx = -Math.sin(ang) * 26;
      const ty = Math.cos(ang) * 9 - 16;
      const normFactor = 30 / Math.hypot(tx, ty);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + tx * normFactor, py + ty * normFactor);
      ctx.stroke();

      ctx.fillStyle = '#34D399';
      ctx.font = '11px ui-monospace, monospace';
      ctx.fillText('Levi-Civita Transport Norm: 1.000', rx, h - 30);
    };

    // Scene 2: Conserved Polarity Tensor Flux
    const drawOp2Tensor = (w: number, h: number, t: number) => {
      const midX = w * 0.5;
      const cy = h * 0.55;
      drawHeaderOverlay(
        w,
        'Operation 02 · Conserved Polarity Tensor Flux (∇_μ T^{μν} = 0)',
        shieldEnabled
          ? 'Divergence-Free Mode · Input Flux = Output Flux (100% Conserved)'
          : 'Unconstrained Analog Mode · Radial Amplitude Leakage Active'
      );

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(midX, 62);
      ctx.lineTo(midX, h - 24);
      ctx.stroke();
      ctx.setLineDash([]);

      // Left: Bare Leaky Coupling
      const lx = w * 0.25;
      ctx.fillStyle = '#94A3B8';
      ctx.font = 'bold 11px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('WITHOUT ARTILIADIN (Unconstrained Leakage)', lx, 74);

      ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(lx, cy, 34, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 8; i++) {
        const p = (t * 0.65 + i * 0.125) % 1;
        if (p < 0.45) {
          const x = lx - 130 + (p / 0.45) * 100;
          const y = cy + (i % 2 === 0 ? -10 : 10);
          ctx.fillStyle = '#FBBF24';
          ctx.beginPath();
          ctx.arc(x, y, 3.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Half leak upward/downward
          const leak = (p - 0.45) / 0.55;
          const angle = i % 3 === 0 ? 0 : (i % 2 === 0 ? -1.1 : 1.1);
          const x = lx + leak * 115 * Math.cos(angle);
          const y = cy + leak * 95 * Math.sin(angle);
          ctx.fillStyle = i % 3 === 0 ? '#FBBF24' : 'rgba(239, 68, 68, 0.75)';
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = '#FCA5A5';
      ctx.font = '11px ui-monospace, monospace';
      ctx.fillText('Net Divergence ≠ 0 (Flux Lost)', lx, h - 30);

      // Right: Artiliadin Conserved Tensor Pipes
      const rx = w * 0.75;
      ctx.fillStyle = '#34D399';
      ctx.font = 'bold 11px Inter, system-ui, sans-serif';
      ctx.fillText('WITH ARTILIADIN (∇_μ T^{μν} = 0)', rx, 74);

      // Curved flow manifold tubes
      const lanes = [-32, -11, 11, 32];
      lanes.forEach((dy) => {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rx - 135, cy + dy * 1.4);
        ctx.bezierCurveTo(rx - 45, cy + dy * 0.6, rx + 45, cy + dy * 0.6, rx + 135, cy + dy * 1.4);
        ctx.stroke();

        for (let k = 0; k < 3; k++) {
          const prog = (t * 0.75 + k * 0.33 + Math.abs(dy) * 0.01) % 1;
          const x = rx - 135 + prog * 270;
          const arch = 1 - 0.55 * Math.sin(prog * Math.PI);
          const y = cy + dy * 1.4 * arch;
          ctx.fillStyle = '#34D399';
          ctx.beginPath();
          ctx.arc(x, y, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.strokeStyle = '#6366F1';
      ctx.lineWidth = 2;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.beginPath();
      ctx.arc(rx, cy, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#E0E7FF';
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText('T^{μν}', rx, cy + 4);

      ctx.fillStyle = '#34D399';
      ctx.font = '11px ui-monospace, monospace';
      ctx.fillText('Input Flux 100% = Output Flux 100%', rx, h - 30);
    };

    // Scene 3: Chern-Stokes Topological Twist N = 1
    const drawOp3Chern = (w: number, h: number, t: number) => {
      const cx = w * 0.5;
      const cy = h * 0.54;
      const shake = shieldEnabled ? Math.sin(t * 9) * (noiseAmp * 8) : 0;

      drawHeaderOverlay(
        w,
        'Operation 03 · Chern–Stokes Topological Bundle (Integer Twist N = 1)',
        `Gauge Transition e^{iφ} on U_N ∩ U_S · Integrated Winding N = 1.000 ∈ ℤ`
      );

      // Sphere envelope
      const R = 95;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Mobius-like twisted U(1) fiber ribbon around sphere
      const steps = 72;
      for (let i = 0; i < steps; i++) {
        const a1 = (i / steps) * Math.PI * 2 + t * 0.7;
        const a2 = ((i + 1) / steps) * Math.PI * 2 + t * 0.7;

        const w1 = Math.sin(a1 * 0.5) * 20;
        const w2 = Math.sin(a2 * 0.5) * 20;

        const x1 = cx + (R + 24) * Math.cos(a1);
        const y1 = cy + 46 * Math.sin(a1) + Math.sin(a1 * 2) * shake * 0.3;
        const x2 = cx + (R + 24) * Math.cos(a2);
        const y2 = cy + 46 * Math.sin(a2) + Math.sin(a2 * 2) * shake * 0.3;

        // Top edge (Emerald)
        ctx.strokeStyle = Math.sin(a1) >= 0 ? '#10B981' : 'rgba(16, 185, 129, 0.35)';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1 - w1);
        ctx.lineTo(x2, y2 - w2);
        ctx.stroke();

        // Bottom edge (Amber/Gold)
        ctx.strokeStyle = Math.sin(a1) >= 0 ? '#F59E0B' : 'rgba(245, 158, 11, 0.35)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(x1, y1 + w1);
        ctx.lineTo(x2, y2 + w2);
        ctx.stroke();

        if (i % 3 === 0) {
          ctx.strokeStyle = 'rgba(129, 140, 248, 0.45)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x1, y1 - w1);
          ctx.lineTo(x1, y1 + w1);
          ctx.stroke();
        }
      }

      // Integer sector gauge box
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(cx - 165, h - 50, 330, 32, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#34D399';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Chern Invariant N = (1/2π)∬ ω = 1 ∈ ℤ (Cannot Unwind)', cx, h - 30);
    };

    // Scene 4: Theorem V Azimuthal Perturbation Cannon
    const drawOp4Shield = (w: number, h: number, t: number) => {
      const thRad = (thetaDeg * Math.PI) / 180;
      const pulseFactor = pulseAgeRef.current < 2.2 ? Math.exp(-pulseAgeRef.current * 1.1) : 0;
      const effectiveNoise = Math.max(noiseAmp, pulseFactor * 0.55);

      const isIsotropic = noiseType === 'isotropic' || !shieldEnabled;

      drawHeaderOverlay(
        w,
        'Operation 04 · Theorem V 90° Azimuthal Orthogonality Shield',
        isIsotropic
          ? 'Isotropic / Unshielded δH^θ Push · Polarity Index θ Oscillates Linearly'
          : 'Azimuthal Perturbation δH_φ · ⟨δH_φ, ∇_θ P⟩_g = 0 (90° Harmless Ring Orbit)'
      );

      const cx = w * 0.54;
      const cy = h * 0.55;
      const R = 96;

      // Wave cannon on left
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = isIsotropic ? '#EF4444' : '#F59E0B';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(24, cy - 22, 92, 44, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isIsotropic ? 'ISOTROPIC δH^θ' : 'AZIMUTHAL δH_φ', 70, cy - 2);
      ctx.fillStyle = isIsotropic ? '#FCA5A5' : '#FCD34D';
      ctx.fillText(`η = ${effectiveNoise.toFixed(2)}`, 70, cy + 13);

      // Incoming noise wave
      ctx.strokeStyle = isIsotropic ? '#EF4444' : '#F59E0B';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 118; x <= cx - R - 8; x += 4) {
        const wy = cy + Math.sin((x - t * 140) * 0.14) * (10 * effectiveNoise + 2);
        if (x === 118) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();

      // Sphere
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Polar axis line
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - R - 10);
      ctx.lineTo(cx, cy + R + 10);
      ctx.stroke();

      // Current tilted angle (with isotropic wobble if applicable)
      const wobbleTheta = isIsotropic ? Math.sin(t * 7) * (effectiveNoise * 0.45) : 0;
      const curTheta = Math.max(0.05, Math.min(Math.PI - 0.05, thRad + wobbleTheta));
      const ringY = cy - R * Math.cos(curTheta);
      const ringRx = Math.max(8, R * Math.sin(curTheta));

      // Latitude ring (deflection path)
      ctx.strokeStyle = isIsotropic ? '#EF4444' : '#10B981';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, ringY, ringRx, ringRx * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Deflected azimuthal ring wave around phi
      if (!isIsotropic) {
        const phiSpin = t * (2.5 + effectiveNoise * 4);
        ctx.strokeStyle = '#F59E0B';
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(cx, ringY, ringRx + 8, (ringRx + 8) * 0.28, 0, phiSpin, phiSpin + Math.PI * 1.1);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // State bead
      const beadPhi = t * (1.2 + (!isIsotropic ? effectiveNoise * 3.5 : 0.4));
      const bx = cx + ringRx * Math.cos(beadPhi);
      const by = ringY + ringRx * 0.28 * Math.sin(beadPhi);
      ctx.strokeStyle = '#6366F1';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(bx, by);
      ctx.stroke();

      ctx.fillStyle = isIsotropic ? '#EF4444' : '#34D399';
      ctx.beginPath();
      ctx.arc(bx, by, 6, 0, Math.PI * 2);
      ctx.fill();

      // Polarity readout meter on right
      const meterX = w - 135;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.strokeStyle = isIsotropic ? '#EF4444' : '#10B981';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(meterX, cy - 55, 115, 110, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = 'bold 10px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('LIVE POLARITY Π', meterX + 57, cy - 32);

      ctx.fillStyle = isIsotropic ? '#FCA5A5' : '#34D399';
      ctx.font = 'bold 18px ui-monospace, monospace';
      ctx.fillText(Math.cos(curTheta).toFixed(3), meterX + 57, cy);

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '10px Inter, sans-serif';
      ctx.fillText(isIsotropic ? 'Drifts linearly!' : '0 linear θ drift!', meterX + 57, cy + 28);
    };

    // Scene 5: Marcus / Ginzburg-Landau Quartic Restoring Potential
    const drawOp5Marcus = (w: number, h: number, t: number) => {
      const cx = w * 0.5;
      const baseY = h * 0.74;
      const scaleX = 128;
      const scaleY = 38;

      const spikeDecay = pulseAgeRef.current < 3.0 ? Math.exp(-pulseAgeRef.current * 1.45 * Math.max(0.6, stiffnessLambda * 0.5)) : 0;
      const rPerturb = shieldEnabled
        ? 0.28 * spikeDecay * Math.cos(t * 7.5)
        : 0.34 * Math.sin(t * 1.4);

      const rCur = 1.0 + rPerturb;
      const eps = rCur - 1.0;
      const force = -8 * stiffnessLambda * eps;

      drawHeaderOverlay(
        w,
        'Operation 05 · Ginzburg–Landau / Marcus Quartic Restoring Bowl (Theorem VI)',
        `λ = ${stiffnessLambda.toFixed(1)} · Radius |P| = ${rCur.toFixed(3)} · Restoring Force F_ε = ${force.toFixed(2)}`
      );

      // Draw V(r) = lambda * (1 - r^2)^2 double well across r in [-1.55, +1.55]
      ctx.strokeStyle = '#6366F1';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let rx = -1.52; rx <= 1.52; rx += 0.03) {
        const v = Math.min(3.4, stiffnessLambda * 0.45 * Math.pow(1 - rx * rx, 2));
        const px = cx + rx * scaleX;
        const py = baseY - v * scaleY;
        if (rx === -1.52) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Unit minimum ticks
      [-1, 1].forEach((pole) => {
        const px = cx + pole * scaleX;
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(px, 68);
        ctx.lineTo(px, baseY + 18);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#34D399';
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`|P| = ${pole > 0 ? '+1' : '-1'}`, px, baseY + 34);
      });

      // Rolling marble at rCur
      const vBall = Math.min(3.4, stiffnessLambda * 0.45 * Math.pow(1 - rCur * rCur, 2));
      const bx = cx + rCur * scaleX;
      const by = baseY - vBall * scaleY - 8;

      ctx.fillStyle = shieldEnabled ? '#10B981' : '#EF4444';
      ctx.beginPath();
      ctx.arc(bx, by, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Force arrow pointing back toward |P|=1
      if (shieldEnabled && Math.abs(eps) > 0.02) {
        const dir = eps > 0 ? -1 : 1;
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(bx, by - 16);
        ctx.lineTo(bx + dir * 34, by - 16);
        ctx.stroke();
      }
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (playing) {
        animTimeRef.current += dt * playbackSpeed;
        pulseAgeRef.current += dt * playbackSpeed;
        if (stage === 'reel') {
          reelTimeRef.current = (reelTimeRef.current + dt * playbackSpeed) % REEL_DURATION_SEC;
          setReelTime(reelTimeRef.current);
        }
      }

      const t = animTimeRef.current;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(520, rect.width || 720);
      const h = 360;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#0B1120';
      ctx.fillRect(0, 0, w, h);
      drawGrid(w, h);

      let activeMode: ArtiliadinStageId = stage;
      if (stage === 'reel') {
        const rt = reelTimeRef.current;
        const found = REEL_CHAPTERS.find((c) => rt >= c.start && rt < c.end);
        activeMode = found ? found.id : 'op5';
      }

      switch (activeMode) {
        case 'op1':
          drawOp1Metric(w, h, t);
          break;
        case 'op2':
          drawOp2Tensor(w, h, t);
          break;
        case 'op3':
          drawOp3Chern(w, h, t);
          break;
        case 'op4':
          drawOp4Shield(w, h, t);
          break;
        case 'op5':
        default:
          drawOp5Marcus(w, h, t);
          break;
      }

      // Reel progress footer inside canvas so exported .webm videos include chapter bar!
      if (stage === 'reel') {
        const pct = reelTimeRef.current / REEL_DURATION_SEC;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(0, h - 14, w, 14);
        ctx.fillStyle = '#4F46E5';
        ctx.fillRect(0, h - 14, w * pct, 14);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 9px ui-monospace, monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`VIDEO REEL ${reelTimeRef.current.toFixed(1)}s / ${REEL_DURATION_SEC.toFixed(0)}s`, w - 12, h - 4);
      }

      ctx.restore();
      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frameId);
  }, [stage, playing, playbackSpeed, thetaDeg, noiseAmp, stiffnessLambda, shieldEnabled, noiseType, isRecording]);

  const currentChapter =
    stage === 'reel'
      ? REEL_CHAPTERS.find((c) => reelTime >= c.start && reelTime < c.end) || REEL_CHAPTERS[0]
      : null;

  return (
    <div className="space-y-3">
      <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-[#0B1120] shadow-inner">
        <canvas
          ref={canvasRef}
          className="w-full h-[min(360px,72vw)] min-h-[260px] block"
        />

        {/* Bottom Player Transport Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 bg-slate-950/90 border-t border-slate-800 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setPlaying((p) => !p)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>

            <button
              onClick={() => setPlaybackSpeed((s) => (s === 1 ? 0.5 : s === 0.5 ? 2 : 1))}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono tabular-nums transition-colors whitespace-nowrap shrink-0"
              title="Toggle animation playback speed"
            >
              {playbackSpeed}x Speed
            </button>

            <button
              onClick={() => {
                reelTimeRef.current = 0;
                animTimeRef.current = 0;
                setReelTime(0);
                setPlaying(true);
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isRecording ? (
              <button
                onClick={handleStartRecording}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Video className="w-3.5 h-3.5" />
                <span>Record Video Clip</span>
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Square className="w-3.5 h-3.5" />
                <span>Stop & Save Video</span>
              </button>
            )}
          </div>
        </div>

        {/* Video Reel Scrubber & Chapters */}
        {stage === 'reel' && (
          <div className="px-3 py-2.5 bg-slate-900 border-t border-slate-800 space-y-2">
            <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-slate-300">
              <span className="truncate">
                Playing: {currentChapter?.label}
              </span>
              <span className="tabular-nums shrink-0 text-indigo-300">
                {reelTime.toFixed(1)}s / {REEL_DURATION_SEC.toFixed(0)}s
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={REEL_DURATION_SEC - 0.1}
              step={0.1}
              value={reelTime}
              onChange={(e) => {
                const val = Number(e.target.value);
                reelTimeRef.current = val;
                setReelTime(val);
              }}
              aria-label="Video timeline scrubber"
              className="w-full accent-indigo-500 cursor-pointer"
            />
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
              {REEL_CHAPTERS.map((chap) => {
                const isActive = currentChapter?.id === chap.id;
                return (
                  <button
                    key={chap.id}
                    onClick={() => {
                      reelTimeRef.current = chap.start;
                      setReelTime(chap.start);
                    }}
                    onDoubleClick={() => onSelectStage(chap.id)}
                    className={`px-2 py-1 rounded text-[10px] font-medium text-left truncate transition-colors ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {chap.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Playable Recorded Video Output */}
      {recordError && (
        <div className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl px-4 py-2.5">
          {recordError}
        </div>
      )}

      {recordedUrl && (
        <div className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <Film className="w-4 h-4" />
              <span>Captured Animation Video Clip (.webm)</span>
            </div>
            <a
              href={recordedUrl}
              download={`artiliadin-${stage}-proof.webm`}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Video</span>
            </a>
          </div>
          <video
            src={recordedUrl}
            controls
            autoPlay
            loop
            className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-black max-h-[280px]"
          />
        </div>
      )}
    </div>
  );
};

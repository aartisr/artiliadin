# Artilia & Pleccative Polarity Studio: Beyond Binary and Qubits

An interactive, Nobel-caliber mathematical research studio and visual tutoring workbench formalizing Artilia Theory, Pleccative Numbers ($\mathbb{P}$), Riemannian geometry, and Marcus-type spectral coupling.

## User Review & Critical Decisions

> [!IMPORTANT]
> The following user preferences were confirmed during the interactive planning session:
> - **Initial Focus Mode**: Pleccative vs. Quantum vs. Classical Comparison sandbox.
> - **Tutoring Starting Depth**: Intuitive Analogy and Visual Dimmer (progressive tiers leading to formal tensor proofs).
> - **Visual Accent Palette**: Indigo (`#4F46E5`) and Emerald (`#059669`) Polarity Gradient on alabaster (`#FAFAFA`) canvas.

- **Open Question / Choice**: None. All core architectural and UX parameters are locked in.

---

## 1. Overview & Core Concept

- **What It Does**: Provides a fully interactive research studio and educational workbench where researchers, students, and mathematicians can explore continuous polarity continuum ($\theta \in [0, \pi]$, $\phi \in [0, 2\pi)$), manipulate Pleccative field tensors, visualize Riemannian manifolds and Marcus spectral interference, and run comparative proof validations against classical bits and quantum qubits.
- **Target Audience / Persona**: Theoretical physicists, mathematicians, quantum engineers, and advanced students exploring post-qubit paradigms.
- **Key Value**: Bridges abstract topology with interactive real-time visual exploration, offering zero-latency mathematical simulation, rigorous information-density metrics (Shannon vs. Von Neumann vs. Artilia entropy), and practical application demos (neuromorphic logic, error-correcting signal transmission, Riemannian key exchange).

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Landing & Polarity Lab**: Launch into the side-by-side comparison sphere or continuous slider manifold. Drag the polarity slider from $-1$ to $+1$ to watch tensor equations, probability distributions, and wave interference update in real time at 60fps.
  2. **Comparative Defense Module**: Inspect formal axioms, conservation equations, information entropy ratios, and noise-resilience curves across Classical, Quantum, and Pleccative models.
  3. **Interactive Applications**: Test Pleccative principles in Error-Correcting Signal Transmission, Continuous Neuromorphic Logic Gates, and Riemannian Cryptographic Key Exchange.
  4. **Guided Tutoring Workbench**: Walk through tiered difficulty levels (*Intuitive Analogy* $\to$ *Undergraduate Tensor Calculus* $\to$ *Nobel Laureate Formal Proof*) with step-by-step Socratic breakdowns.
- **Visual Identity & Theme**:
  - *Aesthetic Direction*: High-precision scientific journal aesthetic inspired by Apple HIG and Swiss grid typography.
  - *Color Palette*: Alabaster canvas (`#FAFAFA`), crisp elevated surfaces (`#FFFFFF` with `#E5E7EB` hairlines), deep obsidian typography (`#0F172A`), and high-contrast Indigo (`#4F46E5`) / Emerald (`#059669`) / Amber (`#D97706`) polarity accents.
  - *Typography*: Geometric sans-serif for UI, monospace tabular numerals for tensor calculations, and styled serif/math styling for equations.
- **Interactive Feedback & Motion**: Smooth micro-interactions ($\le 200\text{ms}$), live canvas coordinate feedback, and animated tensor transformation matrices.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Pure TypeScript Math Engine vs. External Heavy Libraries**
  - *Chosen Approach*: Build a modular `math-engine/` in TypeScript for Pleccative field arithmetic, Riemannian metric tensors, and Bloch/Polarity sphere vector projections.
  - *Why*: Ensures zero fragile external runtime dependencies, instantaneous 60fps performance, and complete determinism for educational proofs.
- **Decision 2: HTML5 Canvas vs. Heavy Three.js for Polarity Manifolds**
  - *Chosen Approach*: Custom responsive HTML5 2D/3D orthographic and perspective canvas visualizers with interactive orbit and slider controls.
  - *Why*: Guarantees smooth cross-browser rendering, reliable touch support on mobile/tablet, and precise mathematical overlay labeling.

---

## 4. Technical Architecture & Data Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                          App.tsx                            │
│    (State Manager & View Router: Lab / Defense / Tutor)     │
└───────────────┬──────────────────┬──────────────────┬───────┘
                │                  │                  │
        ┌───────▼────────┐ ┌───────▼────────┐ ┌───────▼────────┐
        │  Math Engine   │ │   Visualizers  │ │  Tutor Engine  │
        │ (Pleccative/   │ │ (Polarity      │ │ (Socratic      │
        │  Riemann/Tensor│ │  Manifold &    │ │  Tiered        │
        │  Calculations) │ │  Waveform Canvas│ │  Walkthrough)  │
        └────────────────┘ └────────────────┘ └────────────────┘
```

- **Module Structure**:
  - `src/domain/mathEngine.ts`: Core equations for Pleccative numbers ($z_{\text{plec}} = r \cdot \mathcal{P}(\theta, \phi)$), Artilia conservation tensors, Riemannian metric tensors, and entropy calculations.
  - `src/components/Navbar.tsx`: Strict 3-zone Top Bar Contract.
  - `src/components/PolarityLab.tsx`: Interactive slider workbench and comparative visualizer.
  - `src/components/MathematicalDefense.tsx`: Comparative proof matrix (Classical vs. Quantum vs. Pleccative).
  - `src/components/ApplicationsView.tsx`: Practical demonstrations (Error Correction, Neuromorphic Logic, Cryptography).
  - `src/components/TutorWorkbench.tsx`: Step-by-step tiered Socratic tutoring system.
  - `src/visualizers/PolarityCanvas.tsx`: High-performance interactive HTML5 canvas rendering spherical polarity manifolds and interference waveforms.

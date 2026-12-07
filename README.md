# Artiliadin & Pleccative Polarity Studio: Beyond Binary and Qubits

Live studio: <https://pleccative.ai-aarti.com/> · [GitHub Pages documentation](https://aartisr.github.io/artiliadin/) · [Source repository](https://github.com/aartisr/artiliadin) · [Wiki](https://github.com/aartisr/artiliadin/wiki)

An interactive mathematical research studio, 3D manifold visualizer, and progressive tutoring workbench formalizing **Pleccative Numbers ($\mathbb{P}$)** under **Artiliadin Theory**.

> **Academic Manuscript (APA Format):** See [`docs/Artiliadin_Theory_Nobel_Manuscript.md`](docs/Artiliadin_Theory_Nobel_Manuscript.md) for the complete peer-review-ready theoretical paper, formal lemmas, QED proofs, and experimental falsifiability protocols.
>
> **Mainstream Adoption Plan:** See [`docs/Mainstream_Adoption_Roadmap.md`](docs/Mainstream_Adoption_Roadmap.md) for the 4-phase mathematical hardening, Lean 4 verification, Monte Carlo benchmarking, hardware testbed, and journal submission strategy.
>
> **30-Page Presentation Deck:** Download [`docs/Artiliadin_30_Page_Presentation.pdf`](docs/Artiliadin_30_Page_Presentation.pdf) or read [`docs/Artiliadin_30_Page_Presentation.md`](docs/Artiliadin_30_Page_Presentation.md) (and explore the interactive **30-Page Deck** tab in the app) for the layman-friendly + mathematically rigorous 30-page visual presentation.

---

## What Are Pleccative Numbers ($\mathbb{P}$)?

A **Pleccative number** is a continuous, non-binary polarity value spanning the continuum between pure positive ($+1$) and pure negative ($-1$), parameterized by magnitude $r > 0$, polarity angle $\theta \in [0, \pi]$, and phase rotation $\phi \in [0, 2\pi)$:

$$z_{\text{plec}} = r \cdot \mathcal{P}(\theta, \phi) = r\Big(\cos\theta + i\sin\theta\,e^{i\phi}\Big)$$

- $\mathcal{P}(0, \phi) = +1$ (Pure Positive Pole)
- $\mathcal{P}(\pi, \phi) = -1$ (Pure Negative Pole)
- $\theta \in (0, \pi)$ encodes infinite deterministic intermediate polarity states without wavefunction collapse.

---

## What Exactly Does Artiliadin Do to Pleccative?

On their own, bare continuous polarity numbers ($\mathbb{P} \cong \mathbb{R}_{>0} \times S^2$) behave as unshielded analog coordinates—lacking covariant transport rules and exposed to phase/amplitude drift. **Artiliadin Theory** is a proposed differential-geometric and field-theoretic framework applying **five mathematical operations**:

1. **Riemannian Metric Endowing (Axiom II):** Equips $(\theta, \phi)$ on $S^2$ with the Levi-Civita metric tensor $g_{\mu\nu} = \text{diag}(1, \sin^2\theta)$ satisfying $\nabla_\lambda g_{\mu\nu} = 0$, guaranteeing tangent norm preservation along parallel transport.
2. **Conserved Polarity Tensorization:** Models closed-system polarity transport via a divergence-free rank-2 tensor $T^{\mu\nu}$ ($\nabla_\mu T^{\mu\nu} = 0$).
3. **Chern–Stokes Topological Sector (Theorem III):** Maps $\mathbb{P}$ onto the $U(1)$ Dirac/Hopf bundle carrying exact integer Chern invariant $N = 1$ (with ambient physical shielding requiring a physical energy gap or Marcus potential).
4. **Azimuthal Orthogonality Shield (Theorem V):** Because $g_{\theta\phi} = 0$, purely azimuthal perturbations $\delta H_\phi \in \text{span}\{\partial_\phi\}$ are orthogonal to $\nabla_\theta\mathcal{P}$ ($\langle \delta H_\phi, \nabla_\theta\mathcal{P}\rangle_g = 0$), giving zero first-order polar drift ($D_{\delta H_\phi}\Pi \equiv 0$); isotropic polar noise ($\delta H^\theta \neq 0$) remains bounded by hardware SNR.
5. **Ginzburg–Landau / Marcus Stabilization (Theorem VI):** Confines unit magnitude $|\mathcal{P}| = 1$ and smooths spatial phase gradients under $\mathcal{H}_{\text{Artiliadin}} = \int(|\nabla\mathcal{P}|^2 + \lambda(1 - |\mathcal{P}|^2)^2)\,dV$.

---

## Quantum Qubits vs. Artiliadin Pleccative

| Dimension | Quantum Qubit ($\alpha\|0\rangle + \beta\|1\rangle$) | Artiliadin Pleccative ($r \cdot \mathcal{P}(\theta, \phi)$) |
| :--- | :--- | :--- |
| **State Nature** | Quantum superposition in $\mathbb{CP}^1$ (supports entanglement) | Deterministic coordinate on Riemannian manifold $\mathbb{R}_{>0} \times S^2$ |
| **Measurement** | Projective Born-rule collapse to $\|0\rangle$ or $\|1\rangle$ | Non-destructive classical readout of $(\theta, \phi)$ within SNR |
| **Accessible Info** | $\le 1.00\text{ bit}$ on single-shot readout (Holevo bound) | $\approx 2.51\text{--}5.03\text{ bits/symbol}$ at $15\text{ dB}$ SNR (Shannon 2-DOF) |
| **Noise Behavior** | Exponential $T_1/T_2$ decoherence ($e^{-\gamma t}$); needs QEC | 1st-order azimuthal immunity (Theorem V); isotropic noise SNR-bound |
| **Environment** | Typically cryogenic ($\approx 15\text{ mK}$) or vacuum | Proposed for ambient photonic, spintronic, & analog CMOS hardware |

---

## Interactive Studio Modules

- **Polarity Lab (`src/components/PolarityLab.tsx` & `src/visualizers/PolarityCanvas.tsx`):** Dual 3D Quantum Bloch Sphere vs. Artiliadin Pleccative Manifold with live **Measure Both** and **Inject Noise** simulations.
- **Mathematical Defense (`src/components/MathematicalDefense.tsx`):** Formal KaTeX proof registry for Postulate I, Axiom II, Theorems III–V, and the 5-step Artiliadin transformation on Pleccative numbers.
- **Applications Workbench (`src/components/ApplicationsView.tsx`):** Interactive models for AI Attention Gradients, Post-Quantum Geodesic Cryptography, and Decoherence-Free NISQ Quantum Buses.
- **Guided Tutoring Workbench (`src/components/TutorWorkbench.tsx` & `src/visualizers/TutorVisuals3D.tsx`):** Progressive 3D visual sandbox (Wall Switch vs. Spinning Coin vs. Pleccative Dimmer), symbol-by-symbol equation decoders, worked numerical examples, and Socratic checks.
- **30-Page Interactive Presentation (`src/components/PresentationView.tsx` & `src/visualizers/PresentationCanvas.tsx`):** Six-act, 30-page layman-to-rigor presentation with live interactive visuals, KaTeX derivations, explicit scope boundaries, and 30-page PDF print export.

## Local Development

```bash
npm install
npm run dev
```

## Vercel Deployment

This is a client-only Vite SPA. In Vercel, use the repository root as the project
root; the checked-in `vercel.json` configures `npm run build` and publishes `dist`.
No runtime environment variables are currently required.

## IndexNow

Submit the live site URL to IndexNow without installing another dependency:

```bash
export INDEXNOW_KEY="your-indexnow-key"
npm run indexnow -- \
  --host pleccative.ai-aarti.com \
  --url https://pleccative.ai-aarti.com/
```

The key must also be publicly available at
`https://pleccative.ai-aarti.com/<your-indexnow-key>.txt`. For multiple URLs,
repeat `--url` or pass `--url-list changed-urls.txt` with one URL per line.

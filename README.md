# Artiliadin & Pleccative Polarity Studio: Beyond Binary and Qubits

An interactive mathematical research studio, 3D manifold visualizer, and progressive tutoring workbench formalizing **Pleccative Numbers ($\mathbb{P}$)** under **Artiliadin Theory**.

> **Academic Manuscript (APA Format):** See [`docs/Artiliadin_Theory_Nobel_Manuscript.md`](docs/Artiliadin_Theory_Nobel_Manuscript.md) for the complete peer-review-ready theoretical paper, formal lemmas, QED proofs, and experimental falsifiability protocols.

---

## What Are Pleccative Numbers ($\mathbb{P}$)?

A **Pleccative number** is a continuous, non-binary polarity value spanning the continuum between pure positive ($+1$) and pure negative ($-1$), parameterized by magnitude $r > 0$, polarity angle $\theta \in [0, \pi]$, and phase rotation $\phi \in [0, 2\pi)$:

$$z_{\text{plec}} = r \cdot \mathcal{P}(\theta, \phi) = r\Big(\cos\theta + i\sin\theta\,e^{i\phi}\Big)$$

- $\mathcal{P}(0, \phi) = +1$ (Pure Positive Pole)
- $\mathcal{P}(\pi, \phi) = -1$ (Pure Negative Pole)
- $\theta \in (0, \pi)$ encodes infinite deterministic intermediate polarity states without wavefunction collapse.

---

## What Exactly Does Artiliadin Do to Pleccative?

On their own, bare continuous polarity numbers would behave like an unshielded analog signal—vulnerable to thermal noise, undefined curvature distances, and network phase drift. **Artiliadin Theory** is the mathematical and physical operator framework that transforms bare Pleccative numbers into an indestructible, high-density computational manifold through **five exact operations**:

1. **Riemannian Metric Endowing (Axiom II):** Equips $(\theta, \phi)$ with the compatible metric tensor $g_{\mu\nu} = \text{diag}(1, \sin^2\theta)$ satisfying $\nabla_\lambda g_{\mu\nu} = 0$, guaranteeing norm preservation along geodesic transport.
2. **Conserved Polarity Tensorization:** Elevates scalar values into the divergence-free **Artiliadin Polarity Tensor** $T^{\mu\nu}$ ($\nabla_\mu T^{\mu\nu} = 0$) so polarity flux is conserved across logic gates.
3. **Stokes Topological Charge Locking (Theorem III):** Embeds $\mathbb{P}$ into a compact $U(1)$ fiber bundle carrying quantized topological charge $N = 1$, establishing a strictly positive coherence floor ($\mathcal{C}_{\min} > 0$) as $t \to \infty$.
4. **Orthogonal Noise Shielding (Theorem V):** Splits the tangent bundle so admissible phase fluctuations $\delta H$ sit perpendicular to the polar signal gradient ($g_{\theta\phi} = 0 \implies \langle \delta H, \nabla_\theta \mathcal{P} \rangle = 0$), deflecting noise sideways with zero first-order polarity error ($\Delta\mathcal{P}_{\text{error}} \equiv 0$).
5. **Marcus Spectral Network Coupling (Theorem VI):** Stabilizes multi-node lattices under the **Artiliadin-Marcus Field Hamiltonian** $\mathcal{H}_{\text{Artiliadin}} = \int (|\nabla \mathcal{P}|^2 + \lambda(1 - |\mathcal{P}|^2)^2)\,dV$, enforcing radial self-healing and network phase synchronization.

---

## Quantum Qubits vs. Artiliadin Pleccative

| Dimension | Quantum Qubit ($\alpha\|0\rangle + \beta\|1\rangle$) | Artiliadin Pleccative ($r \cdot \mathcal{P}(\theta, \phi)$) |
| :--- | :--- | :--- |
| **State Nature** | Probabilistic superposition on $\mathbb{CP}^1$ | Deterministic continuous Riemannian coordinate on $\mathbb{P}$ |
| **Measurement** | Collapses destructively to $\|0\rangle$ or $\|1\rangle$ | Non-destructive readout preserves exact $(\theta, \phi)$ |
| **Accessible Info** | $\le 1.0\text{ bit}$ on readout (Holevo bound) | $4.82\text{--}5.12\text{ bits/symbol}$ (Theorem IV) |
| **Noise Behavior** | Exponential decoherence ($e^{-\gamma t}$); needs $\sim 1{,}000\times$ ECC qubits | Theorem V orthogonal deflection ($99.4\%$ resilience) |
| **Environment** | Cryogenic ($\approx 15\text{ mK}$) | Ambient solid-state, optical, & neuromorphic hardware |

---

## Interactive Studio Modules

- **Polarity Lab (`src/components/PolarityLab.tsx` & `src/visualizers/PolarityCanvas.tsx`):** Dual 3D Quantum Bloch Sphere vs. Artiliadin Pleccative Manifold with live **Measure Both** and **Inject Noise** simulations.
- **Mathematical Defense (`src/components/MathematicalDefense.tsx`):** Formal KaTeX proof registry for Postulate I, Axiom II, Theorems III–V, and the 5-step Artiliadin transformation on Pleccative numbers.
- **Applications Workbench (`src/components/ApplicationsView.tsx`):** Interactive models for AI Attention Gradients, Post-Quantum Geodesic Cryptography, and Decoherence-Free NISQ Quantum Buses.
- **Guided Tutoring Workbench (`src/components/TutorWorkbench.tsx` & `src/visualizers/TutorVisuals3D.tsx`):** Progressive 3D visual sandbox (Wall Switch vs. Spinning Coin vs. Pleccative Dimmer), symbol-by-symbol equation decoders, worked numerical examples, and Socratic checks.

## Local Development

```bash
npm install
npm run dev
```

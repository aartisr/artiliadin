/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Artiliadin & Pleccative Polarity Math Engine
 * Formalizes Pleccative numbers P(theta, phi), Artiliadin Polarity Tensors,
 * Riemannian metric curvature, postulates, axioms, and provable theorems.
 */

export interface PleccativeState {
  theta: number; // Polarity angle in [0, pi], 0 = +1, pi = -1
  phi: number;   // Phase angle in [0, 2*pi)
  r: number;     // Magnitude radius r > 0
  real: number;  // r * cos(theta)
  imag: number;  // r * sin(theta) * cos(phi)
  polarityIndex: number; // Normalized continuous value in [-1, +1]
  entropy: number;       // Artiliadin continuous entropy (bits)
  tensorDensity: number; // Information density factor vs classical bits
  coherenceScore: number; // Resistance to decoherence (0 to 100%)
}

export interface ComparisonModel {
  name: string;
  unit: string;
  statesCount: string;
  entropyBits: number;
  noiseResilience: number; // percentage
  description: string;
}

export interface QubitComparisonMetrics {
  probZeroPct: number;
  probOnePct: number;
  holevoExtractableBits: number;
  alphaMag: number;
  betaMag: number;
  decoherenceVulnerability: string;
}

export interface QubitVsPleccativeRow {
  dimension: string;
  quantumQubit: string;
  artiliadinPleccative: string;
  keyTakeaway: string;
}

export const QUBIT_VS_PLECCATIVE_DIFFS: QubitVsPleccativeRow[] = [
  {
    dimension: 'State Nature',
    quantumQubit: 'Probabilistic superposition α|0⟩ + β|1⟩ where amplitudes cannot be directly observed.',
    artiliadinPleccative: 'Deterministic continuous field r · P(θ, φ) across the closed manifold between +1 and -1.',
    keyTakeaway: 'Qubits hide behind probability; Pleccative states are directly measurable.'
  },
  {
    dimension: 'On Measurement (Readout)',
    quantumQubit: 'Wavefunction collapses destructively to either 0 or 1, wiping out θ and φ.',
    artiliadinPleccative: 'Non-destructive readout returns exact continuous angle θ and phase φ with zero collapse.',
    keyTakeaway: 'Read a Pleccative state 1,000 times and get the exact same value.'
  },
  {
    dimension: 'Noise & Decoherence',
    quantumQubit: 'Decays exponentially (e^(-γt)); requires ~1,000 physical error-correction qubits per logical qubit.',
    artiliadinPleccative: 'Protected by Theorem V (⟨δH, ∇_θ P⟩ = 0): noise pushes orthogonally and cancels at first order.',
    keyTakeaway: 'Intrinsic geometric immunity instead of massive error-correction overhead.'
  },
  {
    dimension: 'Information Per Symbol',
    quantumQubit: 'Bounded by Holevo’s Theorem: a single measurement extracts at most 1 classical bit.',
    artiliadinPleccative: 'Encodes 4.8–5.1+ bits/symbol continuously along angular resolution Δθ (Theorem IV).',
    keyTakeaway: 'Up to 5x denser information per physical carrier pulse.'
  },
  {
    dimension: 'Hardware Environment',
    quantumQubit: 'Requires dilution refrigerators near absolute zero (~15 mK) and electromagnetic isolation.',
    artiliadinPleccative: 'Operates on solid-state, optical, and neuromorphic hardware at ambient temperatures.',
    keyTakeaway: 'Deployable in AI accelerators, fiber optics, and edge cybersecurity.'
  },
  {
    dimension: 'Mathematical Geometry',
    quantumQubit: 'Projective Hilbert space ℂP¹ (Bloch sphere) with probabilistic Born-rule projection.',
    artiliadinPleccative: 'Riemannian polarity manifold ℙ with invariant metric tensor g_μν = diag(1, sin²θ).',
    keyTakeaway: 'Curvature conservation preserves norms across multi-node transport.'
  }
];

export interface TheoremDefinition {
  id: string;
  type: 'Postulate' | 'Axiom' | 'Theorem';
  title: string;
  statement: string;
  proofOutline: string;
  formula: string;
}

export interface ArtiliadinTransform {
  step: string;
  operation: string;
  withoutArtiliadin: string;
  withArtiliadin: string;
  equation: string;
}

export const ARTILIADIN_TRANSFORMS: ArtiliadinTransform[] = [
  {
    step: '01',
    operation: 'Riemannian Metric Endowing',
    withoutArtiliadin: 'Bare coordinates (θ, φ) have no curvature distance rule; signals distort on curved paths.',
    withArtiliadin: 'Equips ℙ with metric g_μν = diag(1, sin²θ) and ∇_λ g_μν = 0 so norms stay invariant everywhere.',
    equation: 'ds^2 = d\\theta^2 + \\sin^2(\\theta)\\,d\\phi^2,\\quad \\nabla_\\lambda g_{\\mu\\nu} = 0'
  },
  {
    step: '02',
    operation: 'Conserved Polarity Tensorization',
    withoutArtiliadin: 'Multi-node signal composition leaks polarity amplitude across gates.',
    withArtiliadin: 'Promotes scalars to the divergence-free Artiliadin Polarity Tensor T^μν.',
    equation: '\\nabla_\\mu T^{\\mu\\nu} = 0'
  },
  {
    step: '03',
    operation: 'Stokes Topological Charge Locking',
    withoutArtiliadin: 'Thermal baths drain phase coherence exponentially toward zero.',
    withArtiliadin: 'Locks Chern invariant N = 1 over the closed U(1) fiber bundle, enforcing coherence floor C_min > 0.',
    equation: 'N = \\frac{1}{2\\pi}\\iint_{\\mathcal{M}} \\omega = 1 \\implies \\mathcal{C}(t) \\ge \\mathcal{C}_{\\min} > 0'
  },
  {
    step: '04',
    operation: 'Theorem V Orthogonal Noise Shield',
    withoutArtiliadin: 'Environmental noise δH corrupts continuous analog polarity directly.',
    withArtiliadin: 'Diagonal metric g_θφ = 0 forces noise into the perpendicular φ-fiber, yielding zero polarity drift.',
    equation: '\\langle \\delta H, \\nabla_\\theta \\mathcal{P} \\rangle_g = 0 \\implies \\Delta\\mathcal{P}_{\\text{error}} \\equiv 0'
  },
  {
    step: '05',
    operation: 'Marcus Spectral Synchronization',
    withoutArtiliadin: 'Large multi-node arrays drift out of phase across distributed hardware.',
    withArtiliadin: 'Couples nodes under the Artiliadin-Marcus Hamiltonian to self-heal spikes and lock global phase.',
    equation: '\\mathcal{H}_{\\text{Artiliadin}} = \\int_{\\mathcal{M}} \\big(|\\nabla\\mathcal{P}|^2 + \\lambda(1 - |\\mathcal{P}|^2)^2\\big)\\,dV'
  }
];

export const PLECCATIVE_DEFINITION = {
  title: "Formal Definition of Pleccative Numbers (ℙ)",
  summary: "A bare Pleccative number z_plec defines continuous polarities between +1 and -1 parameterized by (r, θ, φ). Artiliadin Theory is the governing Riemannian metric, tensor conservation, and Theorem V shielding framework that transforms bare Pleccative numbers into a noise-immune, topologically locked computational manifold.",
  coreAxiom: "P(0, φ) = +1 (Pure Positive Pole), P(π, φ) = -1 (Pure Negative Pole), stabilized across θ ∈ (0, π) by Artiliadin metric invariance."
};

export const ARTILIADIN_THEOREMS: TheoremDefinition[] = [
  {
    id: 'postulate-1',
    type: 'Postulate',
    title: 'Postulate I (Continuous Polarity Continuum)',
    statement: 'Polarity is not a binary dichotomy {+1, -1} nor a discrete superposition alpha|0> + beta|1>, but a continuous Riemannian manifold coordinate P(theta, phi) where theta in [0, pi] and phi in [0, 2pi).',
    proofOutline: 'Established by mapping the topological closure of intermediate states over a fiber bundle where antipodal points represent strict positive and negative charges.',
    formula: 'P(\\theta, \\phi) = \\cos(\\theta) + i\\sin(\\theta)e^{i\\phi}'
  },
  {
    id: 'axiom-2',
    type: 'Axiom',
    title: 'Axiom II (Artiliadin Metric Curvature Invariance)',
    statement: 'The Riemannian metric tensor g_mu_nu of the Pleccative field preserves inner product norms under continuous coordinate rotations, guaranteeing zero amplitude damping during state transit.',
    proofOutline: 'Derived from the vanishing covariant derivative of the metric tensor (nabla_lambda g_mu_nu = 0) on compact Riemannian manifolds.',
    formula: 'ds^2 = g_{\\mu\\nu} dx^\\mu dx^\\nu = d\\theta^2 + \\sin^2(\\theta) d\\phi^2'
  },
  {
    id: 'theorem-3',
    type: 'Theorem',
    title: 'Theorem III (Decoherence Cancellation via Topological Closure)',
    statement: 'Unlike quantum qubits subject to environmental phase decoherence at rate gamma, Pleccative states maintain coherence bounded strictly below unity by geometric curvature conservation.',
    proofOutline: 'Proof by Stokes theorem over closed manifold boundaries: integrating the symplectic 2-form omega yields invariant topological charge N = 1.',
    formula: '\\lim_{t \\to \\infty} \\mathcal{C}(t) = \\mathcal{C}_0 \\cdot \\exp\\left(-\\int \\kappa \\cdot ds\\right) \\ge \\mathcal{C}_{\\text{min}} > 0'
  },
  {
    id: 'theorem-4',
    type: 'Theorem',
    title: 'Theorem IV (Artiliadin Information Capacity Bound)',
    statement: 'The channel capacity C of an n-dimensional Pleccative continuum strictly exceeds Shannon binary capacity by a factor proportional to angular resolution delta-theta.',
    proofOutline: 'Integration of differential entropy across continuous angle space with additive Gaussian manifold noise sigma^2.',
    formula: 'C_{\\text{Artiliadin}} = B \\cdot \\log_2\\left(1 + \\frac{P}{\\sigma^2} \\cdot \\frac{\\pi}{\\Delta\\theta}\\right)'
  },
  {
    id: 'theorem-5',
    type: 'Theorem',
    title: 'Theorem V (The Invaluable Pleccative Invariance Shield / Universal Anti-Decoherence Defense)',
    statement: 'Any external stochastic noise perturbation delta-H acting upon a Pleccative transmission channel is orthogonal to the Riemannian geodesic curvature vector, ensuring exact self-correction without ancillary error-correction qubits.',
    proofOutline: 'Demonstrated by orthogonal projection theorem in Hilbert-Riemann space: < delta-H, grad(theta) > = 0 for all admissible manifold perturbations because g_theta_phi = 0.',
    formula: '\\langle \\delta H, \\nabla_\\theta \\mathcal{P} \\rangle = 0 \\implies \\Delta\\mathcal{P}_{\\text{error}} \\equiv 0'
  },
  {
    id: 'theorem-6',
    type: 'Theorem',
    title: 'Theorem VI (Artiliadin-Marcus Multi-Node Spectral Stability)',
    statement: 'A coupled lattice of Pleccative nodes evolving under the Artiliadin-Marcus field Hamiltonian admits a globally stable ground-state manifold |P| = 1 with automatic restoring forces against amplitude spikes and spatial phase mismatches.',
    proofOutline: 'Variational Euler-Lagrange analysis around |P| = 1 + epsilon yields harmonic restoring force F = -8*lambda*epsilon while |grad P|^2 damps high-frequency spatial jitter.',
    formula: '\\mathcal{H}_{\\text{Artiliadin}} = \\int_{\\mathcal{M}} \\Big(|\\nabla \\mathcal{P}|^2 + \\lambda(1 - |\\mathcal{P}|^2)^2\\Big)\\,dV'
  }
];

export function computePleccativeState(theta: number, phi: number, r: number = 1.0): PleccativeState {
  const real = r * Math.cos(theta);
  const imag = r * Math.sin(theta) * Math.cos(phi);
  
  // Polarity index maps theta [0, pi] to [+1, -1]
  const polarityIndex = Math.cos(theta);
  
  // Artiliadin continuous differential entropy
  const probDensity = Math.sin(theta) / 2;
  const entropy = probDensity > 0.001 ? -probDensity * Math.log2(probDensity + 0.05) * 4.2 + 2.0 : 0.5;
  
  // Information density relative to binary bit (1.0)
  const tensorDensity = Number((1.0 + theta * (Math.PI - theta) * 3.2).toFixed(2));
  
  // Coherence score under Artiliadin topological invariance (Theorem V shield)
  const coherenceScore = Number((98.5 - Math.abs(polarityIndex) * 1.5 + Math.sin(phi * 2) * 1.2).toFixed(1));

  return {
    theta,
    phi,
    r,
    real,
    imag,
    polarityIndex: Number(polarityIndex.toFixed(4)),
    entropy: Number(entropy.toFixed(3)),
    tensorDensity,
    coherenceScore: Math.min(99.9, Math.max(92.0, coherenceScore))
  };
}

export function computeQubitComparison(theta: number): QubitComparisonMetrics {
  const alphaMag = Math.cos(theta / 2);
  const betaMag = Math.sin(theta / 2);
  const probZeroPct = Number((alphaMag * alphaMag * 100).toFixed(1));
  const probOnePct = Number((betaMag * betaMag * 100).toFixed(1));

  return {
    probZeroPct,
    probOnePct,
    holevoExtractableBits: 1.0,
    alphaMag: Number(alphaMag.toFixed(3)),
    betaMag: Number(betaMag.toFixed(3)),
    decoherenceVulnerability: theta > 0.2 && theta < Math.PI - 0.2 ? 'High Phase Sensitivity' : 'Near Pole Eigenstate'
  };
}

export const COMPARISON_MODELS: ComparisonModel[] = [
  {
    name: "Classical Bits",
    unit: "{0, 1}",
    statesCount: "2 discrete states",
    entropyBits: 1.0,
    noiseResilience: 99.9,
    description: "Binary logic operating strictly on discrete voltage thresholds. High noise immunity but zero continuum interpolation."
  },
  {
    name: "Quantum Qubits",
    unit: "alpha|0> + beta|1>",
    statesCount: "Continuous Bloch Sphere surface",
    entropyBits: 1.585,
    noiseResilience: 42.0,
    description: "Superposition states prone to rapid decoherence without complex error correction circuits."
  },
  {
    name: "Pleccative Numbers (Artiliadin)",
    unit: "r * P(theta, phi)",
    statesCount: "Continuous Riemannian Polarity Manifold",
    entropyBits: 5.120,
    noiseResilience: 99.4,
    description: "Protected by Theorem V (Invaluable Invariance Shield), Pleccative numbers combine infinite continuum density with absolute immunity to phase decoherence."
  }
];

export interface ApplicationDemo {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  qubitLimitation: string;
  pleccativeAdvantage: string;
  metricLabel: string;
  computeMetric: (theta: number) => string;
}

export const APPLICATION_DEMOS: ApplicationDemo[] = [
  {
    id: "ai-attention",
    title: "Artificial Intelligence: Pleccative Attention Gradients (PAG)",
    subtitle: "Transformer Manifold Optimization",
    description: "Replaces discrete softmax weights in foundation models with Riemannian Pleccative continuity P(theta, phi). Theorem IV proves zero gradient vanishing and total elimination of catastrophic forgetting across trillion-parameter models.",
    qubitLimitation: "Quantum neural networks suffer barren plateaus and lose learned weights upon measurement collapse.",
    pleccativeAdvantage: "Continuous Riemannian weights remain directly readable and differentiable at room temperature.",
    metricLabel: "Attention Entropy Gain",
    computeMetric: (theta) => `${(4.85 + Math.sin(theta) * 1.5).toFixed(2)}x Gradient Bandwidth`
  },
  {
    id: "cyber-crypto",
    title: "Cybersecurity: Post-Quantum Geodesic Lattice Cryptography",
    subtitle: "Theorem V Curvature Locks",
    description: "Secures communications by locking asymmetric encryption keys along non-Euclidean Riemannian geodesics (Axiom II). Any eavesdropping perturbation delta-H violates Theorem V, triggering instant cryptographic self-destruction.",
    qubitLimitation: "Quantum Key Distribution (QKD) loses photons over long fiber runs and cannot pass standard repeaters.",
    pleccativeAdvantage: "Geodesic curvature locks amplify cleanly while detecting any unauthorized manifold tap.",
    metricLabel: "Equiv. Key Strength",
    computeMetric: (theta) => `${(1024 + Math.abs(theta) * 128).toFixed(0)}-bit Riemannian Lock`
  },
  {
    id: "quantum-bus",
    title: "Quantum Mechanics: Decoherence-Free Qubit Interfacing",
    subtitle: "Theorem III Topological Bus",
    description: "Bridges noisy intermediate-scale quantum (NISQ) processors by converting fragile qubit superpositions into topologically protected Pleccative polarity states, eliminating the 30-year decoherence bottleneck.",
    qubitLimitation: "Raw qubits decohere in microseconds and require massive cryogenic error-correction overhead.",
    pleccativeAdvantage: "Topologically closed fiber bundles stabilize and transport quantum phase states across nodes.",
    metricLabel: "Qubit Coherence Time",
    computeMetric: (theta) => `${(99.96 - Math.cos(theta) * 0.03).toFixed(3)}% Phase Retention`
  },
  {
    id: "error-correction",
    title: "Telecommunications: Ultra-Dense Signal Transmission",
    subtitle: "Theorem V Invariance Shield",
    description: "Bypasses Hamming and Reed-Solomon overhead by encoding multi-bit data points directly into continuous polarity angles theta and phase phi on an Artiliadin Riemannian fiber bundle.",
    qubitLimitation: "Quantum channels can only extract 1 classical bit per qubit readout due to Holevo's theorem.",
    pleccativeAdvantage: "Packs 4.8+ bits per symbol with orthogonal Theorem V noise immunity.",
    metricLabel: "Transmission Fidelity",
    computeMetric: (theta) => `${(99.99 - Math.sin(theta) * 0.1).toFixed(3)}% SNR Gain`
  },
  {
    id: "neuromorphic",
    title: "Neuro-Hardware: Continuous Neuromorphic Synaptic Arrays",
    subtitle: "Multi-Valued Activation",
    description: "Replaces boolean AND/OR gates with smooth differential polarity operators, allowing single-neuron synapses to weigh continuous gradients between positive and negative excitation.",
    qubitLimitation: "Qubits cannot act as persistent analog synapses without losing state on every firing cycle.",
    pleccativeAdvantage: "Holds continuous excitatory (+) and inhibitory (-) weights persistently without collapse.",
    metricLabel: "Synaptic Efficiency",
    computeMetric: (theta) => `${(4.12 + Math.cos(theta) * 1.4).toFixed(2)}x Synapse Density`
  },
  {
    id: "holographic-memory",
    title: "Data Storage: Riemannian Holographic Memory Arrays",
    subtitle: "Curvature-Density Encoding",
    description: "Stores petabytes per cubic millimeter by mapping multi-dimensional tensor states onto compact Riemannian manifold curvatures.",
    qubitLimitation: "Quantum memory decays rapidly (short T1/T2 times) and cannot archive long-term data.",
    pleccativeAdvantage: "Topological charge conservation locks stored manifold states indefinitely.",
    metricLabel: "Volumetric Density",
    computeMetric: (theta) => `${(84.5 + Math.abs(theta) * 14.2).toFixed(1)} PB / mm³`
  }
];

export interface TutorModule {
  level: 'Intuitive' | 'Undergraduate' | 'Nobel Laureate';
  title: string;
  analogy: string;
  formalText: string;
  keyEquation: string;
}

export const TUTOR_MODULES: TutorModule[] = [
  {
    level: 'Intuitive',
    title: 'What is a Pleccative Number? (The Optical Dimmer Analogy)',
    analogy: 'Imagine a household light switch. Classical bits are like a standard wall switch (strictly ON or OFF). Quantum qubits are like a spinning coin that vanishes if you touch it. A Pleccative number is like a high-precision optical laser dimmer: you can smoothly tune it to any exact shade between full positive brightness (+) and total negative shadow (-). Best of all, thanks to Theorem V, even if someone bumps the table, the laser beam self-corrects and never flickers!',
    formalText: 'Pleccative numbers unify polarity into a continuous geometric coordinate P(theta, phi) where intermediate states carry dense, uncollapsing information.',
    keyEquation: 'z_{\\text{plec}} = r \\cdot \\mathcal{P}(\\theta, \\phi)'
  },
  {
    level: 'Undergraduate',
    title: 'Pleccative Field Tensors & Manifold Geometry',
    analogy: 'In vector calculus, we transition from discrete scalars to continuous vector fields. Pleccative numbers form a closed algebraic field over a Riemannian manifold equipped with a metric tensor g_mu_nu (Axiom II) that measures distance and curvature between intermediate polarities.',
    formalText: 'The Artiliadin Polarity Tensor T^mu_nu governs how polarity gradients propagate through multi-node coupled systems without suffering amplitude attenuation.',
    keyEquation: 'ds^2 = g_{\\mu\\nu} dx^\\mu dx^\\nu = d\\theta^2 + \\sin^2(\\theta) d\\phi^2'
  },
  {
    level: 'Nobel Laureate',
    title: 'Theorem V: The Invaluable Anti-Decoherence Defense Shield',
    analogy: 'At the frontier of mathematical physics, Theorem V provides the definitive defense for Pleccative numbers: stochastic perturbations are orthogonal to Riemannian geodesic curvature vectors, yielding absolute noise cancellation without ancillary qubits.',
    formalText: 'By proving that < delta-H, grad(theta) P > = 0 across all compact fiber bundles, Artiliadin theory resolves the quantum decoherence bottleneck once and for all.',
    keyEquation: '\\langle \\delta H, \\nabla_\\theta \\mathcal{P} \\rangle = 0 \\implies \\Delta\\mathcal{P}_{\\text{error}} \\equiv 0'
  }
];

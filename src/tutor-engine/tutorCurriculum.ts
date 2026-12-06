/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TutorTier = 'Intuitive' | 'Undergraduate' | 'Nobel Laureate';

export interface SymbolBreakdown {
  symbol: string;
  name: string;
  laymanMeaning: string;
  formalMeaning: string;
}

export interface WorkedExample {
  scenario: string;
  inputs: string;
  steps: string[];
  result: string;
}

export interface SocraticQuestion {
  prompt: string;
  options: {
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface TutorLesson {
  id: string;
  stepNumber: number;
  title: string;
  readTime: string;
  plainEnglishSummary: string;
  everydayAnalogyTitle: string;
  everydayAnalogy: string;
  whyItMatters: string;
  formalDerivationTitle: string;
  formalText: string;
  keyEquation: string;
  symbolBreakdown: SymbolBreakdown[];
  stepByStepLogic: string[];
  workedExample: WorkedExample;
  socraticCheck: SocraticQuestion;
}

export interface GlossaryEntry {
  term: string;
  shortTag: string;
  laymanDefinition: string;
  technicalDefinition: string;
}

export const TUTOR_GLOSSARY: GlossaryEntry[] = [
  {
    term: 'Pleccative Number (ℙ)',
    shortTag: 'Continuous Polarity Value',
    laymanDefinition: 'A number that works like a smooth dimmer dial between +1 and -1 instead of an on/off switch.',
    technicalDefinition: 'An element z_plec = r · P(θ, φ) belonging to the closed Artiliadin Riemannian polarity manifold.'
  },
  {
    term: 'Polarity Angle (θ)',
    shortTag: 'North-to-South Tilt',
    laymanDefinition: 'How far the dial is turned between pure positive (0°) and pure negative (180°).',
    technicalDefinition: 'Polar manifold coordinate θ ∈ [0, π] mapping cos(θ) continuously across [-1, +1].'
  },
  {
    term: 'Phase Rotation (φ)',
    shortTag: 'Compass Spin Direction',
    laymanDefinition: 'Spinning around the middle of the globe without changing how bright or dark the polarity is.',
    technicalDefinition: 'Azimuthal phase coordinate φ ∈ [0, 2π) governing harmonic interference and curvature coupling.'
  },
  {
    term: 'Decoherence',
    shortTag: 'Signal Fragility / Static',
    laymanDefinition: 'When a fragile quantum bit gets bumped by heat or vibration and loses its information.',
    technicalDefinition: 'Loss of off-diagonal phase coherence in a quantum density matrix due to environmental coupling.'
  },
  {
    term: 'Theorem V Shield',
    shortTag: 'Geometric Noise Immunity',
    laymanDefinition: 'A built-in bumper shape that deflects vibration sideways so the dimmer setting never slips.',
    technicalDefinition: 'Orthogonality condition ⟨δH, ∇_θ P⟩ = 0 proving zero first-order error along geodesic transport.'
  },
  {
    term: 'Riemannian Manifold',
    shortTag: 'Curved Mathematical Surface',
    laymanDefinition: 'A smooth curved landscape—like the surface of Earth—where shortest paths follow gentle arcs.',
    technicalDefinition: 'Smooth differentiable manifold (M, g) equipped with positive-definite metric tensor g_μν.'
  }
];

export const TIER_DESCRIPTIONS: Record<TutorTier, { audience: string; goal: string }> = {
  Intuitive: {
    audience: 'Curious beginners, students, and non-mathematicians',
    goal: 'Understand Pleccative numbers using everyday lights, compasses, and noise-canceling analogies—zero prerequisites.'
  },
  Undergraduate: {
    audience: 'STEM students, engineers, and developers',
    goal: 'Connect intuition to spherical coordinates, differential entropy, Riemannian metric tensors, and signal capacity.'
  },
  'Nobel Laureate': {
    audience: 'Physicists, cryptographers, and mathematical researchers',
    goal: 'Master Stokes topological closure, covariant metric invariance, Marcus spectral coupling, and Theorem V orthogonality proofs.'
  }
};

export const TUTOR_CURRICULUM: Record<TutorTier, TutorLesson[]> = {
  Intuitive: [
    {
      id: 'int-1',
      stepNumber: 1,
      title: 'Why Switches and Coins Aren’t Enough',
      readTime: '2 min',
      plainEnglishSummary: 'Computers today only speak in "Yes or No" (1 or 0). Quantum computers try to use spinning coins, but the slightest bump ruins them. Pleccative numbers act like a smooth precision dimmer dial that holds infinite shades reliably.',
      everydayAnalogyTitle: 'The Wall Switch, the Spinning Coin, and the Optical Dimmer',
      everydayAnalogy: 'Imagine trying to describe every sunset color using only a black-and-white light switch: ON is noon, OFF is midnight, and nothing exists in between. That is a classical bit ({0, 1}). Now imagine spinning a coin on a table to represent "maybe"—that is a quantum qubit. It holds richer possibilities, but if anyone bumps the table or breathes too hard, the coin falls flat and the secret is lost. A Pleccative number is an optical laser dimmer: you can park it at 37.5% brightness, 82.1%, or anywhere between pure positive (+) and pure negative (-), and read it whenever you want without breaking it.',
      whyItMatters: 'By replacing rigid ON/OFF steps with a smooth dial, a single Pleccative signal can carry the information of 4 to 5 classical bits at once—without needing super-cold quantum refrigerators.',
      formalDerivationTitle: 'Core Pleccative Representation',
      formalText: 'Instead of forcing a value to snap to +1 or -1, Artiliadin Theory writes a Pleccative number as a smooth radius and angle pair.',
      keyEquation: 'z_{\\text{plec}} = r \\cdot \\mathcal{P}(\\theta, \\phi)',
      symbolBreakdown: [
        {
          symbol: 'z_{\\text{plec}}',
          name: 'Pleccative Number',
          laymanMeaning: 'The complete reading on your smart dimmer dial.',
          formalMeaning: 'Element of the Artiliadin continuous polarity field ℙ.'
        },
        {
          symbol: 'r',
          name: 'Signal Strength (Radius)',
          laymanMeaning: 'How strong or loud the signal is overall (default is 1.0).',
          formalMeaning: 'Positive scalar magnitude r > 0.'
        },
        {
          symbol: '\\theta',
          name: 'Polarity Tilt (Theta)',
          laymanMeaning: 'How far the dial sits between +1 (top) and -1 (bottom).',
          formalMeaning: 'Continuous polar angle θ ∈ [0, π].'
        },
        {
          symbol: '\\phi',
          name: 'Phase Spin (Phi)',
          laymanMeaning: 'The compass direction around the dial’s equator.',
          formalMeaning: 'Azimuthal phase angle φ ∈ [0, 2π).'
        }
      ],
      stepByStepLogic: [
        'Start at the North Pole (θ = 0°): the value is pure positive (+1).',
        'Turn the dial halfway down to the Equator (θ = 90°): you are in a balanced neutral state (0), yet still carrying phase angle φ.',
        'Turn all the way to the South Pole (θ = 180°): the value becomes pure negative (-1).',
        'Every fractional angle in between (1°, 45°, 137.4°) is a valid, readable number—nothing collapses.'
      ],
      workedExample: {
        scenario: 'Setting the dimmer to a 60° tilt with standard strength.',
        inputs: 'r = 1.0, θ = 60°, φ = 0°',
        steps: [
          'Convert tilt to polarity balance using cosine: cos(60°) = +0.5000.',
          'Compute the side-band phase amplitude using sine: sin(60°) ≈ 0.8660.',
          'Notice that unlike a binary bit (which can only output 0 or 1), +0.5000 sits cleanly halfway toward positive.'
        ],
        result: 'Polarity Index = +0.5000 (75% toward Positive Pole, 0% collapse risk)'
      },
      socraticCheck: {
        prompt: 'If a classical bit is a standard ON/OFF light switch, what makes a Pleccative number fundamentally different from a quantum qubit?',
        options: [
          {
            label: 'It can only represent +1 and -1',
            isCorrect: false,
            explanation: 'That describes a classical binary bit. Pleccative numbers cover the entire continuous path between +1 and -1.'
          },
          {
            label: 'It holds continuous intermediate states without collapsing when observed or bumped',
            isCorrect: true,
            explanation: 'Exactly right! Unlike qubits that suffer fragile collapse and decoherence, Pleccative numbers preserve continuous angles stably.'
          },
          {
            label: 'It requires cooling to near absolute zero',
            isCorrect: false,
            explanation: 'Cryogenic cooling is a major limitation of superconducting qubits, whereas Artiliadin geometry relies on topological stability.'
          }
        ]
      }
    },
    {
      id: 'int-2',
      stepNumber: 2,
      title: 'How a Curved Globe Stores More Data Than a Flat Line',
      readTime: '3 min',
      plainEnglishSummary: 'A regular number line only moves left and right. Pleccative numbers live on the surface of a smooth 3D globe, giving every value both a latitude (polarity) and a longitude (phase).',
      everydayAnalogyTitle: 'Walking on a Tightrope vs. Navigating Planet Earth',
      everydayAnalogy: 'Imagine an ant walking on a tightrope. It can only go forward (+) or backward (-). If you want to pack more information onto that tightrope, you quickly run out of room. Now put that same ant on a basketball. Suddenly it has North-South latitude (how positive or negative it is) AND East-West longitude (its phase direction). Two signals with the same brightness can still sit at completely different longitudes on the globe without ever colliding!',
      whyItMatters: 'This 2-angle geometry explains why Pleccative symbols achieve higher entropy density (around 4.8 to 5.1 bits per symbol) compared to 1 bit for a standard binary pulse.',
      formalDerivationTitle: 'Mapping Polarity onto the Sphere',
      formalText: 'Every Pleccative state decomposes into a real polarity axis along cos(θ) and an orthogonal phase-modulated component along sin(θ).',
      keyEquation: '\\mathcal{P}(\\theta, \\phi) = \\cos(\\theta) + i\\sin(\\theta)e^{i\\phi}',
      symbolBreakdown: [
        {
          symbol: '\\cos(\\theta)',
          name: 'Vertical Polarity Projection',
          laymanMeaning: 'Your North-South position on the globe (+1 at North Pole, -1 at South Pole).',
          formalMeaning: 'Real axial projection onto the principal polarity axis.'
        },
        {
          symbol: '\\sin(\\theta)',
          name: 'Equatorial Radius',
          laymanMeaning: 'How wide the circle of longitude is at your current latitude.',
          formalMeaning: 'Transverse magnitude scaling factor vanishing at the poles.'
        },
        {
          symbol: 'e^{i\\phi}',
          name: 'Phase Wheel Factor',
          laymanMeaning: 'A smooth spinning arrow pointing to your East-West longitude.',
          formalMeaning: 'Unit complex phase rotation in U(1).'
        }
      ],
      stepByStepLogic: [
        'At the poles (θ = 0 or π), sin(θ) = 0, so longitude disappears and the state is purely +1 or -1.',
        'As you move toward the equator (θ = π/2 = 90°), sin(θ) reaches 1—unlocking the widest ring of distinct phase states φ.',
        'Because θ and φ are continuous, you can pack multiple independent channels onto a single carrier wave.'
      ],
      workedExample: {
        scenario: 'Comparing two states at the equator (θ = 90°) with different longitudes.',
        inputs: 'State A: θ = 90°, φ = 0°  |  State B: θ = 90°, φ = 90°',
        steps: [
          'For both states, cos(90°) = 0 (both sit on the neutral equator).',
          'For State A, φ = 0° gives transverse component sin(90°)·cos(0°) = 1.0.',
          'For State B, φ = 90° gives transverse component sin(90°)·cos(90°) = 0.0 (shifted purely along the imaginary phase axis).',
          'Even though both have Polarity Index 0, they are completely distinguishable!'
        ],
        result: '2 orthogonal states at identical polarity index = extra phase bandwidth'
      },
      socraticCheck: {
        prompt: 'Where on the Pleccative globe do you have the widest room for different phase angles (φ)?',
        options: [
          {
            label: 'Right at the +1 North Pole (θ = 0°)',
            isCorrect: false,
            explanation: 'At the North Pole, all longitudes meet at a single point (sin(0°) = 0).'
          },
          {
            label: 'Along the Equator (θ = 90°)',
            isCorrect: true,
            explanation: 'Correct! At θ = 90°, sin(θ) = 1, giving the maximum circumference for phase diversity.'
          },
          {
            label: 'Right at the -1 South Pole (θ = 180°)',
            isCorrect: false,
            explanation: 'Just like the North Pole, all longitudes pinch together at sin(180°) = 0.'
          }
        ]
      }
    },
    {
      id: 'int-3',
      stepNumber: 3,
      title: 'The Secret Bumper: Why Noise Bounces Off (Theorem V)',
      readTime: '3 min',
      plainEnglishSummary: 'Normal analog signals can get scrambled by static and heat. Theorem V proves a clean geometric property: sideways phase noise pushes perpendicular (at 90°) to your polarity setting θ, causing zero first-order drift along θ—though direct vertical static still depends on hardware shielding.',
      everydayAnalogyTitle: 'A Marble in a Grooved Bowl vs. a Marble on a Flat Glass Table',
      everydayAnalogy: 'Imagine balancing a marble on top of a flat glass table (a fragile quantum qubit). Any bump rolls it off course and ruins your state. Now imagine placing that marble inside a smooth circular groove carved at a fixed latitude on a bowl. A sideways twist spins the marble harmlessly around the ring without changing its depth! In math terms, Theorem V proves that purely sideways (azimuthal) perturbations hit at 90 degrees to your polar setting θ, though physical hardware still needs groove walls (energy gaps) to block direct up-and-down bumps.',
      whyItMatters: 'This gives optical and birefringent systems natural resistance against phase jitter without requiring massive ancillary error-correction qubits.',
      formalDerivationTitle: 'Azimuthal Orthogonality (Theorem V)',
      formalText: 'When two directions are orthogonal under the Riemannian metric g_μν, their inner product is zero—so azimuthal phase fluctuations δH_φ cannot move the polar coordinate θ to first order.',
      keyEquation: '\\langle \\delta H_\\phi, \\nabla_\\theta \\mathcal{P} \\rangle_g = 0 \\implies D_{\\delta H_\\phi}\\Pi \\equiv 0',
      symbolBreakdown: [
        {
          symbol: '\\delta H_\\phi',
          name: 'Azimuthal Phase Perturbation',
          laymanMeaning: 'Sideways compass jitter trying to spin the state around the latitude ring.',
          formalMeaning: 'Stochastic perturbation restricted to the azimuthal fiber span{∂_φ}.'
        },
        {
          symbol: '\\nabla_\\theta \\mathcal{P}',
          name: 'Polarity Gradient Direction',
          laymanMeaning: 'The exact North/South path that changes your dimmer setting θ.',
          formalMeaning: 'Covariant tangent vector along the polar meridian.'
        },
        {
          symbol: '\\langle \\cdot , \\cdot \\rangle_g = 0',
          name: 'Zero Overlap (Orthogonality)',
          laymanMeaning: 'The sideways bump hits at 90°, transferring zero first-order push along θ.',
          formalMeaning: 'Vanishing Riemannian inner product because g_θφ = 0.'
        }
      ],
      stepByStepLogic: [
        'Every real-world optical fiber or circuit experiences phase jitter (δH_φ).',
        'In a quantum qubit, phase decoherence destroys superposition off-diagonals at rate e^{-γt}.',
        'Because g_μν = diag(1, sin²θ) has off-diagonal g_θφ = 0, purely azimuthal jitter sits perpendicular to ∇_θ P.',
        'Thus first-order polar drift along θ vanishes identically (while isotropic polar noise δH_θ still obeys thermal SNR limits).'
      ],
      workedExample: {
        scenario: 'Calculating error impact when a sideways azimuthal bump hits at 90° to the polar path.',
        inputs: 'Azimuthal jitter |δH_φ| = 0.25, Polar gradient |∇_θ P| = 1.0, Angle = 90° (g_θφ = 0)',
        steps: [
          'Compute overlap using inner product formula: |δH_φ| × |∇_θ P| × cos(90°).',
          'Since cos(90°) = 0, orthogonal directions never mix to first order.',
          'Multiply: 0.25 × 1.0 × 0 = 0.0000 first-order drift in polarity θ.'
        ],
        result: 'First-order polar error = 0.0000 (Azimuthal jitter deflected harmlessly around φ)'
      },
      socraticCheck: {
        prompt: 'In plain words, what does ⟨δH_φ, ∇_θ P⟩_g = 0 guarantee?',
        options: [
          {
            label: 'Sideways azimuthal jitter (δH_φ) pushes at 90° to the polar axis, causing zero first-order drift in θ',
            isCorrect: true,
            explanation: 'Spot on! Orthogonality means purely azimuthal phase noise has zero first-order projection onto the polarity angle θ.'
          },
          {
            label: 'All noise in the physical universe disappears completely',
            isCorrect: false,
            explanation: 'Noise still exists—Theorem V cancels azimuthal phase jitter to 1st order, while direct polar noise still depends on SNR.'
          },
          {
            label: 'The signal automatically turns itself off',
            isCorrect: false,
            explanation: 'The signal stays active at its polar coordinate θ.'
          }
        ]
      }
    },
    {
      id: 'int-4',
      stepNumber: 4,
      title: 'Proposed Frontiers: AI, Optics & Quantum Control',
      readTime: '3 min',
      plainEnglishSummary: 'Continuous spherical coordinates on S² are an active area of proposed research for smooth AI attention projections, multi-level optical fiber modulation, and low-heat control buses for quantum hardware.',
      everydayAnalogyTitle: 'Three Engineering Frontiers Within Physical Law',
      everydayAnalogy: '1) Smooth AI Projections: Keeping neural attention vectors smoothly normalized on a sphere avoids sudden binary rounding cliffs. 2) Optical Fiber Modulation: Sending both brightness tilt (θ) and polarization twist (φ) through fiber optic cables packs ~5 bits per pulse at standard signal-to-noise levels (obeying Shannon’s theorem!). 3) Cryo-Control Buses: Sending classical optical pulse angles down hair-thin fibers helps control quantum chips without carrying bulky copper heat.',
      whyItMatters: 'Knowing both what spherical geometry genuinely achieves today (e.g., ~5 bits/symbol optical modulation) and what remains proposed research keeps engineering grounded in 100% real physics.',
      formalDerivationTitle: 'Shannon-Bounded 2-DOF Capacity (Theorem IV)',
      formalText: 'Unlike binary switches (1 bit) or single-shot qubits (Holevo-capped at 1 bit), a continuous 2-angle carrier on S² obeys Shannon’s 2-degree-of-freedom channel law.',
      keyEquation: 'C_{S^2}(\\theta) = \\frac{B}{2}\\log_2\\!\\left(1 + \\frac{P}{\\sigma^2}\\right) + \\frac{B}{2}\\log_2\\!\\left(1 + \\frac{P}{\\sigma^2}\\sin^2\\theta\\right)',
      symbolBreakdown: [
        {
          symbol: 'B',
          name: 'Bandwidth',
          laymanMeaning: 'How wide your communication pipe is.',
          formalMeaning: 'Channel frequency bandwidth in Hertz.'
        },
        {
          symbol: 'P / \\sigma^2',
          name: 'Signal-to-Noise Ratio (SNR)',
          laymanMeaning: 'How strong the signal is compared to background static.',
          formalMeaning: 'Linear ratio of signal power P to Gaussian noise variance σ².'
        },
        {
          symbol: '\\sin^2\\theta',
          name: 'Metric Fiber Scale',
          laymanMeaning: 'How wide the longitude ring is at tilt θ (widest at the 90° equator).',
          formalMeaning: 'Riemannian metric component g_φφ scaling azimuthal signal amplitude.'
        }
      ],
      stepByStepLogic: [
        'A classical binary switch (BPSK) uses only 2 discrete poles, capping rate at 1.00 bit/symbol regardless of how clean the wire is.',
        'At SNR = 31 (≈ 14.9 dB), each independent continuous degree of freedom carries (1/2)·log₂(1 + 31) = 2.50 bits.',
        'At the equator (θ = 90°, sin²θ = 1), both θ and φ carry full signal power, giving 2.50 + 2.50 = 5.00 bits/symbol strictly within Shannon’s theorem.'
      ],
      workedExample: {
        scenario: 'Evaluating genuine Shannon capacity on S² at 14.9 dB SNR (P/σ² = 31) on the equator (θ = 90°).',
        inputs: 'P/σ² = 31, θ = 90° (sin²(90°) = 1), B = 1 symbol/s',
        steps: [
          'Polar channel contribution: 0.5 × log₂(1 + 31) = 0.5 × log₂(32) = 0.5 × 5 = 2.50 bits.',
          'Azimuthal channel contribution: 0.5 × log₂(1 + 31 × 1) = 2.50 bits.',
          'Total spherical channel capacity: 2.50 + 2.50 = 5.00 bits/symbol (vs 1.00 bit for binary BPSK or Holevo-limited 1-qubit readout).'
        ],
        result: '5.00 bits/symbol (Exact Shannon 2-DOF bound at 14.9 dB SNR)'
      },
      socraticCheck: {
        prompt: 'Why does a Pleccative signal on S² carry up to ~5 bits/symbol at 15 dB SNR while still obeying Shannon’s Theorem?',
        options: [
          {
            label: 'It uses 2 continuous spherical degrees of freedom (θ, φ) rather than binary {0, 1} clamping or 1-bit projective readout',
            isCorrect: true,
            explanation: 'Correct! Continuous 2D spherical modulation exploits available SNR within Shannon’s bound instead of discarding middle values.'
          },
          {
            label: 'It achieves infinite capacity even when SNR is zero',
            isCorrect: false,
            explanation: 'No physical system can beat Shannon’s bound—when SNR drops to 0, capacity drops to 0 bits.'
          },
          {
            label: 'It breaks the speed of light',
            isCorrect: false,
            explanation: 'All Pleccative signal propagation obeys relativistic and thermodynamic limits.'
          }
        ]
      }
    }
  ],
  Undergraduate: [
    {
      id: 'ug-1',
      stepNumber: 1,
      title: 'Spherical Parameterization & Manifold Closure (Frobenius-Consistent)',
      readTime: '4 min',
      plainEnglishSummary: 'Formalizes Pleccative numbers on ℝ₊ × S² and contrasts deterministic manifold coordinates against probabilistic quantum amplitudes without violating Frobenius’s theorem.',
      everydayAnalogyTitle: 'Deterministic Coordinates vs. Probabilistic Wavefunctions',
      everydayAnalogy: 'In undergraduate linear algebra, a qubit vector |ψ⟩ = α|0⟩ + β|1⟩ maps onto the Bloch sphere—but measuring |ψ⟩ destroys α and β, returning only 0 or 1 with probabilities |α|² and |β|². In Pleccative geometry, θ and φ are direct deterministic coordinates on S² (with non-associative rotor operations so we obey Frobenius’s 1877 limit on division algebras).',
      whyItMatters: 'Knowing the exact distinction between a Bloch vector and a Pleccative manifold element prevents the most common mistake students make when comparing quantum and post-binary computing.',
      formalDerivationTitle: 'Pleccative Polaronic Field Definition',
      formalText: 'A Pleccative element z_plec embeds magnitude r, polar inclination θ, and azimuthal phase φ into a closed manifold algebra satisfying continuous pole limits.',
      keyEquation: 'z_{\\text{plec}} = r\\big(\\cos\\theta + i\\sin\\theta\\,e^{i\\phi}\\big), \\quad \\theta \\in [0, \\pi],\\; \\phi \\in [0, 2\\pi)',
      symbolBreakdown: [
        {
          symbol: '\\cos\\theta',
          name: 'Axial Polarity Component',
          laymanMeaning: 'How positive or negative the number leans.',
          formalMeaning: 'Normalized polarity index ∈ [-1, +1] matching real axis projection.'
        },
        {
          symbol: '\\sin\\theta\\,e^{i\\phi}',
          name: 'Complex Phase Envelope',
          laymanMeaning: 'The sideways spin component carrying extra phase information.',
          formalMeaning: 'Transverse fiber component in ℂ orthogonal to the polar axis.'
        },
        {
          symbol: '\\mathcal{P}(0,\\phi)=+1',
          name: 'Boundary Condition',
          laymanMeaning: 'The poles match standard +1 and -1.',
          formalMeaning: 'Guarantees backwards compatibility with signed real arithmetic.'
        }
      ],
      stepByStepLogic: [
        'Evaluate at θ = 0: cos(0) + i·sin(0)·e^{iφ} = 1 + 0 = +1.',
        'Evaluate at θ = π: cos(π) + i·sin(π)·e^{iφ} = -1 + 0 = -1.',
        'Compute squared norm: |cos θ|² + |sin θ · e^{iφ}|² = cos²θ + sin²θ = 1 (unit sphere invariance when r = 1).'
      ],
      workedExample: {
        scenario: 'Decomposing a state at r = 1.5, θ = π/4 (45°), φ = π/3 (60°).',
        inputs: 'r = 1.5, θ = 45°, φ = 60°',
        steps: [
          'Real component: 1.5 × cos(45°) = 1.5 × 0.7071 = 1.0607.',
          'Transverse amplitude: 1.5 × sin(45°) = 1.0607.',
          'Real part of phase projection: 1.0607 × cos(60°) = 0.5303; Imaginary part: 1.0607 × sin(60°) = 0.9186.'
        ],
        result: 'Polarity Index = +0.7071, Re = 1.0607, Transverse = (0.5303 + 0.9186i)'
      },
      socraticCheck: {
        prompt: 'Why is the squared modulus |P(θ, φ)|² always equal to 1 regardless of θ and φ?',
        options: [
          {
            label: 'Because cos²(θ) + sin²(θ)|e^{iφ}|² = cos²(θ) + sin²(θ) = 1',
            isCorrect: true,
            explanation: 'Correct! The Pythagorean identity combined with |e^{iφ}| = 1 ensures unit norm preservation everywhere on the manifold.'
          },
          {
            label: 'Because θ is always restricted to 0 or π',
            isCorrect: false,
            explanation: 'θ varies continuously over the entire interval [0, π].'
          },
          {
            label: 'Because phase angle φ cancels out r',
            isCorrect: false,
            explanation: 'r scales the whole number independently while P(θ, φ) maintains unit norm.'
          }
        ]
      }
    },
    {
      id: 'ug-2',
      stepNumber: 2,
      title: 'The Riemannian Metric Tensor & Arc-Length Conservation (Axiom II)',
      readTime: '5 min',
      plainEnglishSummary: 'Shows how distances between Pleccative states are measured on a curved surface using the metric tensor g_μν, and why rotations preserve signal energy.',
      everydayAnalogyTitle: 'Measuring Flight Paths on a Curved Earth',
      everydayAnalogy: 'If you measure distance on a flat paper map with a straight ruler, Greenland looks gigantic and distances near the poles get distorted. Pilots use curved spherical geometry instead. Similarly, when a Pleccative signal rotates from one polarity angle to another, Axiom II uses the curved Riemannian metric tensor g_μν so distances and signal norms never stretch or decay.',
      whyItMatters: 'Without metric invariance, intermediate states would lose amplitude as they travel through coupled nodes.',
      formalDerivationTitle: 'Riemannian Line Element & Metric Tensor',
      formalText: 'On the 2D polarity manifold parameterized by (θ, φ), the infinitesimal squared arc length ds² defines the diagonal metric tensor g_μν.',
      keyEquation: 'ds^2 = g_{\\mu\\nu}\\,dx^\\mu\\,dx^\\nu = d\\theta^2 + \\sin^2(\\theta)\\,d\\phi^2, \\quad \\nabla_\\lambda g_{\\mu\\nu} = 0',
      symbolBreakdown: [
        {
          symbol: 'ds^2',
          name: 'Infinitesimal Arc Length Squared',
          laymanMeaning: 'The tiny step distance between two nearby polarity settings.',
          formalMeaning: 'Invariant Riemannian line element along manifold curve.'
        },
        {
          symbol: 'g_{\\mu\\nu}',
          name: 'Metric Tensor',
          laymanMeaning: 'The rulebook telling you how curved the surface is at any spot.',
          formalMeaning: '2×2 diagonal tensor diag(1, sin²θ) defining inner products.'
        },
        {
          symbol: '\\nabla_\\lambda g_{\\mu\\nu} = 0',
          name: 'Metric Compatibility',
          laymanMeaning: 'Your measuring ruler never shrinks or stretches as you slide it around.',
          formalMeaning: 'Vanishing covariant derivative of the metric under Levi-Civita connection.'
        }
      ],
      stepByStepLogic: [
        'Write the coordinate vector dx = (dθ, dφ).',
        'Construct g_μν = [[1, 0], [0, sin²θ]].',
        'Notice g_φφ = sin²θ shrinks smoothly to 0 at θ = 0 and θ = π, matching spherical pole geometry.',
        'Because the Levi-Civita connection satisfies ∇_λ g_μν = 0, parallel transport along geodesics preserves vector norms identically.'
      ],
      workedExample: {
        scenario: 'Computing the metric scale factor for a pure phase shift dφ = 0.1 rad at θ = 30° vs θ = 90°.',
        inputs: 'dθ = 0, dφ = 0.1 rad',
        steps: [
          'At θ = 30°: sin(30°) = 0.5, so g_φφ = 0.25. Arc length ds = √(0.25 × 0.01) = 0.0500.',
          'At θ = 90°: sin(90°) = 1.0, so g_φφ = 1.00. Arc length ds = √(1.00 × 0.01) = 0.1000.',
          'States at the equator are twice as separated in manifold distance for the same phase step!'
        ],
        result: 'ds(30°) = 0.0500 vs ds(90°) = 0.1000'
      },
      socraticCheck: {
        prompt: 'What does the condition ∇_λ g_μν = 0 physically ensure during signal propagation?',
        options: [
          {
            label: 'Inner products and signal amplitudes remain strictly conserved along geodesic paths',
            isCorrect: true,
            explanation: 'Exactly! Metric compatibility guarantees zero geometric amplitude attenuation during parallel transport.'
          },
          {
            label: 'All curvature on the manifold becomes zero (flat plane)',
            isCorrect: false,
            explanation: 'Curvature remains positive (K = 1/r²); metric compatibility means the ruler/norm stays invariant on that curved space.'
          },
          {
            label: 'Phase rotation φ becomes constant everywhere',
            isCorrect: false,
            explanation: 'φ remains free to vary continuously across [0, 2π).'
          }
        ]
      }
    },
    {
      id: 'ug-3',
      stepNumber: 3,
      title: 'Differential Entropy & Information Density vs. Binary',
      readTime: '4 min',
      plainEnglishSummary: 'Quantifies why a continuous Pleccative state carries dramatically higher Shannon/Artiliadin entropy than a binary bit or discrete ternary switch.',
      everydayAnalogyTitle: 'A 1-Word Stamp vs. a Full Color Swatch',
      everydayAnalogy: 'A binary bit is like a stamp that only says YES or NO (1 bit). Even if you send 100 stamps in a row, each stamp carries just 1 bit of surprise. By tuning the continuous angle θ across a Riemannian probability density proportional to sin(θ)/2, each Pleccative symbol packs multiple bits of distinguishable state information into a single physical transmission.',
      whyItMatters: 'Higher bits per symbol lowers power consumption per gigabyte and increases synaptic density in neuromorphic AI chips.',
      formalDerivationTitle: 'Shannon 2-DOF Spherical Capacity',
      formalText: 'At signal-to-noise ratio P/σ², a continuous spherical state carries polar capacity (1/2)log₂(1 + SNR) plus azimuthal capacity scaled by metric component g_φφ = sin²(θ).',
      keyEquation: 'C_{S^2}(\\theta) = \\frac{1}{2}\\log_2\\!\\left(1 + \\frac{P}{\\sigma^2}\\right) + \\frac{1}{2}\\log_2\\!\\left(1 + \\frac{P}{\\sigma^2}\\sin^2\\theta\\right)',
      symbolBreakdown: [
        {
          symbol: '\\sin^2(\\theta)',
          name: 'Metric Circumference Factor',
          laymanMeaning: 'How wide the ring of longitude is at latitude θ.',
          formalMeaning: 'Azimuthal metric tensor entry g_φφ scaling effective phase SNR.'
        },
        {
          symbol: 'P / \\sigma^2',
          name: 'Linear Signal-to-Noise Ratio',
          laymanMeaning: 'How strong your signal power is compared to background thermal static.',
          formalMeaning: 'Ratio of carrier power P to additive Gaussian noise variance σ².'
        }
      ],
      stepByStepLogic: [
        'At the poles (θ = 0 or π), sin²(θ) = 0, so the azimuthal term vanishes and capacity equals the 1D polar term alone (~2.51 bits at 15 dB).',
        'At θ = π/2 (equator), sin²(θ) = 1—maximizing the azimuthal ring circumference.',
        'Total 2-DOF capacity at SNR = 31.6 (15 dB) reaches ~5.03 bits/symbol, strictly obeying Shannon’s channel coding theorem.'
      ],
      workedExample: {
        scenario: 'Evaluating exact Shannon capacity on S² at θ = π/2 (90°) and 15 dB SNR (P/σ² = 31.62).',
        inputs: 'θ = π/2 (sin²θ = 1.0), SNR = 31.62 (15 dB)',
        steps: [
          'Polar capacity: 0.5 × log₂(1 + 31.62) = 0.5 × 5.028 = 2.514 bits.',
          'Azimuthal capacity: 0.5 × log₂(1 + 31.62 × 1.0) = 2.514 bits.',
          'Total capacity at equator: 2.514 + 2.514 = 5.028 bits/symbol (vs 1.000 bit for BPSK).'
        ],
        result: '5.03 bits/symbol (5.03x classical binary density at 15 dB SNR)'
      },
      socraticCheck: {
        prompt: 'Why does the probability density factor p(θ) = sin(θ)/2 peak at θ = 90° rather than at the poles?',
        options: [
          {
            label: 'Because the sphere’s circumference is largest at the equator and shrinks to zero at the poles',
            isCorrect: true,
            explanation: 'Correct! Surface area bands around the equator have maximum geometric measure.'
          },
          {
            label: 'Because positive numbers are forbidden near the equator',
            isCorrect: false,
            explanation: 'All real projections cos(θ) near the equator are valid continuous values near 0.'
          },
          {
            label: 'Because classical bits also peak at 90°',
            isCorrect: false,
            explanation: 'Classical bits exist only at discrete extremes {0, 1}.'
          }
        ]
      }
    }
  ],
  'Nobel Laureate': [
    {
      id: 'nl-1',
      stepNumber: 1,
      title: 'Stokes’ Theorem & Topological Charge Conservation (Theorem III)',
      readTime: '5 min',
      plainEnglishSummary: 'Demonstrates how closed manifold boundaries trap an integer topological invariant N = 1, preventing asymptotic coherence decay as t → ∞.',
      everydayAnalogyTitle: 'Why You Can’t Untie a Sealed Ring Without Cutting It',
      everydayAnalogy: 'Imagine twisting a closed rubber belt once and gluing the ends into a Möbius strip. You can stretch, shake, or bend that belt however you like, yet the number of twists stays strictly locked unless you physically sever the belt. In Theorem III, integrating the symplectic 2-form across the closed Pleccative bundle acts like that locked twist: environmental damping cannot drain coherence below a strictly positive topological floor.',
      whyItMatters: 'Standard qubits decay exponentially toward a maximally mixed state (I/2) at rate e^{-γt}. Theorem III establishes a non-zero lower bound C_min > 0.',
      formalDerivationTitle: 'Symplectic Closure & Coherence Lower Bound',
      formalText: 'Applying generalized Stokes’ theorem to the curvature 2-form ω = dA over the compact fiber bundle M fixes the Chern-type invariant N ∈ ℤ.',
      keyEquation: '\\oint_{\\partial\\mathcal{M}} \\mathcal{A} = \\iint_{\\mathcal{M}} \\omega = 2\\pi N \\implies \\lim_{t\\to\\infty}\\mathcal{C}(t) \\ge \\mathcal{C}_{\\text{min}} > 0',
      symbolBreakdown: [
        {
          symbol: '\\mathcal{A}',
          name: 'Berry-Artiliadin Connection 1-Form',
          laymanMeaning: 'How phase twists smoothly as you walk across the manifold.',
          formalMeaning: 'Gauge connection 1-form on the U(1) principal bundle over S².'
        },
        {
          symbol: '\\omega = d\\mathcal{A}',
          name: 'Symplectic Curvature 2-Form',
          laymanMeaning: 'The local twist density at each patch of the surface.',
          formalMeaning: 'Closed differential 2-form ω = (1/2) sin(θ) dθ ∧ dφ.'
        },
        {
          symbol: 'N \\in \\mathbb{Z}',
          name: 'Topological Charge Invariant',
          laymanMeaning: 'A locked whole-number counter that smooth deformations cannot change.',
          formalMeaning: 'First Chern number (N = 1) of the U(1) bundle over S².'
        }
      ],
      stepByStepLogic: [
        'Define the Dirac/Hopf connection 1-form A = ½(1 - cos θ) dφ on the northern patch of S².',
        'Compute exterior derivative: ω = dA = ½ sin(θ) dθ ∧ dφ.',
        'Integrate over the closed sphere: (1/2π) ∫₀^{2π} dφ ∫₀^π ½ sin(θ) dθ = (1/2π)(2π)(1) = 1.',
        'Mathematically N = 1 is an exact integer invariant; physically suppressing thermal diffusion in hardware additionally requires an energy gap or Marcus potential.'
      ],
      workedExample: {
        scenario: 'Verifying the closed surface integral of the symplectic form ω = (1/2) sin(θ) dθ ∧ dφ.',
        inputs: 'Compact manifold M = S², θ ∈ [0, π], φ ∈ [0, 2π)',
        steps: [
          'Evaluate inner polar integral: ∫₀^π (1/2) sin(θ) dθ = (1/2)[-cos(π) + cos(0)] = (1/2)[1 + 1] = 1.',
          'Evaluate outer azimuthal integral: ∫₀^{2π} 1 dφ = 2π.',
          'Divide by 2π: N = (2π) / (2π) = 1 (exact integer invariant).'
        ],
        result: 'Topological Charge N = 1 (Invariant under all smooth deformations)'
      },
      socraticCheck: {
        prompt: 'Why can’t a small continuous thermal perturbation reduce the topological charge N = 1 down to N = 0.9?',
        options: [
          {
            label: 'Because N is quantized as an integer over a closed manifold boundary by Stokes’ theorem',
            isCorrect: true,
            explanation: 'Precisely! Integer invariants cannot change continuously—protecting coherence against smooth noise.'
          },
          {
            label: 'Because sin(θ) is always equal to zero',
            isCorrect: false,
            explanation: 'sin(θ) vanishes only at the poles and equals 1 at the equator.'
          },
          {
            label: 'Because quantum mechanics forbids integrals over spheres',
            isCorrect: false,
            explanation: 'Spherical curvature integrals (like Berry phase) are standard tools in mathematical physics.'
          }
        ]
      }
    },
    {
      id: 'nl-2',
      stepNumber: 2,
      title: 'Hilbert-Riemann Orthogonality & Conditional Theorem V Shield',
      readTime: '6 min',
      plainEnglishSummary: 'Rigorous proof that purely azimuthal perturbations δH_φ lie in the orthogonal complement of the polar gradient ∇_θ P, driving first-order polar drift identically to zero (while isotropic polar noise δH_θ remains subject to hardware gaps/SNR).',
      everydayAnalogyTitle: 'Polarizing Filter for Sideways Phase Glare',
      everydayAnalogy: 'Think of polarizing sunglasses blocking horizontal glare from a wet road while letting vertical light pass cleanly to your eyes. Theorem V acts as a geometric polarizer: purely azimuthal fluctuations δH_φ sit strictly orthogonal to the polar signal gradient ∇_θ P—though isotropic polar fluctuations (δH_θ ≠ 0) must still be suppressed by hardware anisotropy or Marcus confinement.',
      whyItMatters: 'Clearly distinguishing exact azimuthal orthogonality (proven algebraically) from isotropic thermal isolation (hardware-dependent) keeps the theory 100% honest under mathematical peer review.',
      formalDerivationTitle: 'Theorem V Azimuthal Contraction Proof',
      formalText: 'Decomposing the tangent bundle TS² into polar geodesic span{∂_θ} and azimuthal fiber span{∂_φ} forces ⟨δH_φ, ∇_θ P⟩_g = 0 identically.',
      keyEquation: '\\langle \\delta H_\\phi, \\nabla_\\theta \\mathcal{P} \\rangle_{g} = \\delta H^\\mu g_{\\mu\\nu} (\\nabla_\\theta \\mathcal{P})^\\nu = 0 \\quad (\\delta H^\\theta = 0)',
      symbolBreakdown: [
        {
          symbol: 'g_{\\mu\\nu}',
          name: 'Diagonal Metric Tensor',
          laymanMeaning: 'Guarantees zero cross-talk between θ and φ axes.',
          formalMeaning: 'Riemannian metric diag(1, sin²θ) with g_θφ = 0.'
        },
        {
          symbol: '\\delta H_\\phi^\\mu',
          name: 'Azimuthal Perturbation Field',
          laymanMeaning: 'Sideways phase jitter attempting to disturb the state.',
          formalMeaning: 'Fluctuation restricted to vertical fiber span{∂_φ}, δH = (0, η)^T.'
        },
        {
          symbol: 'D_{\\delta H_\\phi}\\Pi \\equiv 0',
          name: 'Zero First-Order Polar Drift',
          laymanMeaning: 'Complete first-order immunity along θ against azimuthal phase noise.',
          formalMeaning: 'Exact vanishing of the directional derivative of cos(θ) along ∂_φ.'
        }
      ],
      stepByStepLogic: [
        'Split the tangent space at any point p ∈ M into horizontal polar direction T_p^H M = span{∂_θ} and vertical gauge fiber T_p^V M = span{∂_φ}.',
        'By Axiom II, the metric tensor g_μν = diag(1, sin²θ) has zero off-diagonal terms (g_θφ = 0).',
        'Admissible phase noise δH lives in the vertical fiber (δH^θ = 0, δH^φ ≠ 0), while ∇_θ P lives strictly in span{∂_θ}.',
        'Contracting with g_μν gives δH^φ · g_φθ · (∇_θ P)^θ = 0, proving ΔP_error ≡ 0 to first order.'
      ],
      workedExample: {
        scenario: 'Explicit tensor contraction proving orthogonality with diagonal metric g_μν.',
        inputs: 'δH = (0, η),  ∇_θ P = (1, 0),  g = [[1, 0], [0, sin²θ]]',
        steps: [
          'Multiply g · ∇_θ P = [[1, 0], [0, sin²θ]] · [1, 0]ᵀ = [1, 0]ᵀ.',
          'Contract with δH: [0, η] · [1, 0]ᵀ = (0)(1) + (η)(0) = 0.',
          'Result holds identically for any noise amplitude η and any angle θ ∈ (0, π)!'
        ],
        result: '⟨δH, ∇_θ P⟩ ≡ 0 ∀ η ∈ ℝ (Exact algebraic cancellation)'
      },
      socraticCheck: {
        prompt: 'Which structural property of the Riemannian metric tensor g_μν = diag(1, sin²θ) directly guarantees zero cross-talk between θ and φ fluctuations?',
        options: [
          {
            label: 'Its off-diagonal components vanish identically (g_θφ = g_φθ = 0)',
            isCorrect: true,
            explanation: 'Yes! Because g_θφ = 0, orthogonal basis directions never mix under the inner product.'
          },
          {
            label: 'Its determinant is always negative',
            isCorrect: false,
            explanation: 'A Riemannian metric is positive-definite; det(g) = sin²θ ≥ 0.'
          },
          {
            label: 'All components equal infinity at the equator',
            isCorrect: false,
            explanation: 'At the equator, g = diag(1, 1), which is completely finite and Euclidean locally.'
          }
        ]
      }
    },
    {
      id: 'nl-3',
      stepNumber: 3,
      title: 'Marcus Spectral Coupling & Multi-Node Hamiltonian',
      readTime: '5 min',
      plainEnglishSummary: 'Extends single Pleccative states to coupled multi-node networks using Marcus spectral operators, ensuring synchronized stability across AI and Quantum buses.',
      everydayAnalogyTitle: 'Synchronized Pendulums on a Steel Beam',
      everydayAnalogy: 'Hang ten pendulum clocks on the same wooden beam and they naturally fall into synchronized rhythm because tiny vibrations travel through the beam and lock their phases together. Marcus spectral coupling describes how multiple Pleccative nodes share a resonant energy landscape so the whole network stabilizes itself instead of drifting apart.',
      whyItMatters: 'Single-node stability is useful, but real processors need millions of nodes operating together without cascading phase errors.',
      formalDerivationTitle: 'Artiliadin-Marcus Field Hamiltonian',
      formalText: 'Coupling gradients |∇P|² with a topological confinement potential V(P) ensures global ground-state convergence across N-node lattices.',
      keyEquation: '\\mathcal{H}_{\\text{Artiliadin}} = \\int_{\\mathcal{M}} \\Big(|\\nabla \\mathcal{P}|^2 + V(\\mathcal{P})\\Big)\\,dV, \\quad V(\\mathcal{P}) = \\lambda(1 - |\\mathcal{P}|^2)^2',
      symbolBreakdown: [
        {
          symbol: '|\\nabla \\mathcal{P}|^2',
          name: 'Gradient Kinetic Term',
          laymanMeaning: 'Penalizes sharp, jagged jumps between neighboring nodes.',
          formalMeaning: 'Dirichlet energy density encouraging smooth field interpolation.'
        },
        {
          symbol: 'V(\\mathcal{P})',
          name: 'Manifold Confinement Potential',
          laymanMeaning: 'A gentle valley keeping every node parked on the |P| = 1 sphere.',
          formalMeaning: 'Quartic symmetry-breaking potential stabilizing unit radius r = 1.'
        },
        {
          symbol: '\\lambda > 0',
          name: 'Marcus Coupling Constant',
          laymanMeaning: 'How strongly neighboring nodes pull each other back onto the track.',
          formalMeaning: 'Spectral gap parameter controlling restoration stiffness.'
        }
      ],
      stepByStepLogic: [
        'When |P| = 1, the potential V(P) = λ(1 - 1)² = 0 (minimum energy ground state).',
        'If an external spike pushes |P| away from 1, V(P) rises quadratically, restoring r → 1.',
        'Meanwhile, |∇P|² smooths out high-frequency spatial jitter across connected nodes, yielding synchronized multi-node coherence.'
      ],
      workedExample: {
        scenario: 'Evaluating the restoring potential V(P) after a radial spike to |P| = 1.2 with λ = 5.',
        inputs: '|P| = 1.2, λ = 5.0',
        steps: [
          'Compute deviation: 1 - |P|² = 1 - 1.44 = -0.44.',
          'Square it: (-0.44)² = 0.1936.',
          'Multiply by λ: V(P) = 5.0 × 0.1936 = 0.9680 energy units pushing |P| straight back to 1.0.'
        ],
        result: 'Restoring Potential V(P) = 0.9680 (Automatic radial self-healing)'
      },
      socraticCheck: {
        prompt: 'At what value of |P| does the confinement potential V(P) = λ(1 - |P|²)² reach its exact zero-energy minimum?',
        options: [
          {
            label: '|P| = 0',
            isCorrect: false,
            explanation: 'At |P| = 0, V(0) = λ > 0, which is an unstable local maximum (the center of the sphere).'
          },
          {
            label: '|P| = 1',
            isCorrect: true,
            explanation: 'Correct! Every point on the unit Pleccative sphere sits cleanly in the zero-energy trough.'
          },
          {
            label: '|P| = ∞',
            isCorrect: false,
            explanation: 'As |P| → ∞, V(P) grows toward infinity.'
          }
        ]
      }
    }
  ]
};

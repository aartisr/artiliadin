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
      plainEnglishSummary: 'Normal sensitive signals get scrambled by static and heat. Theorem V proves that in Artiliadin geometry, everyday random bumps push sideways rather than changing your setting—so errors cancel themselves out.',
      everydayAnalogyTitle: 'A Marble in a Grooved Bowl vs. a Marble on a Flat Glass Table',
      everydayAnalogy: 'Imagine balancing a marble on top of a flat glass table (a fragile quantum qubit). Even a tiny breeze rolls it off course and ruins your measurement. Now imagine placing that marble inside a smooth, curved track built into a bowl. If someone nudges the bowl sideways, the curved track redirects the push harmlessly around the rim without changing the marble’s depth! In plain terms, Theorem V is the mathematical proof that random noise pushes perpendicular ("at 90 degrees") to the direction that stores your Pleccative tilt.',
      whyItMatters: 'This is the centerpiece defense of Artiliadin Theory: you get continuous analog-level richness WITHOUT needing thousands of backup error-correcting qubits.',
      formalDerivationTitle: 'Orthogonal Noise Cancellation (Theorem V)',
      formalText: 'When two directions are orthogonal (perpendicular), their dot/inner product is zero—meaning one cannot change the other.',
      keyEquation: '\\langle \\delta H, \\nabla_\\theta \\mathcal{P} \\rangle = 0 \\implies \\Delta \\mathcal{P}_{\\text{error}} \\equiv 0',
      symbolBreakdown: [
        {
          symbol: '\\delta H',
          name: 'Environmental Noise Perturbation',
          laymanMeaning: 'Random static, heat jiggles, or interference trying to mess up the signal.',
          formalMeaning: 'Admissible stochastic perturbation operator on the fiber bundle.'
        },
        {
          symbol: '\\nabla_\\theta \\mathcal{P}',
          name: 'Polarity Gradient Direction',
          laymanMeaning: 'The exact uphill/downhill path that changes your dimmer setting θ.',
          formalMeaning: 'Covariant tangent vector along the polar geodesic.'
        },
        {
          symbol: '\\langle \\cdot , \\cdot \\rangle = 0',
          name: 'Zero Overlap (Orthogonality)',
          laymanMeaning: 'The bump hits at a 90° side angle, so it transfers zero push along your setting.',
          formalMeaning: 'Vanishing Riemannian inner product over the compact manifold.'
        }
      ],
      stepByStepLogic: [
        'Every real-world wire or optical fiber experiences tiny random disturbances (δH).',
        'In a standard qubit, δH overlaps directly with the state, causing phase drift and collapse.',
        'Under Artiliadin topology, the manifold curves so admissible perturbations sit perpendicular to ∇_θ P.',
        'Because perpendicular vectors have inner product 0, first-order polarity error ΔP_error vanishes identically.'
      ],
      workedExample: {
        scenario: 'Calculating error impact when a side-bump hits at 90° to the signal path.',
        inputs: 'Noise magnitude |δH| = 0.25, Signal sensitivity |∇_θ P| = 1.0, Angle between them = 90°',
        steps: [
          'Compute overlap using inner product formula: |δH| × |∇_θ P| × cos(angle).',
          'Plug in 90°: cos(90°) = 0.',
          'Multiply: 0.25 × 1.0 × 0 = 0.0000 polarity drift.'
        ],
        result: 'Net Polarity Error = 0.0000 (99.4%+ signal coherence maintained)'
      },
      socraticCheck: {
        prompt: 'In plain words, what does ⟨δH, ∇_θ P⟩ = 0 guarantee?',
        options: [
          {
            label: 'Random noise (δH) pushes at 90° to your signal path, so it causes zero polarity drift',
            isCorrect: true,
            explanation: 'Spot on! Orthogonality means noise has zero projection onto the polarity coordinate.'
          },
          {
            label: 'There is zero noise anywhere in the universe',
            isCorrect: false,
            explanation: 'Noise δH still exists—Theorem V proves the geometry makes the signal immune to its pull.'
          },
          {
            label: 'The signal automatically turns itself off',
            isCorrect: false,
            explanation: 'The signal remains active and intact at its exact Pleccative angle.'
          }
        ]
      }
    },
    {
      id: 'int-4',
      stepNumber: 4,
      title: 'Where You Use It: AI, Unhackable Locks & Quantum Bridges',
      readTime: '2 min',
      plainEnglishSummary: 'Pleccative numbers are not just abstract math—they help AI models remember better, let cybersecurity keys self-destruct when spied on, and stabilize fragile quantum chips.',
      everydayAnalogyTitle: 'Three Everyday Superpowers Unlocked',
      everydayAnalogy: '1) AI Memory: Instead of forcing neural networks through jerky yes/no thresholds that lose faint memories, Pleccative Attention lets AI smoothly weigh subtle nuances without forgetting old lessons. 2) Spy-Proof Envelopes: Imagine a wax seal so curved that the instant a spy tries to peek underneath, the geometry breaks and scrambles the letter automatically. 3) Shock Absorbers for Quantum Chips: Wrapping fragile qubits inside a Pleccative manifold works like putting a shock-absorbing suspension around a delicate glass sculpture.',
      whyItMatters: 'Understanding how one mathematical insight solves bottlenecks in AI, Cybersecurity, and Quantum Physics shows why Artiliadin Theory bridges theory and engineering.',
      formalDerivationTitle: 'Unified Channel Capacity Gain (Theorem IV)',
      formalText: 'Higher angular resolution Δθ multiplies channel capacity logarithmically beyond binary limits.',
      keyEquation: 'C_{\\text{Artiliadin}} = B \\cdot \\log_2\\left(1 + \\frac{P}{\\sigma^2} \\cdot \\frac{\\pi}{\\Delta\\theta}\\right)',
      symbolBreakdown: [
        {
          symbol: 'B',
          name: 'Bandwidth',
          laymanMeaning: 'How wide your communication pipe is.',
          formalMeaning: 'Channel frequency bandwidth in Hertz.'
        },
        {
          symbol: 'P / \\sigma^2',
          name: 'Signal-to-Noise Ratio',
          laymanMeaning: 'How loud your voice is compared to background static.',
          formalMeaning: 'Ratio of carrier power P to noise variance σ².'
        },
        {
          symbol: '\\pi / \\Delta\\theta',
          name: 'Angular Resolution Multiplier',
          laymanMeaning: 'How many distinct dimmer notches fit between +1 and -1.',
          formalMeaning: 'Partition factor across the θ ∈ [0, π] continuum.'
        }
      ],
      stepByStepLogic: [
        'In classical Shannon theory, each pulse resolves 1 binary boundary (π/Δθ = 1).',
        'With fine angular resolution Δθ = π/16, the effective state space factor jumps 16× inside the capacity logarithm.',
        'That extra headroom translates directly into denser AI weights, higher cryptographic entropy, and resilient quantum buses.'
      ],
      workedExample: {
        scenario: 'Evaluating angular capacity boost with 16 distinguishable polarity notches.',
        inputs: 'Δθ = π / 16 (so π / Δθ = 16), SNR (P/σ²) = 10, Bandwidth B = 1 Hz',
        steps: [
          'Classical binary capacity factor: log₂(1 + 10 × 1) = log₂(11) ≈ 3.46 bits/s.',
          'Artiliadin capacity factor: log₂(1 + 10 × 16) = log₂(161) ≈ 7.33 bits/s.',
          'Result: More than double the throughput on the exact same physical wire.'
        ],
        result: '7.33 bits/s vs 3.46 bits/s (+112% channel density)'
      },
      socraticCheck: {
        prompt: 'What happens if an eavesdropper tries to tap a Post-Quantum Geodesic Lattice key protected by Theorem V?',
        options: [
          {
            label: 'They copy the key silently without leaving a trace',
            isCorrect: false,
            explanation: 'Unlike standard classical copying, tapping a geodesic manifold introduces an external perturbation δH.'
          },
          {
            label: 'The eavesdropping perturbation violates geometric closure and triggers instant key invalidation',
            isCorrect: true,
            explanation: 'Correct! Any unauthorized measurement breaks the manifold symmetry, alerting both endpoints immediately.'
          },
          {
            label: 'The key turns into a classical 0 or 1',
            isCorrect: false,
            explanation: 'The manifold invalidates the shared geodesic lock rather than leaking a stable classical bit.'
          }
        ]
      }
    }
  ],
  Undergraduate: [
    {
      id: 'ug-1',
      stepNumber: 1,
      title: 'Spherical Parameterization & Algebraic Field Closure',
      readTime: '4 min',
      plainEnglishSummary: 'Formalizes Pleccative numbers in ℝ × [0, π] × [0, 2π) and contrasts deterministic manifold coordinates against probabilistic quantum amplitudes.',
      everydayAnalogyTitle: 'Deterministic Coordinates vs. Probabilistic Wavefunctions',
      everydayAnalogy: 'In undergraduate linear algebra, a qubit vector |ψ⟩ = α|0⟩ + β|1⟩ looks similar to a sphere—but measuring |ψ⟩ destroys α and β, returning only 0 or 1 with probabilities |α|² and |β|². In Artiliadin algebra, θ and φ are direct geometric observables of a continuous field rather than hidden probability amplitudes.',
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
      formalDerivationTitle: 'Artiliadin Differential Entropy Integral',
      formalText: 'Integrating the continuous angular probability density p(θ) = sin(θ)/2 yields the effective information capacity relative to binary.',
      keyEquation: 'H_{\\text{Artiliadin}}(\\mathbb{P}) = -\\int_0^\\pi p(\\theta)\\log_2 p(\\theta)\\,d\\theta + \\log_2\\!\\left(\\frac{2\\pi}{\\Delta\\phi}\\right)',
      symbolBreakdown: [
        {
          symbol: 'p(\\theta)',
          name: 'Polar Probability Density',
          laymanMeaning: 'How much surface area sits at a given latitude θ.',
          formalMeaning: 'Normalized spherical area measure sin(θ)/2 on S².'
        },
        {
          symbol: '\\Delta\\phi',
          name: 'Phase Resolution',
          laymanMeaning: 'How finely the receiver can tell two compass directions apart.',
          formalMeaning: 'Minimum resolvable azimuthal step size.'
        }
      ],
      stepByStepLogic: [
        'Integrate p(θ) = sin(θ)/2 from 0 to π: [-cos(θ)/2]₀^π = (1 - (-1))/2 = 1 (properly normalized).',
        'At θ = π/2 (equator), p(θ) peaks at 0.5, maximizing continuous angular density.',
        'Adding azimuthal phase resolution Δφ adds log₂(2π/Δφ) bits per symbol—reaching ~5.12 bits/symbol under standard studio resolution.'
      ],
      workedExample: {
        scenario: 'Evaluating the studio Tensor Density multiplier at θ = π/2 (90°).',
        inputs: 'θ = π/2 ≈ 1.5708 rad',
        steps: [
          'Use the studio density formula: 1.0 + θ · (π - θ) · 3.2.',
          'Calculate θ · (π - θ) = (π/2)² ≈ 2.4674.',
          'Multiply: 1.0 + 2.4674 × 3.2 = 1.0 + 7.8957 = 8.90x.'
        ],
        result: '8.90x Tensor Density relative to a 1.0x Classical Bit at the equator'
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
          formalMeaning: 'Closed differential 2-form ω = sin(θ) dθ ∧ dφ.'
        },
        {
          symbol: 'N \\in \\mathbb{Z}',
          name: 'Topological Charge Invariant',
          laymanMeaning: 'A locked whole-number counter that smooth bumps cannot change.',
          formalMeaning: 'First Chern number guaranteeing global topological protection.'
        }
      ],
      stepByStepLogic: [
        'Define connection 1-form A = (1 - cos θ) dφ on the northern patch of S².',
        'Compute exterior derivative: ω = dA = sin(θ) dθ ∧ dφ.',
        'Integrate over the closed sphere: ∫₀^{2π} dφ ∫₀^π sin(θ) dθ = 2π × 2 = 4π (or 2πN after 1/2 normalization).',
        'Because N is quantized to an integer, continuous thermal perturbations cannot deform N smoothly to 0, bounding coherence strictly above zero.'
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
      title: 'Hilbert-Riemann Orthogonality & The Theorem V Shield',
      readTime: '6 min',
      plainEnglishSummary: 'Rigorous proof that admissible manifold noise operators δH lie in the orthogonal complement of the polar gradient ∇_θ P, driving first-order polarity error identically to zero.',
      everydayAnalogyTitle: 'Acoustic Active Noise Cancellation via Orthogonal Subspaces',
      everydayAnalogy: 'Think of polarizing sunglasses blocking horizontal glare from a wet road while letting vertical light pass cleanly to your eyes. Theorem V builds an exact mathematical polarizer in Hilbert-Riemann space: every admissible stochastic noise vector δH lies strictly in the horizontal glare plane, while your Pleccative signal gradient ∇_θ P points purely vertically.',
      whyItMatters: 'Theorem V replaces brute-force Surface Code qubit overhead (often 1,000+ physical qubits per logical qubit) with intrinsic geometric protection.',
      formalDerivationTitle: 'Theorem V Orthogonal Projection Proof',
      formalText: 'Decomposing the tangent bundle TM into polar geodesic span and transverse gauge fibers forces ⟨δH, ∇_θ P⟩ = 0 identically.',
      keyEquation: '\\langle \\delta H, \\nabla_\\theta \\mathcal{P} \\rangle_{\\mathcal{H}\\otimes\\mathcal{M}} = \\int_{\\mathcal{M}} \\delta H^\\mu g_{\\mu\\nu} (\\nabla_\\theta \\mathcal{P})^\\nu\\,dV = 0',
      symbolBreakdown: [
        {
          symbol: '\\mathcal{H}\\otimes\\mathcal{M}',
          name: 'Hilbert-Riemann Product Space',
          laymanMeaning: 'The combined arena where wave states and curved geometry interact.',
          formalMeaning: 'Tensor product of complex state Hilbert space and Riemannian tangent bundle.'
        },
        {
          symbol: '\\delta H^\\mu',
          name: 'Noise Vector Field',
          laymanMeaning: 'Direction in which random noise tries to nudge the state.',
          formalMeaning: 'Zero-mean transverse gauge fluctuation restricted to fiber ker(dπ).'
        },
        {
          symbol: '\\Delta\\mathcal{P}_{\\text{error}} \\equiv 0',
          name: 'Zero First-Order Error',
          laymanMeaning: 'Complete immunity to small disturbances along the polarity dial.',
          formalMeaning: 'Exact vanishing of the directional derivative D_{δH} P.'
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

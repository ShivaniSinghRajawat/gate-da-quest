// Topic pack: s3t03 Maxima, minima and optimisation (single variable)  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s3t03"] = {
  id: "s3t03",
  title: "Maxima, minima and optimisation",
  whyItMatters: "Every ML algorithm you will study is 'minimise a loss'. The one-variable toolkit — critical points, the second-derivative test, convexity, gradient descent and Newton's method — is the template for the multivariable version, and GATE DA asks for it directly: locate the extremum, evaluate it, or run two iterations of an optimiser by hand.",

  surveyQuestions: [
    "What is a critical point, and why can a maximum occur where f′ does not exist?",
    "How do the first- and second-derivative tests classify a critical point, and when is the second test inconclusive?",
    "Why must endpoints be checked on a closed interval?",
    "What does convexity (f″ ≥ 0) guarantee about local minima?",
    "How do gradient descent and Newton's method update x in one dimension?"
  ],

  mindmap: {
    label: "1-D optimisation",
    children: [
      { label: "Critical points", children: [
        { label: "f′(c) = 0 or f′(c) undefined" },
        { label: "Fermat: interior extremum ⇒ critical point" },
        { label: "not every critical point is an extremum (x³ at 0)" }
      ]},
      { label: "Classification", children: [
        { label: "1st-derivative test: sign change of f′" },
        { label: "2nd-derivative test: f″(c) > 0 min, < 0 max, = 0 inconclusive" },
        { label: "higher order: first non-zero derivative even ⇒ extremum" }
      ]},
      { label: "Global extrema on [a, b]", children: [
        { label: "compare f at critical points AND endpoints" },
        { label: "Extreme value theorem: continuous on closed ⇒ attains max/min" }
      ]},
      { label: "Shape", children: [
        { label: "convex: f″ ≥ 0, local min = global min" },
        { label: "concave: f″ ≤ 0" },
        { label: "inflection: f″ changes sign" },
        { label: "strictly convex ⇒ at most one minimiser" }
      ]},
      { label: "Iterative methods", children: [
        { label: "gradient descent: x ← x − η f′(x)" },
        { label: "Newton: x ← x − f′(x)/f″(x)" },
        { label: "for quadratics Newton converges in one step" },
        { label: "step size too big ⇒ divergence" }
      ]},
      { label: "Word problems", children: [
        { label: "write objective, eliminate via constraint, differentiate" },
        { label: "fixed perimeter rectangle ⇒ square" },
        { label: "open box from a sheet: cut-out size" }
      ]}
    ]
  },

  notes: [
    { cue: "Critical points and tests", items: [
      { t: "def", x: "A critical point of f is an interior point c where f′(c) = 0 or f′(c) does not exist. Fermat's theorem: a local extremum at an interior point where f is differentiable must have f′(c) = 0. The converse fails: f(x) = x³ has f′(0) = 0 but no extremum at 0 (a horizontal inflection)." },
      { t: "formula", x: "First-derivative test: if f′ changes from − to + at c, c is a local minimum; from + to −, a local maximum; no change, neither. Second-derivative test: at a point with f′(c) = 0, f″(c) > 0 ⇒ local minimum, f″(c) < 0 ⇒ local maximum, f″(c) = 0 ⇒ inconclusive (x³ gives nothing, x⁴ is a minimum, −x⁴ a maximum)." },
      { t: "example", x: "f(x) = x³ − 12x. f′ = 3x² − 12 = 0 at x = ±2. f″ = 6x: f″(2) = 12 > 0 ⇒ local minimum, value f(2) = 8 − 24 = −16; f″(−2) = −12 < 0 ⇒ local maximum, value 16. The point x = 0 where f″ = 0 is an inflection point." },
      { t: "trap", x: "|x| has a minimum at 0 although f′(0) does not exist — the undefined-derivative case is a critical point too. A function like 1/x on (0, 1) has no extremum at all: the interval is open and the function is unbounded." }
    ]},
    { cue: "Closed intervals and convexity", items: [
      { t: "formula", x: "Global extrema on [a, b]: evaluate f at every critical point inside and at both endpoints; the largest value is the global maximum, the smallest the global minimum (the extreme value theorem guarantees they exist for continuous f). Example: f(x) = x² − 6x on [0, 5]: critical point 3 gives −9; endpoints give 0 and −5. Max 0 (at 0), min −9 (at 3)." },
      { t: "def", x: "f is convex on an interval if f″ ≥ 0 there (chords lie above the graph); concave if f″ ≤ 0. For a convex function every local minimum is a global minimum, and a stationary point is the global minimiser. For strictly convex f the minimiser is unique. An inflection point is where f″ changes sign." },
      { t: "example", x: "f(x) = x⁴ − 6x²: f″ = 12x² − 12, zero at x = ±1 with a sign change, so both are inflection points; f is convex for |x| > 1 and concave on (−1, 1). f(x) = eˣ and f(x) = x ln x (x > 0) are convex everywhere; ln x is concave." }
    ]},
    { cue: "Gradient descent and Newton in 1-D", items: [
      { t: "formula", x: "Gradient descent: x_{k+1} = x_k − η f′(x_k). On f(x) = x², f′ = 2x, so x_{k+1} = (1 − 2η)x_k: converges for 0 < η < 1, oscillates with |1 − 2η| = 1 at η = 1, diverges for η > 1. Starting at x₀ = 4 with η = 0.25: x₁ = 2, x₂ = 1 (factor ½ each step)." },
      { t: "formula", x: "Newton's method for minimisation: x_{k+1} = x_k − f′(x_k)/f″(x_k) (it is root-finding applied to f′). For a quadratic f it lands on the exact minimiser in a single step from anywhere. On f(x) = x⁴ from x₀ = 1: f′ = 4x³, f″ = 12x², x₁ = 1 − 4/12 = 2/3." },
      { t: "trap", x: "Gradient descent only moves downhill locally; from the right of a local maximum it slides into the nearer minimum, not the global one. Newton's step heads towards any stationary point — including a maximum if f″ < 0 there." }
    ]},
    { cue: "Modelling word problems", items: [
      { t: "example", x: "Rectangle of perimeter 40 with maximal area: sides x and 20 − x, A = x(20 − x), A′ = 20 − 2x = 0 ⇒ x = 10: a 10 × 10 square, area 100. Fixed area 36 with minimal perimeter: P = 2(x + 36/x), P′ = 2 − 72/x² = 0 ⇒ x = 6, again a square." },
      { t: "example", x: "Open-top box from a 12 × 12 sheet, cutting squares of side x from the corners: V = x(12 − 2x)², V′ = (12 − 2x)(12 − 6x) = 0 ⇒ x = 2 (x = 6 gives zero volume). V(2) = 2·64 = 128." },
      { t: "example", x: "Minimise x ln x on x > 0: derivative ln x + 1 = 0 ⇒ x = e⁻¹ ≈ 0.368, minimum value −1/e ≈ −0.368; f″ = 1/x > 0 confirms a minimum." }
    ]}
  ],

  summary: "Critical point: f′(c) = 0 or undefined; interior extrema occur only there (Fermat), but not every critical point is an extremum (x³). Classify by the sign change of f′ or by f″(c): > 0 min, < 0 max, = 0 inconclusive. On a closed interval compare critical points with the endpoints. Convex (f″ ≥ 0): local min = global min, unique if strictly convex; inflection where f″ changes sign. Gradient descent x ← x − ηf′(x) converges on x² iff 0 < η < 1; Newton x ← x − f′/f″ solves quadratics in one step but heads to any stationary point. Word problems: objective, constraint, differentiate, check endpoints.",

  examples: [
    { q: "Find and classify the critical points of f(x) = 2x³ − 3x² − 12x + 1.",
      a: "f′ = 6x² − 6x − 12 = 6(x − 2)(x + 1), zero at x = 2 and x = −1. f″ = 12x − 6: f″(2) = 18 > 0 ⇒ local minimum f(2) = 16 − 12 − 24 + 1 = −19; f″(−1) = −18 < 0 ⇒ local maximum f(−1) = −2 − 3 + 12 + 1 = 8." },
    { q: "Run two gradient-descent steps on f(x) = (x − 1)² from x₀ = 5 with η = 0.3.",
      a: "f′(x) = 2(x − 1), so x_{k+1} = x_k − 0.6(x_k − 1), i.e. the error shrinks by a factor 0.4. x₁ = 5 − 0.6·4 = 2.6; x₂ = 2.6 − 0.6·1.6 = 1.64." },
    { q: "Find the global maximum and minimum of f(x) = x³ − 3x on [−2, 3].",
      a: "f′ = 3x² − 3 = 0 at x = ±1. Values: f(−2) = −2, f(−1) = 2, f(1) = −2, f(3) = 18. Global max 18 at x = 3 (endpoint); global min −2, attained at both x = −2 and x = 1." }
  ],

  videos: [
    { title: "3Blue1Brown, Essence of Calculus — Chapter 3 (derivative formulas) and the optimisation intuition in Chapter 10", url: "https://3blue1brown.com/topics/calculus", note: "Why f′ = 0 at peaks and valleys, visually." },
    { title: "MIT OCW 18.01SC — Unit 2: Applications of differentiation (max/min, curve sketching, Newton's method)", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", note: "Problem sets with closed-interval and word problems." },
    { title: "NPTEL GATE topic map — Calculus & Optimization lectures", url: "https://gate.nptel.ac.in/", note: "Official NPTEL mapping for maxima/minima and single-variable optimisation." }
  ],

  flashcards: [
    { f: "Critical point", b: "interior point with f′(c) = 0 or f′(c) undefined" },
    { f: "Fermat's theorem", b: "a local extremum at an interior differentiable point has f′(c) = 0 (converse false: x³)" },
    { f: "Second-derivative test", b: "f′(c) = 0 and f″(c) > 0 ⇒ min; < 0 ⇒ max; = 0 ⇒ inconclusive" },
    { f: "First-derivative test", b: "f′ changes − to + ⇒ min; + to − ⇒ max" },
    { f: "Global extrema on [a, b]", b: "compare f at interior critical points and at both endpoints" },
    { f: "Convex function", b: "f″ ≥ 0; chords above graph; local min is global; strictly convex ⇒ unique minimiser" },
    { f: "Inflection point", b: "where f″ changes sign" },
    { f: "Gradient descent step (1-D)", b: "x ← x − η f′(x)" },
    { f: "Newton's step for minimisation", b: "x ← x − f′(x)/f″(x); exact in one step on a quadratic" },
    { f: "GD on x²: convergence condition", b: "0 < η < 1 (factor 1 − 2η per step)" },
    { f: "Fixed perimeter rectangle of max area", b: "a square" },
    { f: "Extreme value theorem", b: "continuous on a closed bounded interval ⇒ global max and min exist" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s3t03-L1-1", level: 1, type: "nat", marks: 1, q: "The critical point of f(x) = x² − 8x + 3 is at x = ______.", answer: 4, tol: 0.001,
      why: "f′ = 2x − 8 = 0 ⇒ x = 4." },
    { id: "s3t03-L1-2", level: 1, type: "mcq", marks: 1, q: "At a point c with f′(c) = 0 and f″(c) < 0, f has", options: ["a local maximum", "a local minimum", "an inflection point", "no conclusion possible"], answer: 0,
      why: "Concave down at a stationary point ⇒ local maximum." },
    { id: "s3t03-L1-3", level: 1, type: "nat", marks: 1, q: "The minimum value of f(x) = x² + 2x + 7 is ______.", answer: 6, tol: 0.001,
      why: "Vertex at x = −1: f(−1) = 1 − 2 + 7 = 6." },
    { id: "s3t03-L1-4", level: 1, type: "mcq", marks: 1, q: "f(x) = x³ has f′(0) = 0. At x = 0, f has", options: ["a global minimum", "a local maximum", "neither a maximum nor a minimum", "a local minimum"], answer: 2,
      why: "f′ = 3x² ≥ 0 does not change sign: horizontal inflection." },
    { id: "s3t03-L1-5", level: 1, type: "mcq", marks: 1, q: "A function with f″(x) > 0 for all x is", options: ["periodic", "concave", "decreasing", "convex"], answer: 3,
      why: "Positive second derivative means the graph curves upward." },

    // ---------- Level 2 (6) ----------
    { id: "s3t03-L2-1", level: 2, type: "nat", marks: 1, q: "f(x) = x³ − 27x. The local minimum occurs at x = ______.", answer: 3, tol: 0.001,
      why: "f′ = 3x² − 27 = 0 ⇒ x = ±3; f″ = 6x > 0 at x = 3." },
    { id: "s3t03-L2-2", level: 2, type: "nat", marks: 1, q: "The maximum value of f(x) = x² − 4x on the interval [0, 6] is ______.", answer: 12, tol: 0.001,
      why: "Critical point x = 2 gives −4 (a minimum); endpoints give f(0) = 0 and f(6) = 12." },
    { id: "s3t03-L2-3", level: 2, type: "mcq", marks: 1, q: "One step of gradient descent with learning rate η on f is", options: ["x ← x − η f(x)", "x ← x − η f′(x)", "x ← x − f′(x)/f″(x)", "x ← x + η f′(x)"], answer: 1,
      why: "Move against the gradient, scaled by η." },
    { id: "s3t03-L2-4", level: 2, type: "nat", marks: 1, q: "Gradient descent on f(x) = x² starts at x₀ = 10 with η = 0.1. x₁ = ______.", answer: 8, tol: 0.001,
      why: "f′(10) = 20; x₁ = 10 − 0.1·20 = 8." },
    { id: "s3t03-L2-5", level: 2, type: "mcq", marks: 1, q: "To find the global minimum of a continuous f on [a, b], one must compare f at", options: ["the inflection points", "the interior critical points and the two endpoints", "the interior critical points only", "the endpoints only"], answer: 1,
      why: "An endpoint can beat every interior critical point." },
    { id: "s3t03-L2-6", level: 2, type: "msq", marks: 2, q: "Which functions are convex on their whole domain (x > 0 where needed)?", options: ["eˣ", "ln x", "x⁴", "−x²"], answer: [0, 2],
      why: "eˣ and x⁴ have f″ ≥ 0; ln x has f″ = −1/x² < 0 and −x² has f″ = −2." },

    // ---------- Level 3 (6) ----------
    { id: "s3t03-L3-1", level: 3, type: "nat", marks: 2, q: "f(x) = x³ − 6x² + 9x + 2. The local maximum value of f is ______.", answer: 6, tol: 0.001,
      why: "f′ = 3x² − 12x + 9 = 3(x − 1)(x − 3); f″ = 6x − 12 < 0 at x = 1, so the local max is f(1) = 1 − 6 + 9 + 2 = 6 (x = 3 is the local min, value 2)." },
    { id: "s3t03-L3-2", level: 3, type: "nat", marks: 2, q: "A rectangle has perimeter 60. Its maximum possible area is ______.", answer: 225, tol: 0.01,
      why: "Sides x and 30 − x; A = x(30 − x) is maximal at x = 15: 15² = 225." },
    { id: "s3t03-L3-3", level: 3, type: "nat", marks: 2, q: "Gradient descent on f(x) = (x − 3)² starts at x₀ = 0 with η = 0.1. x₂ = ______. (2 decimal places)", answer: 1.08, tol: 0.01,
      why: "f′ = 2(x − 3). x₁ = 0 − 0.1·(−6) = 0.6; x₂ = 0.6 − 0.1·(−4.8) = 1.08." },
    { id: "s3t03-L3-4", level: 3, type: "mcq", marks: 1, q: "f(x) = −x⁶ has f′(0) = f″(0) = 0. The second-derivative test is inconclusive at 0, and in fact f has", options: ["a local minimum at 0", "an inflection point at 0", "no critical point at 0", "a local (and global) maximum at 0"], answer: 3,
      why: "−x⁶ ≤ 0 with equality only at 0, so 0 is the global maximum even though f″(0) = 0." },
    { id: "s3t03-L3-5", level: 3, type: "nat", marks: 2, q: "f(x) = x³ − 3x² + 4. The inflection point is at x = ______.", answer: 1, tol: 0.001,
      why: "f″ = 6x − 6 = 0 at x = 1, and f″ changes sign there." },
    { id: "s3t03-L3-6", level: 3, type: "msq", marks: 2, q: "f(x) = |x − 2|. Which statements are TRUE?", options: ["f has a global minimum at x = 2", "f′(2) does not exist", "x = 2 is a critical point of f", "f″(2) > 0"], answer: [0, 1, 2],
      why: "The V-shape has its minimum at the corner, where the derivative (and so the second derivative) does not exist; such a point still counts as critical." },

    // ---------- Level 4 (6) ----------
    { id: "s3t03-L4-1", level: 4, type: "nat", marks: 2, q: "Newton's method is applied to minimise f(x) = x⁴ − 8x starting at x₀ = 2. x₁ = ______. (3 decimal places)", answer: 1.5, tol: 0.003,
      why: "f′ = 4x³ − 8 = 24 at x = 2, f″ = 12x² = 48; x₁ = 2 − 24/48 = 1.5." },
    { id: "s3t03-L4-2", level: 4, type: "nat", marks: 2, q: "An open-top box is made from a 20 × 20 sheet by cutting equal squares of side x from the corners and folding. The volume is maximised at x = ______. (3 decimal places)", answer: 3.333, tol: 0.005,
      why: "V = x(20 − 2x)²; V′ = (20 − 2x)(20 − 6x) = 0 ⇒ x = 10/3 (x = 10 gives V = 0)." },
    { id: "s3t03-L4-3", level: 4, type: "mcq", marks: 2, q: "Gradient descent is run on f(x) = x² with learning rate η = 1.2. Starting from x₀ ≠ 0, the iterates", options: ["converge to 0 while alternating in sign", "converge to 0 monotonically", "diverge, alternating in sign", "stay at x₀"], answer: 2,
      why: "x_{k+1} = (1 − 2η)x_k = −1.4 x_k: |factor| > 1 with a sign flip." },
    { id: "s3t03-L4-4", level: 4, type: "nat", marks: 2, q: "f(x) = x + 4/x on x > 0. The minimum value of f is ______.", answer: 4, tol: 0.001,
      why: "f′ = 1 − 4/x² = 0 ⇒ x = 2; f(2) = 2 + 2 = 4; f″ = 8/x³ > 0." },
    { id: "s3t03-L4-5", level: 4, type: "nat", marks: 2, q: "The global minimum of f(x) = x³ − 6x² on [−3, 5] is ______.", answer: -81, tol: 0.001,
      why: "f′ = 3x² − 12x = 0 at x = 0 (value 0) and x = 4 (value −32); endpoints f(−3) = −81, f(5) = −25. The endpoint wins." },
    { id: "s3t03-L4-6", level: 4, type: "msq", marks: 2, q: "f is strictly convex and differentiable on ℝ with f′(5) = 0. Which statements are TRUE?", options: ["x = 5 is the unique global minimiser of f", "f′(x) < 0 for all x < 5", "f has a local maximum somewhere", "f″(x) ≤ 0 for all x"], answer: [0, 1],
      why: "Strict convexity makes f′ strictly increasing, so f′ < 0 left of 5, > 0 right of it; the only stationary point is the unique global minimum and there is no maximum." },

    // ---------- Level 5 boss (7) ----------
    { id: "s3t03-L5-1", level: 5, type: "nat", marks: 1, q: "f(x) = 2x² − 12x + 1. The value of x at which f attains its minimum is ______.", answer: 3, tol: 0.001,
      why: "f′ = 4x − 12 = 0 ⇒ x = 3." },
    { id: "s3t03-L5-2", level: 5, type: "mcq", marks: 1, q: "f(x) = 2x². For which learning rates η does gradient descent converge to 0 from any starting point?", options: ["0 < η < 1/2", "any η > 0", "0 < η < 1", "0 < η < 2"], answer: 0,
      why: "f′ = 4x, so x ← (1 − 4η)x; need |1 − 4η| < 1, i.e. 0 < η < 1/2." },
    { id: "s3t03-L5-3", level: 5, type: "nat", marks: 2, q: "f(x) = x³ − 48x + 7. The local minimum value of f is ______.", answer: -121, tol: 0.001,
      why: "f′ = 3x² − 48 = 0 at ±4; f″ = 6x > 0 at x = 4: f(4) = 64 − 192 + 7 = −121." },
    { id: "s3t03-L5-4", level: 5, type: "nat", marks: 2, q: "Gradient descent on f(x) = x² + 2x starts at x₀ = 3 with η = 0.25. x₂ = ______. (3 decimal places)", answer: 0, tol: 0.002,
      why: "f′ = 2x + 2; the map is x ← x − 0.25(2x + 2) = 0.5x − 0.5. x₁ = 1, x₂ = 0." },
    { id: "s3t03-L5-5", level: 5, type: "nat", marks: 2, q: "Newton's method is used to minimise f(x) = x² − 6x + 1 starting at x₀ = 10. x₁ = ______.", answer: 3, tol: 0.001,
      why: "A quadratic: Newton lands on the minimiser in one step. f′ = 2x − 6 = 14, f″ = 2; x₁ = 10 − 14/2 = 3." },
    { id: "s3t03-L5-6", level: 5, type: "nat", marks: 2, q: "A rectangle of area 64 has a minimum possible perimeter of ______.", answer: 32, tol: 0.01,
      why: "P = 2(x + 64/x); P′ = 2 − 128/x² = 0 ⇒ x = 8, an 8 × 8 square with perimeter 32." },
    { id: "s3t03-L5-7", level: 5, type: "msq", marks: 2, q: "f(x) = x⁴ − 4x³. Which statements are TRUE?", options: ["x = 3 is a local minimum", "x = 0 is a critical point but not an extremum", "f has an inflection point at x = 2", "f has a local maximum at x = 0"], answer: [0, 1, 2],
      why: "f′ = 4x²(x − 3): zero at 0 and 3; f′ does not change sign at 0 (no extremum), changes − to + at 3 (minimum). f″ = 12x² − 24x = 12x(x − 2) changes sign at 0 and 2, so 2 is an inflection point." }
  ]
};

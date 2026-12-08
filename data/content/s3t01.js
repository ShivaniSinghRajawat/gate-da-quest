// Topic pack: s3t01 Limits, continuity and differentiability  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s3t01"] = {
  id: "s3t01",
  title: "Limits, continuity and differentiability",
  whyItMatters: "Calculus carries only a few marks in GATE DA, but they are quick marks: a standard limit, a piecewise-continuity parameter, or a 'continuous but not differentiable' trap. These ideas also underpin gradient descent and loss-function smoothness in the ML section.",

  surveyQuestions: [
    "What does lim f(x) = L mean, and when does a two-sided limit fail to exist?",
    "Which standard limits (sin x/x, (eˣ − 1)/x, (1 − cos x)/x², (1 + 1/n)ⁿ) must I know by heart?",
    "What is the exact condition for continuity at a point, and what kinds of discontinuity are there?",
    "Why does differentiability imply continuity but not the other way round?",
    "How do I choose parameters so a piecewise function is continuous and differentiable at the join?"
  ],

  mindmap: {
    label: "Limits, continuity, differentiability",
    children: [
      { label: "Limits", children: [
        { label: "lim exists ⇔ left = right limit" },
        { label: "sin x/x → 1, (eˣ−1)/x → 1, (1−cos x)/x² → 1/2" },
        { label: "(1 + a/n)ⁿ → eᵃ;  x·e⁻ˣ → 0" },
        { label: "0/0: factor, rationalise, L'Hôpital, series" },
        { label: "squeeze: x·sin(1/x) → 0" },
        { label: "∞/∞: leading terms" }
      ]},
      { label: "Continuity at a", children: [
        { label: "lim_{x→a} f(x) = f(a)" },
        { label: "removable: limit exists ≠ value / undefined" },
        { label: "jump: left ≠ right" },
        { label: "infinite: unbounded" },
        { label: "polynomials, eˣ, sin, |x| continuous everywhere" }
      ]},
      { label: "Differentiability", children: [
        { label: "f′(a) = lim (f(a+h) − f(a))/h" },
        { label: "differentiable ⇒ continuous" },
        { label: "continuous ⇏ differentiable: |x|, x^(1/3), x^(2/3) at 0" },
        { label: "piecewise: match values AND slopes" },
        { label: "x²sin(1/x): differentiable at 0, f′ not continuous" }
      ]},
      { label: "Theorems", children: [
        { label: "IVT: continuous on [a,b] takes every value between" },
        { label: "MVT: f′(c) = (f(b)−f(a))/(b−a)" },
        { label: "Rolle: f(a) = f(b) ⇒ f′(c) = 0" }
      ]}
    ]
  },

  notes: [
    { cue: "Limits", items: [
      { t: "def", x: "lim_{x→a} f(x) = L means f(x) gets arbitrarily close to L as x approaches a from either side; the value f(a) is irrelevant. The two-sided limit exists iff the left and right limits exist and agree. lim_{x→0} 1/x does not exist (the sides go to ∓∞); lim_{x→0} |x|/x does not exist (−1 vs +1)." },
      { t: "formula", x: "Standard limits: sin x/x → 1, tan x/x → 1, (1 − cos x)/x² → 1/2, (eˣ − 1)/x → 1, ln(1 + x)/x → 1 (all as x → 0); (1 + a/n)ⁿ → eᵃ; xᵏe⁻ˣ → 0 and ln x/x → 0 as x → ∞. Scaled versions follow: sin(2x)/sin(7x) → 2/7, (e^(3x) − 1)/x → 3." },
      { t: "formula", x: "Tools for 0/0: factor and cancel ((x² − 4)/(x − 2) → 4 at x = 2), rationalise ((√(1 + 4x) − 1)/x → 2; (√x − 3)/(x − 9) → 1/6), L'Hôpital (differentiate top and bottom), or Taylor series ((sin x − x)/x³ → −1/6; (eˣ − 1 − x − x²/2)/x³ → 1/6). For ∞/∞ compare leading terms: (5x² + 1)/(2x² − 7) → 5/2; √(x² + 4x) − x → 2 after multiplying by the conjugate." },
      { t: "trap", x: "Squeeze theorem: |x·sin(1/x)| ≤ |x| → 0, so the limit is 0 even though sin(1/x) itself has no limit at 0." }
    ]},
    { cue: "Continuity", items: [
      { t: "def", x: "f is continuous at a iff lim_{x→a} f(x) exists AND equals f(a). Three failure modes: removable (limit exists but f(a) is different or undefined, e.g. (x² − 4)/(x − 2) at 2), jump (left and right limits differ, e.g. ⌊x⌋ at integers), infinite (e.g. 1/x at 0)." },
      { t: "example", x: "Piecewise: f(x) = x² + 3 for x < 2 and f(x) = ax for x ≥ 2 is continuous at 2 iff 7 = 2a, i.e. a = 3.5. Polynomials, eˣ, sin, cos, |x| and x^(1/3) are continuous on all of R; 1/x and ⌊x⌋ are not." },
      { t: "formula", x: "Intermediate value theorem: a continuous f on [a, b] takes every value between f(a) and f(b); in particular a sign change guarantees a root." }
    ]},
    { cue: "Differentiability", items: [
      { t: "def", x: "f′(a) = lim_{h→0} (f(a + h) − f(a))/h, when the limit exists (same value from both sides). Differentiable at a ⇒ continuous at a. The converse fails: |x| at 0 (slopes −1 and +1), x^(1/3) at 0 (vertical tangent, infinite slope), x^(2/3) at 0 (a cusp)." },
      { t: "example", x: "Piecewise join at x = c: continuity needs the two values to agree; differentiability additionally needs the two one-sided derivatives to agree. f(x) = x² (x ≤ 2), 4x − 4 (x > 2): values 4 = 4 and slopes 4 = 4, so differentiable at 2 with f′(2) = 4. f(x) = ax + b (x < 0), x² + 3x + 2 (x ≥ 0): b = 2 for continuity and a = 3 for differentiability." },
      { t: "trap", x: "f(x) = x²sin(1/x) (f(0) = 0) is differentiable at 0 (|f(h)/h| ≤ |h| → 0) yet f′ is not continuous at 0: differentiable does not imply continuously differentiable." },
      { t: "formula", x: "Mean value theorem: f continuous on [a, b] and differentiable on (a, b) ⇒ some c in (a, b) has f′(c) = (f(b) − f(a))/(b − a). Rolle is the case f(a) = f(b) ⇒ f′(c) = 0." }
    ]}
  ],

  summary: "A limit exists iff both one-sided limits agree; the value at the point is irrelevant. Memorise sin x/x → 1, (eˣ − 1)/x → 1, (1 − cos x)/x² → 1/2, (1 + a/n)ⁿ → eᵃ; resolve 0/0 by factoring, rationalising, L'Hôpital or series; use leading terms for ∞/∞ and the squeeze theorem for bounded oscillations. Continuous at a ⇔ limit = f(a); discontinuities are removable, jump or infinite. Differentiable ⇒ continuous, not conversely (|x|, x^(1/3) at 0). For piecewise joins match values for continuity and slopes for differentiability. IVT gives roots from sign changes; MVT gives f′(c) = average slope.",

  examples: [
    { q: "Evaluate lim_{x→0} (√(1 + 2x) − 1)/x.",
      a: "Multiply by the conjugate: (1 + 2x − 1)/(x(√(1 + 2x) + 1)) = 2/(√(1 + 2x) + 1) → 2/2 = 1. (L'Hôpital: derivative of the top is 1/√(1 + 2x) → 1.)" },
    { q: "Find a and b so that f(x) = ax + b for x < 2 and f(x) = x² for x ≥ 2 is differentiable at x = 2.",
      a: "Continuity: 2a + b = 4. Slopes: a = 2x at 2 = 4. So a = 4, b = −4." },
    { q: "Is g(x) = |x − 3| continuous and differentiable at x = 3?",
      a: "Continuous: both pieces give 0 at 3. Not differentiable: the left slope is −1 and the right slope is +1. Elsewhere g′ = −1 for x < 3 and +1 for x > 3." }
  ],

  videos: [
    { title: "3Blue1Brown, Essence of Calculus — Chapters 1–2 (the paradox of the derivative) and Chapter 7 (limits, L'Hôpital's rule, epsilon-delta)", url: "https://3blue1brown.com/topics/calculus", note: "Chapter 7 is the limits video; ~15 minutes." },
    { title: "MIT OCW 18.01SC Single Variable Calculus — Unit 1: derivatives, limits and continuity", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", note: "Session 1–5 of Unit 1 cover rates of change, limits and continuity with worked problems." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'limit, continuity and differentiability'." }
  ],

  flashcards: [
    { f: "sin x / x and (1 − cos x)/x² as x → 0", b: "1 and 1/2" },
    { f: "(eˣ − 1)/x and ln(1 + x)/x as x → 0", b: "1 and 1" },
    { f: "(1 + a/n)ⁿ as n → ∞", b: "eᵃ" },
    { f: "lim_{x→∞} xᵏ e⁻ˣ", b: "0 (exponential beats any power)" },
    { f: "When does lim_{x→a} f(x) exist?", b: "when left and right limits exist and are equal" },
    { f: "Continuity at a", b: "lim_{x→a} f(x) = f(a)" },
    { f: "Removable vs jump discontinuity", b: "limit exists but ≠ f(a) / left ≠ right limit" },
    { f: "Differentiable ⇒ ?  Continuous ⇒ ?", b: "differentiable ⇒ continuous; continuous ⇏ differentiable (|x| at 0)" },
    { f: "Piecewise join: conditions for differentiability", b: "values agree AND one-sided derivatives agree" },
    { f: "x·sin(1/x) as x → 0", b: "0 by the squeeze theorem" },
    { f: "Mean value theorem", b: "f′(c) = (f(b) − f(a))/(b − a) for some c in (a, b)" },
    { f: "Intermediate value theorem", b: "continuous on [a,b] ⇒ every value between f(a), f(b) is attained" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s3t01-L1-1", level: 1, type: "mcq", marks: 1, q: "lim_{x→0} (sin x)/x equals", options: ["0", "∞", "does not exist", "1"], answer: 3,
      why: "The standard limit; sin x ≈ x near 0." },
    { id: "s3t01-L1-2", level: 1, type: "nat", marks: 1, q: "lim_{x→3} (x² − 9)/(x − 3) = ______.", answer: 6, tol: 0.001,
      why: "Factor: (x − 3)(x + 3)/(x − 3) = x + 3 → 6." },
    { id: "s3t01-L1-3", level: 1, type: "mcq", marks: 1, q: "f is continuous at x = a means", options: ["f is bounded near a", "f(a) is defined", "lim_{x→a} f(x) = f(a)", "f′(a) exists"], answer: 2,
      why: "The limit must exist and equal the function value." },
    { id: "s3t01-L1-4", level: 1, type: "mcq", marks: 1, q: "At x = 0, the function f(x) = |x| is", options: ["continuous but not differentiable", "both continuous and differentiable", "differentiable but not continuous", "neither continuous nor differentiable"], answer: 0,
      why: "The one-sided slopes are −1 and +1; the function value matches its limit." },
    { id: "s3t01-L1-5", level: 1, type: "nat", marks: 1, q: "f(x) = x³. f′(2) = ______.", answer: 12, tol: 0.001,
      why: "f′(x) = 3x²; 3 × 4 = 12." },

    // ---------- Level 2 (6) ----------
    { id: "s3t01-L2-1", level: 2, type: "nat", marks: 1, q: "lim_{x→∞} (3x² + 1)/(x² − 5) = ______.", answer: 3, tol: 0.001,
      why: "Divide by x²: (3 + 1/x²)/(1 − 5/x²) → 3." },
    { id: "s3t01-L2-2", level: 2, type: "mcq", marks: 1, q: "lim_{x→0} (1 − cos x)/x² equals", options: ["2", "1/2", "1", "0"], answer: 1,
      why: "cos x ≈ 1 − x²/2, so the ratio → 1/2 (or L'Hôpital twice)." },
    { id: "s3t01-L2-3", level: 2, type: "nat", marks: 1, q: "f(x) = x² + 1 for x < 1 and f(x) = ax for x ≥ 1. f is continuous at x = 1 when a = ______.", answer: 2, tol: 0.001,
      why: "Left value 1 + 1 = 2 must equal a·1." },
    { id: "s3t01-L2-4", level: 2, type: "mcq", marks: 1, q: "lim_{x→2} 1/(x − 2)", options: ["equals 1", "does not exist", "equals +∞", "equals 0"], answer: 1,
      why: "From the right 1/(x − 2) → +∞, from the left → −∞: the one-sided limits disagree, so the limit does not exist." },
    { id: "s3t01-L2-5", level: 2, type: "nat", marks: 1, q: "lim_{x→0} (e^(2x) − 1)/x = ______.", answer: 2, tol: 0.001,
      why: "(e^(2x) − 1)/(2x) → 1, times 2." },
    { id: "s3t01-L2-6", level: 2, type: "msq", marks: 2, q: "Which functions are continuous at every real x?", options: ["|x|", "1/x", "eˣ", "⌊x⌋ (floor)"], answer: [0, 2],
      why: "1/x is undefined at 0 and the floor function jumps at every integer." },

    // ---------- Level 3 (6) ----------
    { id: "s3t01-L3-1", level: 3, type: "nat", marks: 2, q: "lim_{x→0} sin(3x)/sin(5x) = ______.", answer: 0.6, tol: 0.002,
      why: "(sin 3x/3x)·(5x/sin 5x)·(3/5) → 3/5." },
    { id: "s3t01-L3-2", level: 3, type: "mcq", marks: 1, q: "At x = 1, f(x) = (x² − 1)/(x − 1) has", options: ["a jump discontinuity", "no discontinuity", "an infinite discontinuity", "a removable discontinuity"], answer: 3,
      why: "f(x) = x + 1 for x ≠ 1, so the limit 2 exists but f(1) is undefined." },
    { id: "s3t01-L3-3", level: 3, type: "nat", marks: 2, q: "f(x) = x² for x ≤ 1 and f(x) = 2x − 1 for x > 1. f′(1) = ______.", answer: 2, tol: 0.001,
      why: "Values: 1 = 1 (continuous). Slopes: 2x = 2 on the left, 2 on the right: differentiable with f′(1) = 2." },
    { id: "s3t01-L3-4", level: 3, type: "mcq", marks: 1, q: "lim_{x→∞} x·e^(−x) equals", options: ["e", "∞", "0", "1"], answer: 2,
      why: "Exponential decay beats polynomial growth (L'Hôpital on x/eˣ gives 1/eˣ → 0)." },
    { id: "s3t01-L3-5", level: 3, type: "nat", marks: 2, q: "lim_{n→∞} (1 + 2/n)ⁿ = ______. (2 decimal places)", answer: 7.39, tol: 0.02,
      why: "(1 + a/n)ⁿ → eᵃ with a = 2: e² ≈ 7.389." },
    { id: "s3t01-L3-6", level: 3, type: "msq", marks: 2, q: "f(x) = |x − 2|. Which statements are TRUE?", options: ["f is continuous at x = 2", "f is differentiable at x = 2", "f′(3) = 1", "f′(0) = −1"], answer: [0, 2, 3],
      why: "A corner at 2: continuous, slopes ±1 on the two sides, no derivative at the corner itself." },

    // ---------- Level 4 (6) ----------
    { id: "s3t01-L4-1", level: 4, type: "nat", marks: 2, q: "lim_{x→0} (√(1 + x) − 1)/x = ______.", answer: 0.5, tol: 0.002,
      why: "Rationalise: x/(x(√(1 + x) + 1)) → 1/2." },
    { id: "s3t01-L4-2", level: 4, type: "mcq", marks: 2, q: "f(x) = x²·cos(1/x) for x ≠ 0 and f(0) = 0. At x = 0, f is", options: ["differentiable, with f′(0) = 0", "undefined", "not continuous", "continuous but not differentiable"], answer: 0,
      why: "|f(h)/h| = |h·cos(1/h)| ≤ |h| → 0, so f′(0) = 0 exists (even though f′ is not continuous at 0)." },
    { id: "s3t01-L4-3", level: 4, type: "nat", marks: 2, q: "lim_{x→0} (tan x − x)/x³ = ______. (3 decimal places)", answer: 0.333, tol: 0.003,
      why: "tan x = x + x³/3 + …, so the ratio → 1/3." },
    { id: "s3t01-L4-4", level: 4, type: "mcq", marks: 1, q: "Which theorem guarantees a point c in (a, b) with f′(c) = (f(b) − f(a))/(b − a) for f continuous on [a, b] and differentiable on (a, b)?", options: ["Intermediate value theorem", "Fundamental theorem of calculus", "Squeeze theorem", "Mean value theorem"], answer: 3,
      why: "That is the statement of the mean value theorem; Rolle's theorem is its f(a) = f(b) case." },
    { id: "s3t01-L4-5", level: 4, type: "nat", marks: 2, q: "f(x) = x·|x|. f′(0) = ______.", answer: 0, tol: 0.001,
      why: "f = x² for x ≥ 0 and −x² for x < 0; both have derivative 0 at 0, so f is differentiable there." },
    { id: "s3t01-L4-6", level: 4, type: "msq", marks: 2, q: "Which limits exist and are finite?", options: ["lim_{x→0} x·cos(1/x)", "lim_{x→0} sin(1/x)", "lim_{x→0} (x² − x)/|x|", "lim_{x→∞} (2x + 1)/(x + 3)"], answer: [0, 3],
      why: "x·cos(1/x) is squeezed between ±|x| → 0; sin(1/x) oscillates; (x² − x)/|x| = (x − 1)·sign(x) has one-sided limits −1 and +1; the rational limit is 2." },

    // ---------- Level 5 boss (7) ----------
    { id: "s3t01-L5-1", level: 5, type: "mcq", marks: 1, q: "lim_{x→0} (eˣ − 1 − x)/x² equals", options: ["1/2", "1", "2", "0"], answer: 0,
      why: "eˣ = 1 + x + x²/2 + …, so the ratio → 1/2." },
    { id: "s3t01-L5-2", level: 5, type: "nat", marks: 1, q: "lim_{x→4} (√x − 2)/(x − 4) = ______.", answer: 0.25, tol: 0.002,
      why: "x − 4 = (√x − 2)(√x + 2), so the ratio is 1/(√x + 2) → 1/4." },
    { id: "s3t01-L5-3", level: 5, type: "nat", marks: 2, q: "f(x) = ax + b for x < 0 and f(x) = x² + 1 for x ≥ 0. If f is differentiable at x = 0, then a + b = ______.", answer: 1, tol: 0.001,
      why: "Continuity: b = 1. Matching slopes: a = 2·0 = 0. a + b = 1." },
    { id: "s3t01-L5-4", level: 5, type: "mcq", marks: 2, q: "At x = 0, f(x) = √|x| is", options: ["differentiable with f′(0) = 1/3", "differentiable with f′(0) = 0", "continuous but not differentiable", "discontinuous"], answer: 2,
      why: "f is continuous at 0 (√|x| → 0), but f(h)/h = 1/√|h| → ∞, so no finite derivative exists (vertical tangent)." },
    { id: "s3t01-L5-5", level: 5, type: "nat", marks: 2, q: "lim_{x→∞} (√(x² + x) − x) = ______.", answer: 0.5, tol: 0.002,
      why: "Multiply by the conjugate: x/(√(x² + x) + x) = 1/(√(1 + 1/x) + 1) → 1/2." },
    { id: "s3t01-L5-6", level: 5, type: "mcq", marks: 1, q: "f is continuous on [0, 2] with f(0) = −1 and f(2) = 3. Then", options: ["f attains its maximum at 2", "f has a root in (0, 2)", "f is increasing on [0, 2]", "f′(c) = 2 for some c"], answer: 1,
      why: "Intermediate value theorem: a sign change forces a zero. The other claims need more than continuity." },
    { id: "s3t01-L5-7", level: 5, type: "msq", marks: 2, q: "f(x) = x if x is rational and f(x) = 0 if x is irrational. Which statements are TRUE?", options: ["f is continuous at x = 0", "f is continuous at x = 1", "f is differentiable at x = 0", "f is discontinuous at every x ≠ 0"], answer: [0, 3],
      why: "|f(x)| ≤ |x| → 0 gives continuity at 0. Near any x ≠ 0 the values x (rationals) and 0 (irrationals) both occur, so no limit. f(h)/h is 1 on rationals and 0 on irrationals, so no derivative at 0." }
  ]
};

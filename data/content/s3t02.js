// Topic pack: s3t02 Taylor series  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s3t02"] = {
  id: "s3t02",
  title: "Taylor series",
  whyItMatters: "Taylor series turn hard limits into polynomial arithmetic, give the second-order approximation that Newton's method and the Hessian in optimisation rely on, and explain why the sigmoid, exp and log behave as they do near 0. GATE asks for a coefficient, an approximation, or a limit via series.",

  surveyQuestions: [
    "What is the general Taylor coefficient, and how does it recover f⁽ⁿ⁾(a) from a known series?",
    "Which Maclaurin series must I know cold: eˣ, sin x, cos x, ln(1 + x), 1/(1 − x), (1 + x)ᵏ?",
    "What are the radii of convergence of those series?",
    "How does the Lagrange remainder bound the error of a truncated series?",
    "How do I use series to evaluate a 0/0 limit in one line?"
  ],

  mindmap: {
    label: "Taylor series",
    children: [
      { label: "Definition", children: [
        { label: "f(x) = Σ f⁽ⁿ⁾(a)/n! · (x−a)ⁿ" },
        { label: "Maclaurin: a = 0" },
        { label: "coefficient cₙ = f⁽ⁿ⁾(a)/n!  ⇒ f⁽ⁿ⁾(a) = n!·cₙ" },
        { label: "P₁ = tangent line; P₂ adds f″(a)(x−a)²/2" }
      ]},
      { label: "Standard series (about 0)", children: [
        { label: "eˣ = Σ xⁿ/n!  (all x)" },
        { label: "sin x = x − x³/6 + x⁵/120 − …" },
        { label: "cos x = 1 − x²/2 + x⁴/24 − …" },
        { label: "ln(1+x) = x − x²/2 + x³/3 − …  (|x| < 1, and x = 1)" },
        { label: "1/(1−x) = Σ xⁿ  (|x| < 1)" },
        { label: "(1+x)ᵏ = 1 + kx + k(k−1)x²/2 + …" },
        { label: "tan x = x + x³/3 + …" }
      ]},
      { label: "Uses", children: [
        { label: "limits: replace by leading terms" },
        { label: "approximation: e^0.2 ≈ 1 + 0.2 + 0.02" },
        { label: "derivatives at a from coefficients" },
        { label: "even/odd functions ⇒ even/odd powers only" }
      ]},
      { label: "Error", children: [
        { label: "Lagrange: Rₙ = f⁽ⁿ⁺¹⁾(ξ)(x−a)ⁿ⁺¹/(n+1)!" },
        { label: "alternating series: |error| ≤ first omitted term" },
        { label: "radius of convergence" }
      ]}
    ]
  },

  notes: [
    { cue: "Definition and coefficients", items: [
      { t: "def", x: "The Taylor series of f about a is Σ_{n≥0} f⁽ⁿ⁾(a)/n! · (x − a)ⁿ; about a = 0 it is the Maclaurin series. The degree-n Taylor polynomial Pₙ keeps the terms up to (x − a)ⁿ: P₁ is the tangent line, P₂ adds the curvature term f″(a)(x − a)²/2." },
      { t: "formula", x: "Reading derivatives off a series: if f(x) = Σ cₙ(x − a)ⁿ then f⁽ⁿ⁾(a) = n!·cₙ. Example: 1/(1 + x²) = 1 − x² + x⁴ − … has c₂ = −1, so f″(0) = 2!·(−1) = −2, and every odd derivative at 0 is 0." },
      { t: "example", x: "f(x) = x³ about a = 2: f(2) = 8, f′(2) = 12, f″(2) = 12, f‴(2) = 6, so x³ = 8 + 12(x − 2) + 6(x − 2)² + (x − 2)³ exactly (a polynomial is its own Taylor series). ln x about 1: (x − 1) − (x − 1)²/2 + (x − 1)³/3 − …" }
    ]},
    { cue: "Standard series", items: [
      { t: "formula", x: "eˣ = 1 + x + x²/2 + x³/6 + x⁴/24 + …  (all x).  sin x = x − x³/6 + x⁵/120 − …  cos x = 1 − x²/2 + x⁴/24 − …  (all x).  tan x = x + x³/3 + 2x⁵/15 + …" },
      { t: "formula", x: "ln(1 + x) = x − x²/2 + x³/3 − x⁴/4 + … (converges for −1 < x ≤ 1).  1/(1 − x) = 1 + x + x² + … (|x| < 1).  (1 + x)ᵏ = 1 + kx + k(k − 1)x²/2 + … ; in particular √(1 + x) = 1 + x/2 − x²/8 + …" },
      { t: "formula", x: "Substitute freely: e^(−x²) = 1 − x² + x⁴/2 − x⁶/6 + …; e^(3x) has x³-coefficient 3³/3! = 4.5; 1/(1 + x²) = 1 − x² + x⁴ − …; x/(1 − x) = x + x² + x³ + …" },
      { t: "trap", x: "Even functions (cos, e^(−x²), 1/(1 + x²)) have only even powers; odd functions (sin, tan, ln((1+x)/(1−x))) only odd powers. A missing power means a zero coefficient, e.g. the x²-coefficient of sin x is 0." }
    ]},
    { cue: "Limits and approximations", items: [
      { t: "formula", x: "For a 0/0 limit, expand numerator and denominator to the first non-vanishing order and divide. (sin x − x)/x³ → −1/6. (eˣ − e⁻ˣ − 2x)/x³ = (2x³/6)/x³ → 1/3. (1 − cos x)/(x sin x) → (x²/2)/x² = 1/2. (cos x − 1 + x²/2)/x⁴ → 1/24." },
      { t: "example", x: "Numerical use: e^(0.3) ≈ 1 + 0.3 + 0.045 = 1.345 (true 1.3499); ln(1.2) ≈ 0.2 − 0.02 = 0.18 (true 0.1823); √1.1 ≈ 1 + 0.05 − 0.00125 = 1.04875." },
      { t: "example", x: "Second-order model near a: f(a + h) ≈ f(a) + f′(a)h + f″(a)h²/2. With f(a) = 5, f′(a) = 0, f″(a) = 6 and h = 0.2: 5 + 0 + 3·0.04 = 5.12. This is exactly the quadratic model Newton's method minimises." }
    ]},
    { cue: "Error and convergence", items: [
      { t: "formula", x: "Lagrange remainder: f(x) − Pₙ(x) = f⁽ⁿ⁺¹⁾(ξ)(x − a)ⁿ⁺¹/(n + 1)! for some ξ between a and x. Bound it by the maximum of |f⁽ⁿ⁺¹⁾| on the interval. For eˣ on [0, 1] with Pₙ: |Rₙ| ≤ e/(n + 1)!; to get below 0.0001 you need (n + 1)! > 27183, i.e. n + 1 = 8, n = 7." },
      { t: "formula", x: "For an alternating series with decreasing terms, the error of a partial sum is at most the first omitted term: ln(1.1) by x − x²/2 has error ≤ 0.1³/3 ≈ 0.00033." },
      { t: "def", x: "Radius of convergence: eˣ, sin, cos converge for all x; ln(1 + x), 1/(1 − x), (1 + x)ᵏ (non-integer k) and 1/(1 + x²) have radius 1. At the boundary, ln(1 + x) converges at x = 1 (alternating harmonic) but not at x = −1 (harmonic)." }
    ]}
  ],

  summary: "Taylor: f(x) = Σ f⁽ⁿ⁾(a)(x − a)ⁿ/n!; the coefficient of (x − a)ⁿ is f⁽ⁿ⁾(a)/n!, so f⁽ⁿ⁾(a) = n!·cₙ; P₁ is the tangent line, P₂ adds f″(a)(x−a)²/2. Know eˣ = Σxⁿ/n!, sin x = x − x³/6 + x⁵/120, cos x = 1 − x²/2 + x⁴/24, ln(1+x) = x − x²/2 + x³/3 (−1 < x ≤ 1), 1/(1−x) = Σxⁿ (|x| < 1), (1+x)ᵏ = 1 + kx + k(k−1)x²/2, tan x = x + x³/3. Substitute to get e^(−x²), e^(kx), 1/(1+x²). Even/odd functions have even/odd powers only. Limits: expand to first non-zero order. Error: Lagrange remainder f⁽ⁿ⁺¹⁾(ξ)(x−a)ⁿ⁺¹/(n+1)!, or the first omitted term for alternating series.",

  examples: [
    { q: "Find the Maclaurin series of f(x) = e^(2x) up to x³ and hence f‴(0).",
      a: "Substitute 2x into eˣ: 1 + 2x + (2x)²/2 + (2x)³/6 = 1 + 2x + 2x² + (4/3)x³. The x³-coefficient is 4/3, so f‴(0) = 3!·(4/3) = 8 (check: f‴ = 8e^(2x))." },
    { q: "Use series to evaluate lim_{x→0} (x − sin x)/(x³).",
      a: "x − sin x = x − (x − x³/6 + …) = x³/6 − …, so the limit is 1/6." },
    { q: "How large must n be so that the degree-n Maclaurin polynomial of cos x has error below 10⁻⁴ at x = 1?",
      a: "The cos series is alternating with decreasing terms, so the error is at most the first omitted term. Terms: 1, 1/2, 1/24, 1/720 ≈ 0.00139, 1/40320 ≈ 0.0000248. Keeping through x⁶ (n = 6) leaves the x⁸ term 1/40320 < 10⁻⁴ as the bound; n = 4 would leave 1/720, too big." }
  ],

  videos: [
    { title: "3Blue1Brown, Essence of Calculus — Chapter 11 (Taylor series) and Chapter 10 (higher-order derivatives)", url: "https://3blue1brown.com/topics/calculus", note: "The clearest 20 minutes on why the coefficients are f⁽ⁿ⁾(a)/n!." },
    { title: "MIT OCW 18.01SC Single Variable Calculus — Unit 5: Taylor series, power series, error bounds", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", note: "Worked examples with the Lagrange remainder." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'Taylor series'." }
  ],

  flashcards: [
    { f: "Taylor coefficient of (x − a)ⁿ", b: "f⁽ⁿ⁾(a)/n!   (so f⁽ⁿ⁾(a) = n!·cₙ)" },
    { f: "eˣ series", b: "1 + x + x²/2 + x³/6 + x⁴/24 + … (all x)" },
    { f: "sin x and cos x series", b: "x − x³/6 + x⁵/120 − …;  1 − x²/2 + x⁴/24 − …" },
    { f: "ln(1 + x) series and where it converges", b: "x − x²/2 + x³/3 − … for −1 < x ≤ 1" },
    { f: "1/(1 − x) series", b: "1 + x + x² + … for |x| < 1" },
    { f: "(1 + x)ᵏ to second order", b: "1 + kx + k(k−1)x²/2" },
    { f: "tan x series start", b: "x + x³/3 + …" },
    { f: "First- and second-order Taylor polynomials", b: "tangent line f(a) + f′(a)(x−a);  plus f″(a)(x−a)²/2" },
    { f: "Even function ⇒ series has…", b: "only even powers (odd ⇒ only odd powers)" },
    { f: "Lagrange remainder", b: "f⁽ⁿ⁺¹⁾(ξ)(x − a)ⁿ⁺¹/(n + 1)!" },
    { f: "Error bound for an alternating series", b: "at most the first omitted term" },
    { f: "Limit trick with series", b: "expand to the first non-vanishing power and divide" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s3t02-L1-1", level: 1, type: "mcq", marks: 1, q: "The Maclaurin series of eˣ is", options: ["Σ xⁿ/n!", "Σ xⁿ", "Σ (−1)ⁿ xⁿ/n!", "Σ xⁿ/n"], answer: 0,
      why: "Every derivative of eˣ is 1 at 0, so the coefficients are 1/n!." },
    { id: "s3t02-L1-2", level: 1, type: "nat", marks: 1, q: "The coefficient of x² in the Maclaurin series of eˣ is ______.", answer: 0.5, tol: 0.001,
      why: "The x² coefficient of eˣ is 1/2! = 1/2 = 0.5." },
    { id: "s3t02-L1-3", level: 1, type: "mcq", marks: 1, q: "The coefficient of x³ in the Maclaurin series of sin x is", options: ["−1/3", "1/6", "−1/6", "0"], answer: 2,
      why: "sin x = x − x³/3! + …" },
    { id: "s3t02-L1-4", level: 1, type: "mcq", marks: 1, q: "The first-order Taylor polynomial of f about a is", options: ["f(a) + f″(a)(x − a)²/2", "f(a) + f′(a)(x − a), the tangent line", "f(x) − f(a)", "f′(a)(x − a)"], answer: 1,
      why: "Keeping terms through (x − a)¹ gives the tangent line." },
    { id: "s3t02-L1-5", level: 1, type: "nat", marks: 1, q: "f‴(a) = 12. The coefficient of (x − a)³ in the Taylor series of f about a is ______.", answer: 2, tol: 0.001,
      why: "f‴(a)/3! = 12/6 = 2." },

    // ---------- Level 2 (6) ----------
    { id: "s3t02-L2-1", level: 2, type: "nat", marks: 1, q: "Using ln(1 + x) ≈ x − x²/2, the approximate value of ln(1.1) is ______. (3 decimal places)", answer: 0.095, tol: 0.001,
      why: "0.1 − 0.005 = 0.095 (true value 0.0953)." },
    { id: "s3t02-L2-2", level: 2, type: "mcq", marks: 1, q: "The Maclaurin series of 1/(1 − x) is", options: ["Σ xⁿ, valid for all x", "Σ xⁿ/n!, valid for all x", "Σ (−1)ⁿ xⁿ, valid for |x| < 1", "Σ xⁿ, valid for |x| < 1"], answer: 3,
      why: "The geometric series; it diverges at |x| ≥ 1." },
    { id: "s3t02-L2-3", level: 2, type: "nat", marks: 1, q: "The coefficient of x⁴ in the Maclaurin series of cos x is ______. (4 decimal places)", answer: 0.0417, tol: 0.0005,
      why: "+1/4! = 1/24 ≈ 0.0417." },
    { id: "s3t02-L2-4", level: 2, type: "mcq", marks: 1, q: "The radius of convergence of the Maclaurin series of ln(1 + x) is", options: ["0", "1", "∞", "e"], answer: 1,
      why: "The series x − x²/2 + … converges for |x| < 1 (and at x = 1)." },
    { id: "s3t02-L2-5", level: 2, type: "nat", marks: 1, q: "Using the Maclaurin polynomial of eˣ up to x², e^(0.4) ≈ ______. (2 decimal places)", answer: 1.48, tol: 0.005,
      why: "1 + 0.4 + 0.16/2 = 1.48 (true value 1.4918)." },
    { id: "s3t02-L2-6", level: 2, type: "msq", marks: 2, q: "Which Maclaurin coefficients are correct?", options: ["x² in cos x: −1/2", "x in eˣ: 1", "x² in sin x: 1/2", "x³ in ln(1 + x): 1/3"], answer: [0, 1, 3],
      why: "sin x is odd, so its x² coefficient is 0." },

    // ---------- Level 3 (6) ----------
    { id: "s3t02-L3-1", level: 3, type: "nat", marks: 2, q: "f(x) = x³. In the Taylor series of f about a = 1, the coefficient of (x − 1)² is ______.", answer: 3, tol: 0.001,
      why: "f″(x) = 6x, f″(1) = 6, coefficient 6/2! = 3. (Check: (1 + h)³ = 1 + 3h + 3h² + h³.)" },
    { id: "s3t02-L3-2", level: 3, type: "mcq", marks: 2, q: "The second-order Maclaurin polynomial of (1 + x)^(1/3) is", options: ["1 + x/3 + x²/9", "1 + x/3 − x²/18", "1 + x/3 − 2x²/9", "1 + x/3 − x²/9"], answer: 3,
      why: "(1 + x)ᵏ with k = 1/3: k(k − 1)/2 = (1/3)(−2/3)/2 = −1/9." },
    { id: "s3t02-L3-3", level: 3, type: "nat", marks: 2, q: "Using series, lim_{x→0} (sin 2x − 2x)/x³ = ______. (4 decimal places)", answer: -1.3333, tol: 0.001,
      why: "sin 2x = 2x − (2x)³/6 + …, so sin 2x − 2x = −8x³/6 + …; the limit is −4/3." },
    { id: "s3t02-L3-4", level: 3, type: "nat", marks: 2, q: "eˣ is approximated by 1 + x + x²/2 on [0, 0.5]. Using the Lagrange remainder with e^(0.5) = 1.6487, the error bound is ______. (3 decimal places)", answer: 0.034, tol: 0.002,
      why: "|R₂| ≤ max|f‴|·x³/3! = 1.6487 × 0.125/6 ≈ 0.0343." },
    { id: "s3t02-L3-5", level: 3, type: "mcq", marks: 1, q: "The series Σ_{n≥0} (−1)ⁿ x^(2n)/(2n)! equals", options: ["cos x", "sin x", "cosh x", "eˣ"], answer: 0,
      why: "Even powers with alternating signs and (2n)! denominators: cos x." },
    { id: "s3t02-L3-6", level: 3, type: "msq", marks: 2, q: "For f(x) = e^(−2x²), which statements are TRUE?", options: ["Its Maclaurin series begins 1 − 2x² + 2x⁴ − …", "The coefficient of x⁴ is 2", "The coefficient of x³ is −4/3", "The series converges for every real x"], answer: [0, 1, 3],
      why: "Substitute −2x² into eˣ: 1 − 2x² + (4x⁴)/2 − (8x⁶)/6 + …; only even powers appear, so the x³ coefficient is 0 (−4/3 is the x⁶ coefficient); eˣ converges everywhere." },

    // ---------- Level 4 (6) ----------
    { id: "s3t02-L4-1", level: 4, type: "nat", marks: 2, q: "The coefficient of x³ in the Maclaurin series of e^(−2x) is ______. (3 decimal places)", answer: -1.333, tol: 0.003,
      why: "(−2x)³/3! = −8/6 = −4/3." },
    { id: "s3t02-L4-2", level: 4, type: "mcq", marks: 1, q: "The Taylor series of ln x about a = 2 begins", options: ["ln 2 + (x − 2) − (x − 2)²/2 + (x − 2)³/3 − …", "(x − 2) − (x − 2)²/2 + (x − 2)³/3 − …", "ln 2 + (x − 2)/2 − (x − 2)²/8 + (x − 2)³/24 − …", "ln 2 + (x − 2)/2 + (x − 2)²/8 + (x − 2)³/24 + …"], answer: 2,
      why: "f(2) = ln 2, f′(2) = 1/2, f″(2) = −1/4 → coefficient −1/8, f‴(2) = 2/8 = 1/4 → coefficient 1/24." },
    { id: "s3t02-L4-3", level: 4, type: "nat", marks: 2, q: "f(x) = 1/(1 − 2x). f‴(0) = ______.", answer: 48, tol: 0.001,
      why: "1/(1 − 2x) = Σ (2x)ⁿ, so the x³ coefficient is 8 and f‴(0) = 3!·8 = 48." },
    { id: "s3t02-L4-4", level: 4, type: "mcq", marks: 2, q: "Using series, lim_{x→0} (1 − cos 2x)/(x·sin x) equals", options: ["1/2", "4", "2", "1"], answer: 2,
      why: "1 − cos 2x ≈ (2x)²/2 = 2x²; x·sin x ≈ x²." },
    { id: "s3t02-L4-5", level: 4, type: "nat", marks: 2, q: "f(a) = 2, f′(a) = 0, f″(a) = 4. The second-order Taylor approximation gives f(a + 0.1) ≈ ______. (2 decimal places)", answer: 2.02, tol: 0.005,
      why: "2 + 0 + (4/2)(0.1)² = 2 + 0.02." },
    { id: "s3t02-L4-6", level: 4, type: "msq", marks: 2, q: "f(x) = 1/(1 + 4x²) = Σ (−4)ⁿ x^(2n). Which statements are TRUE?", options: ["The radius of convergence is 1/2", "f″(0) = −8", "f⁗(0) = 16", "The series converges at x = 1"], answer: [0, 1],
      why: "Geometric series in −4x²: converges for 4x² < 1, i.e. |x| < 1/2, so x = 1 is outside. c₂ = −4 ⇒ f″(0) = 2!·(−4) = −8; c₄ = 16 ⇒ f⁗(0) = 4!·16 = 384, not 16." },

    // ---------- Level 5 boss (7) ----------
    { id: "s3t02-L5-1", level: 5, type: "mcq", marks: 1, q: "The Maclaurin series of tan x begins", options: ["x − x³/6", "x + x³/3", "x − x³/3", "x + x³/6"], answer: 1,
      why: "tan x = x + x³/3 + 2x⁵/15 + …" },
    { id: "s3t02-L5-2", level: 5, type: "nat", marks: 1, q: "The coefficient of x⁵ in the Maclaurin series of sin x is ______. (4 decimal places)", answer: 0.0083, tol: 0.0003,
      why: "+1/5! = 1/120 ≈ 0.00833." },
    { id: "s3t02-L5-3", level: 5, type: "nat", marks: 2, q: "P₂ is the second-order Taylor polynomial of f(x) = 1/x about a = 2. P₂(2.2) = ______. (3 decimal places)", answer: 0.455, tol: 0.002,
      why: "f(2) = 1/2, f′(2) = −1/4, f″(2) = 2/8 = 1/4: P₂(x) = 0.5 − 0.25(x − 2) + 0.125(x − 2)². At h = 0.2: 0.5 − 0.05 + 0.005 = 0.455 (true 1/2.2 = 0.4545)." },
    { id: "s3t02-L5-4", level: 5, type: "mcq", marks: 2, q: "lim_{x→0} (eˣ + e^(−x) − 2 − x²)/x⁴ equals", options: ["1/12", "1/6", "1/24", "0"], answer: 0,
      why: "eˣ + e^(−x) = 2 + x² + 2x⁴/24 + …, so the numerator is x⁴/12 + …." },
    { id: "s3t02-L5-5", level: 5, type: "nat", marks: 2, q: "The degree-n Maclaurin polynomial of eˣ is used at x = 1 with the Lagrange bound e/(n + 1)!. The smallest n for which the bound is below 0.001 is ______.", answer: 6, tol: 0.001,
      why: "e/6! = 2.718/720 ≈ 0.0038 (too big); e/7! = 2.718/5040 ≈ 0.00054 < 0.001, so n + 1 = 7, n = 6." },
    { id: "s3t02-L5-6", level: 5, type: "mcq", marks: 1, q: "If the Maclaurin series of f contains only even powers of x, then f is", options: ["a constant", "an odd function", "a polynomial", "an even function"], answer: 3,
      why: "f(−x) = f(x) term by term." },
    { id: "s3t02-L5-7", level: 5, type: "msq", marks: 2, q: "S₃(x) = x − x²/2 + x³/3 is the degree-3 Maclaurin polynomial of ln(1 + x). Which statements are TRUE?", options: ["S₃(0.5) > ln(1.5)", "|S₃(0.5) − ln(1.5)| ≤ 0.5⁴/4", "The full series converges at x = 1", "The full series converges at x = −1"], answer: [0, 1, 2],
      why: "Alternating decreasing terms: stopping after a positive term overshoots, and the error is at most the next term 0.015625 (actual: S₃ = 0.4167 vs ln 1.5 = 0.4055). At x = 1 it is the alternating harmonic series (converges); at x = −1 it is −(harmonic series) (diverges)." }
  ]
};

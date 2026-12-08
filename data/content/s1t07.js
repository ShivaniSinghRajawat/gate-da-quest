// Topic pack: s1t07 Continuous random variables: PDF, CDF, uniform, exponential, conditional PDF
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s1t07"] = {
  id: "s1t07",
  title: "Continuous RVs: PDF, CDF, uniform, exponential, conditional PDF",
  whyItMatters: "Continuous distributions are where GATE tests calculus and probability together: normalise a density, integrate for a probability or a mean, differentiate a CDF. The exponential's memorylessness and the uniform's simplicity make them the two most asked.",

  surveyQuestions: [
    "What two conditions make f(x) a valid PDF, and why is P(X = x) always 0?",
    "How do I go from a PDF to a CDF and back?",
    "What are the mean and variance of Uniform(a, b) and Exponential(λ)?",
    "What does memorylessness say for the exponential, in symbols?",
    "How do I get a marginal and a conditional PDF from a joint PDF?"
  ],

  mindmap: {
    label: "Continuous random variables",
    children: [
      { label: "PDF & CDF", children: [
        { label: "f(x) ≥ 0, ∫f = 1" },
        { label: "P(a<X<b) = ∫_a^b f; P(X = x) = 0" },
        { label: "F(x) = ∫_{−∞}^x f;  f = F′" },
        { label: "P(X > x) = 1 − F(x)" }
      ]},
      { label: "Moments", children: [
        { label: "E[X] = ∫ x f(x) dx" },
        { label: "E[g(X)] = ∫ g(x) f(x) dx" },
        { label: "Var = E[X²] − (E[X])²" },
        { label: "Median m: F(m) = 1/2" }
      ]},
      { label: "Uniform(a, b)", children: [
        { label: "f = 1/(b−a) on [a,b]" },
        { label: "F = (x−a)/(b−a)" },
        { label: "mean (a+b)/2, var (b−a)²/12" }
      ]},
      { label: "Exponential(λ)", children: [
        { label: "f = λe^(−λx), x ≥ 0" },
        { label: "F = 1 − e^(−λx); P(X>t) = e^(−λt)" },
        { label: "mean 1/λ, var 1/λ², median ln2/λ" },
        { label: "memoryless: P(X>s+t | X>s) = P(X>t)" },
        { label: "min of Exp(λ_i) ~ Exp(Σλ_i)" },
        { label: "mode at 0" }
      ]},
      { label: "Joint & conditional", children: [
        { label: "f(x,y) ≥ 0, ∬ f = 1" },
        { label: "marginal f_X(x) = ∫ f(x,y) dy" },
        { label: "f(y|x) = f(x,y) / f_X(x)" },
        { label: "independent ⇔ f(x,y) = f_X(x) f_Y(y)" },
        { label: "E[Y|X=x] = ∫ y f(y|x) dy" }
      ]},
      { label: "Transformations", children: [
        { label: "Y = g(X): find F_Y via P(g(X) ≤ y), then differentiate" },
        { label: "U(0,1) squared: F_Y(y) = √y" }
      ]}
    ]
  },

  notes: [
    { cue: "PDF and CDF", items: [
      { t: "def", x: "A continuous X has a density f with f(x) ≥ 0 and ∫ f(x) dx = 1. Probabilities are areas: P(a < X < b) = ∫_a^b f. Any single point has probability 0, so < and ≤ give the same answer." },
      { t: "formula", x: "CDF F(x) = P(X ≤ x) = ∫_{−∞}^x f(t) dt; it is non-decreasing from 0 to 1 and f(x) = F′(x). P(a < X < b) = F(b) − F(a). Median m solves F(m) = 1/2." },
      { t: "example", x: "f(x) = 2x on [0,1]: F(x) = x², P(X < 0.5) = 0.25, E[X] = ∫ 2x² = 2/3. f(x) = 3x² on [0,1]: E[X] = 3/4, E[X²] = 3/5, Var = 0.6 − 0.5625 = 0.0375." },
      { t: "trap", x: "'f(x) = x on [0, 1]' is NOT a density (it integrates to 1/2). Normalise first: find c with c∫g = 1." }
    ]},
    { cue: "Uniform(a, b)", items: [
      { t: "formula", x: "f(x) = 1/(b − a) on [a, b]; F(x) = (x − a)/(b − a); mean (a + b)/2; variance (b − a)²/12; symmetric, so mean = median." },
      { t: "example", x: "U(2, 8): variance 36/12 = 3. U(0, 10): P(X < 3) = 0.3. U(0, 1): P(X > 0.3 | X > 0.2) = 0.7/0.8 = 0.875 (NOT memoryless)." }
    ]},
    { cue: "Exponential(λ)", items: [
      { t: "formula", x: "f(x) = λe^(−λx) for x ≥ 0; F(x) = 1 − e^(−λx); survival P(X > t) = e^(−λt). Mean 1/λ, variance 1/λ², median (ln 2)/λ ≈ 0.693/λ, mode 0. Parameterised by RATE λ; if a question gives the MEAN μ, then λ = 1/μ." },
      { t: "def", x: "Memoryless: P(X > s + t | X > s) = e^(−λ(s+t))/e^(−λs) = e^(−λt) = P(X > t). The time already waited is irrelevant. The exponential is the only continuous distribution with this property." },
      { t: "formula", x: "If X₁ ~ Exp(λ₁), X₂ ~ Exp(λ₂) are independent, min(X₁, X₂) ~ Exp(λ₁ + λ₂) because P(min > t) = e^(−λ₁t)e^(−λ₂t)." },
      { t: "example", x: "Mean wait 10 min (λ = 0.1): P(wait > 20 | already waited 10) = P(wait > 10) = e^(−1) ≈ 0.368. Lifetime mean 1000 h: P(survives 2000 h) = e^(−2) ≈ 0.135. 90th percentile of Exp(0.5): 1 − e^(−0.5x) = 0.9 ⇒ x = ln10/0.5 ≈ 4.605." },
      { t: "trap", x: "Exponential inter-arrival times ⇔ Poisson counts. 'Average 3 calls per hour' means waiting time Exp(λ = 3 per hour), mean 20 minutes." }
    ]},
    { cue: "Joint, marginal, conditional densities", items: [
      { t: "def", x: "A joint density f(x, y) ≥ 0 integrates to 1 over the plane. Marginal: f_X(x) = ∫ f(x, y) dy (integrate OUT the other variable). Conditional: f(y | x) = f(x, y)/f_X(x), a density in y for fixed x." },
      { t: "formula", x: "X, Y independent iff f(x, y) = f_X(x) f_Y(y) for all x, y. A product form on a RECTANGULAR support means independence; a triangular support (e.g. 0 < x < y < 1) means dependence even if f is constant." },
      { t: "example", x: "f(x, y) = 6xy² on the unit square: f_X = 2x, f_Y = 3y², product ⇒ independent. f(x, y) = 2 on 0 < x < y < 1: f_X(x) = ∫_x^1 2 dy = 2(1−x), E[X] = 1/3, f(y | x) = 1/(1 − x) on (x, 1), so E[Y | X = x] = (1 + x)/2." },
      { t: "example", x: "Uniform on the unit square: P(X + Y < 0.5) = area of the triangle = 0.125. P(max(X,Y) < 0.8) = 0.8² = 0.64." }
    ]},
    { cue: "Functions of a continuous variable", items: [
      { t: "formula", x: "CDF method: for Y = g(X), write F_Y(y) = P(g(X) ≤ y), solve the inequality for X, use F_X, then differentiate for f_Y." },
      { t: "example", x: "X ~ U(0,1), Y = X²: F_Y(y) = P(X ≤ √y) = √y on [0,1], f_Y(y) = 1/(2√y). E[Y] = E[X²] = 1/3. Y is not uniform." }
    ]}
  ],

  summary: "A density is non-negative and integrates to 1; probabilities are areas, points have probability 0, F = ∫f and f = F′. E[X] = ∫xf, Var = E[X²] − (E[X])², median solves F = 1/2. Uniform(a,b): mean (a+b)/2, var (b−a)²/12, not memoryless. Exponential(λ): F = 1 − e^(−λx), mean 1/λ, var 1/λ², median ln2/λ, memoryless, min of exponentials is exponential with summed rates, and λ is a rate (mean μ ⇒ λ = 1/μ). Joint densities: marginal by integrating out, conditional = joint ÷ marginal, independence = product on a rectangular support. Transform with the CDF method.",

  examples: [
    { q: "f(x) = k(1 − x²) on [−1, 1]. Find k, then P(X > 0.5).",
      a: "∫(1 − x²) over [−1,1] = 2 − 2/3 = 4/3, so k = 3/4. P(X > 0.5) = (3/4)∫_{0.5}^{1}(1 − x²) dx = (3/4)[(1 − 1/3) − (0.5 − 0.125/3)] = (3/4)(0.6667 − 0.4583) = (3/4)(0.2083) ≈ 0.156." },
    { q: "Bus arrivals: the wait is Uniform(0, 30) minutes. Given you have already waited 5 minutes, what is the probability you wait more than 10 minutes in total?",
      a: "P(X > 10 | X > 5) = P(X > 10)/P(X > 5) = (20/30)/(25/30) = 0.8. The uniform remembers: the answer is not P(X > 5) = 5/6." },
    { q: "f(x, y) = 2 on the triangle 0 < x < y < 1. Find f_X, E[X], and E[Y | X = 0.5].",
      a: "f_X(x) = ∫_x^1 2 dy = 2(1 − x) on [0,1]. E[X] = ∫ 2x(1 − x) dx = 2(1/2 − 1/3) = 1/3. f(y|x) = 2/(2(1−x)) = 1/(1 − x) on (x, 1): uniform, so E[Y|X = x] = (1 + x)/2 = 0.75 at x = 0.5." }
  ],

  videos: [
    { title: "Harvard Stat 110, Lectures 12–13 (Blitzstein): continuous distributions, uniform, universality, exponential and memorylessness", url: "https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo", note: "Lecture 16 covers exponential properties; Lecture 19–20 cover joint, conditional and marginal densities." },
    { title: "NPTEL (IIT Kanpur) Essentials of Data Science with R, Lecture 23 onward: CDF and PDF, continuous distributions", url: "https://archive.nptel.ac.in/courses/111104146", note: "Compact exam-style treatment." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official syllabus-line → lecture index." }
  ],

  flashcards: [
    { f: "Valid PDF conditions", b: "f(x) ≥ 0 and ∫ f(x) dx = 1" },
    { f: "P(X = x) for continuous X", b: "0 — so P(X < a) = P(X ≤ a)" },
    { f: "CDF ↔ PDF", b: "F(x) = ∫_{−∞}^x f;  f = F′" },
    { f: "Median of a continuous X", b: "m with F(m) = 1/2" },
    { f: "Uniform(a,b): f, mean, variance", b: "1/(b−a); (a+b)/2; (b−a)²/12" },
    { f: "Exponential(λ): f, F", b: "λe^(−λx); 1 − e^(−λx) (x ≥ 0)" },
    { f: "Exponential(λ): mean, variance, median", b: "1/λ; 1/λ²; (ln 2)/λ" },
    { f: "Exponential given MEAN μ", b: "λ = 1/μ; P(X > t) = e^(−t/μ)" },
    { f: "Memoryless (continuous)", b: "P(X > s+t | X > s) = P(X > t); only the exponential" },
    { f: "min of independent Exp(λ₁), Exp(λ₂)", b: "Exp(λ₁ + λ₂)" },
    { f: "Marginal from joint density", b: "f_X(x) = ∫ f(x, y) dy" },
    { f: "Conditional density", b: "f(y | x) = f(x, y) / f_X(x)" },
    { f: "Independence for joint densities", b: "f(x,y) = f_X(x) f_Y(y) on a rectangular support" },
    { f: "X ~ U(0,1), Y = X²: CDF and E[Y]", b: "F_Y(y) = √y; E[Y] = 1/3" },
    { f: "E[X] for f(x) = 2x on [0,1]", b: "2/3" },
    { f: "Is the uniform memoryless?", b: "No: P(X > 10 | X > 5) ≠ P(X > 5) for U(0,30)" }
  ],

  questions: [
    // ---------- Level 1 ----------
    { id: "s1t07-L1-1", level: 1, type: "mcq", marks: 1, q: "X is a continuous random variable. P(X = 2.5) equals", options: ["f(2.5)", "F(2.5)", "0", "1 − F(2.5)"], answer: 2,
      why: "A single point has zero width, so zero area under the density." },
    { id: "s1t07-L1-2", level: 1, type: "nat", marks: 1, q: "X ~ Uniform(0, 10). P(X < 3) = ______.", answer: 0.3, tol: 0.001,
      why: "Length 3 out of 10." },
    { id: "s1t07-L1-3", level: 1, type: "mcq", marks: 1, q: "The mean of Uniform(a, b) is", options: ["(b − a)/2", "(a + b)/2", "(b − a)²/12", "1/(b − a)"], answer: 1,
      why: "The midpoint of the interval, by symmetry." },
    { id: "s1t07-L1-4", level: 1, type: "mcq", marks: 1, q: "The mean of an Exponential random variable with rate λ is", options: ["λ", "1/λ", "λ²", "1/λ²"], answer: 1,
      why: "E[X] = ∫ x λe^(−λx) dx = 1/λ; the variance is 1/λ²." },
    { id: "s1t07-L1-5", level: 1, type: "mcq", marks: 1, q: "If F is the CDF and f the PDF of a continuous variable, then", options: ["F = f′", "f = F′", "f = 1 − F", "F = ∫ f²"], answer: 1,
      why: "F(x) = ∫_{−∞}^x f, so differentiating gives f." },
    { id: "s1t07-L1-6", level: 1, type: "nat", marks: 1, q: "f(x) = c for 0 ≤ x ≤ 4 and 0 elsewhere is a valid PDF. c = ______.", answer: 0.25, tol: 0.001,
      why: "4c = 1 ⇒ c = 1/4." },

    // ---------- Level 2 ----------
    { id: "s1t07-L2-1", level: 2, type: "nat", marks: 1, q: "X ~ Uniform(2, 10). Var(X) = ______. (3 decimal places)", answer: 5.333, tol: 0.003,
      why: "(b − a)²/12 = 64/12 ≈ 5.333." },
    { id: "s1t07-L2-2", level: 2, type: "nat", marks: 1, q: "X ~ Exponential with rate λ = 2. P(X > 1) = ______. (3 decimal places)", answer: 0.135, tol: 0.003,
      why: "e^(−2·1) = e^(−2) ≈ 0.135." },
    { id: "s1t07-L2-3", level: 2, type: "mcq", marks: 1, q: "f(x) = 3x² on [0, 1]. P(X < 0.5) equals", options: ["0.125", "0.25", "0.5", "0.375"], answer: 0,
      why: "F(x) = x³, so F(0.5) = 0.125." },
    { id: "s1t07-L2-4", level: 2, type: "nat", marks: 1, q: "f(x) = x/2 on [0, 2]. E[X] = ______. (3 decimal places)", answer: 1.333, tol: 0.003,
      why: "∫_0^2 x·(x/2) dx = (1/2)(8/3) = 4/3." },
    { id: "s1t07-L2-5", level: 2, type: "mcq", marks: 1, q: "The median of an Exponential(λ) distribution is", options: ["1/λ", "(ln 2)/λ", "λ ln 2", "1/(2λ)"], answer: 1,
      why: "1 − e^(−λm) = 1/2 ⇒ m = (ln 2)/λ, which is less than the mean 1/λ (right skew)." },
    { id: "s1t07-L2-6", level: 2, type: "nat", marks: 1, q: "X has CDF F(x) = x²/9 on [0, 3]. P(1 < X < 2) = ______. (3 decimal places)", answer: 0.333, tol: 0.003,
      why: "F(2) − F(1) = 4/9 − 1/9 = 1/3." },
    { id: "s1t07-L2-7", level: 2, type: "msq", marks: 2, q: "Which of the following are valid probability density functions?", options: ["f(x) = 1/2 on [0, 2]", "f(x) = e^(−x) for x ≥ 0", "f(x) = x on [0, 1]", "f(x) = 3x² on [0, 1]"], answer: [0, 1, 3],
      why: "f(x) = x on [0, 1] integrates to 1/2, so it is not normalised. The other three are non-negative and integrate to 1." },

    // ---------- Level 3 ----------
    { id: "s1t07-L3-1", level: 3, type: "nat", marks: 2, q: "Waiting time is Exponential with mean 4 minutes. Given you have already waited 2 minutes, P(total wait exceeds 8 minutes) = ______. (3 decimal places)", answer: 0.223, tol: 0.003,
      why: "Memoryless: P(X > 8 | X > 2) = P(X > 6) = e^(−6/4) = e^(−1.5) ≈ 0.223." },
    { id: "s1t07-L3-2", level: 3, type: "mcq", marks: 2, q: "f(x) = 2x on [0, 1]. Var(X) equals", options: ["1/2", "1/18", "2/3", "1/9"], answer: 1,
      why: "E[X] = 2/3, E[X²] = ∫2x³ = 1/2; Var = 1/2 − 4/9 = 1/18." },
    { id: "s1t07-L3-3", level: 3, type: "nat", marks: 2, q: "X ~ Uniform(0, 1). P(X > 0.6 | X > 0.4) = ______. (3 decimal places)", answer: 0.667, tol: 0.003,
      why: "0.4/0.6 = 2/3. The uniform is not memoryless." },
    { id: "s1t07-L3-4", level: 3, type: "nat", marks: 1, q: "X ~ Exponential(λ = 1). P(1 < X < 2) = ______. (3 decimal places)", answer: 0.233, tol: 0.003,
      why: "e^(−1) − e^(−2) = 0.3679 − 0.1353 ≈ 0.233." },
    { id: "s1t07-L3-5", level: 3, type: "mcq", marks: 2, q: "X₁ ~ Exp(1) and X₂ ~ Exp(3) are independent. P(min(X₁, X₂) > 0.5) is closest to", options: ["0.368", "0.135", "0.607", "0.223"], answer: 1,
      why: "min ~ Exp(1 + 3) = Exp(4): P(min > 0.5) = e^(−2) ≈ 0.135." },
    { id: "s1t07-L3-6", level: 3, type: "nat", marks: 2, q: "(X, Y) is uniform on the unit square [0,1]². P(X + Y < 0.4) = ______.", answer: 0.08, tol: 0.002,
      why: "Area of the triangle with legs 0.4: (1/2)(0.4)(0.4) = 0.08." },
    { id: "s1t07-L3-7", level: 3, type: "msq", marks: 2, q: "For X ~ Exponential(λ), which are TRUE?", options: ["X is memoryless", "Var(X) = 1/λ²", "P(X > t) = e^(−λt)", "The mode of X is at 1/λ"], answer: [0, 1, 2],
      why: "The density λe^(−λx) is largest at x = 0, so the mode is 0, not the mean." },

    // ---------- Level 4 ----------
    { id: "s1t07-L4-1", level: 4, type: "nat", marks: 2, q: "f(x) = k(4 − x²) on [−2, 2] is a PDF. k = ______. (4 decimal places)", answer: 0.0938, tol: 0.0005,
      why: "∫_{−2}^{2}(4 − x²) dx = 16 − 16/3 = 32/3 ⇒ k = 3/32 = 0.09375." },
    { id: "s1t07-L4-2", level: 4, type: "mcq", marks: 2, q: "The joint density is f(x, y) = 6xy² on the unit square [0,1]². Which statement is correct?", options: ["X and Y are independent, with f_X(x) = 2x and f_Y(y) = 3y²", "X and Y are dependent because f is not constant", "X and Y are independent, with f_X(x) = 3x² and f_Y(y) = 2y", "Independence cannot be determined"], answer: 0,
      why: "f_X = ∫ 6xy² dy = 2x, f_Y = ∫ 6xy² dx = 3y², and 2x·3y² = f(x,y) on a rectangle ⇒ independent." },
    { id: "s1t07-L4-3", level: 4, type: "nat", marks: 2, q: "f(x, y) = 2 on the triangle 0 < x < y < 1. E[Y] = ______. (3 decimal places)", answer: 0.667, tol: 0.003,
      why: "f_Y(y) = ∫_0^y 2 dx = 2y; E[Y] = ∫ 2y² dy = 2/3." },
    { id: "s1t07-L4-4", level: 4, type: "nat", marks: 2, q: "With the same joint density (f = 2 on 0 < x < y < 1), E[Y | X = 0.2] = ______.", answer: 0.6, tol: 0.002,
      why: "f(y | x) = 1/(1 − x) on (x, 1): uniform, mean (1 + x)/2 = 0.6." },
    { id: "s1t07-L4-5", level: 4, type: "mcq", marks: 1, q: "X is Exponential with rate λ. P(X > E[X]) equals", options: ["e^(−1) ≈ 0.368", "0.5", "1 − e^(−1) ≈ 0.632", "e^(−2) ≈ 0.135"], answer: 0,
      why: "E[X] = 1/λ and P(X > t) = e^(−λt), so P(X > 1/λ) = e^(−1). The mean sits above the median, so less than half the mass lies beyond it." },
    { id: "s1t07-L4-6", level: 4, type: "nat", marks: 2, q: "X ~ Exponential with rate λ = 0.25. The 95th percentile of X is ______. (2 decimal places)", answer: 11.98, tol: 0.05,
      why: "1 − e^(−0.25x) = 0.95 ⇒ x = (ln 20)/0.25 = 4 ln 20 ≈ 11.98." },
    { id: "s1t07-L4-7", level: 4, type: "msq", marks: 2, q: "X ~ Uniform(0, 1) and Y = X². Which are TRUE?", options: ["P(Y < 0.25) = 0.5", "E[Y] = 1/3", "Y is Uniform(0, 1)", "The CDF of Y is F_Y(y) = √y on [0, 1]"], answer: [0, 1, 3],
      why: "P(X² < 0.25) = P(X < 0.5) = 0.5; E[X²] = 1/3; F_Y(y) = P(X ≤ √y) = √y, which is not linear, so Y is not uniform." },

    // ---------- Level 5 boss ----------
    { id: "s1t07-L5-1", level: 5, type: "mcq", marks: 1, q: "X ~ Uniform(−1, 1). Var(X) equals", options: ["1/12", "1/3", "2/3", "1"], answer: 1,
      why: "(b − a)²/12 = 4/12 = 1/3." },
    { id: "s1t07-L5-2", level: 5, type: "nat", marks: 1, q: "X is Exponential with MEAN 5. P(X < 5) = ______. (3 decimal places)", answer: 0.632, tol: 0.003,
      why: "λ = 1/5: 1 − e^(−5/5) = 1 − e^(−1) ≈ 0.632." },
    { id: "s1t07-L5-3", level: 5, type: "nat", marks: 2, q: "f(x) = x/2 on [0, 2]. The median of X is ______. (3 decimal places)", answer: 1.414, tol: 0.005,
      why: "F(x) = x²/4 = 1/2 ⇒ x = √2 ≈ 1.414." },
    { id: "s1t07-L5-4", level: 5, type: "mcq", marks: 2, q: "A bus arrives at a time Uniform(0, 30) minutes. Given you have already waited 10 minutes, the probability that your total wait exceeds 20 minutes is", options: ["0.5", "2/3", "1/3", "0.8"], answer: 0,
      why: "P(X > 20)/P(X > 10) = (10/30)/(20/30) = 0.5." },
    { id: "s1t07-L5-5", level: 5, type: "nat", marks: 2, q: "A component's lifetime is Exponential with mean 1000 hours. P(it survives 500 hours) = ______. (3 decimal places)", answer: 0.607, tol: 0.003,
      why: "e^(−500/1000) = e^(−0.5) ≈ 0.607." },
    { id: "s1t07-L5-6", level: 5, type: "mcq", marks: 1, q: "For which of these distributions does the mean equal the median?", options: ["Uniform(a, b)", "Exponential(λ)", "Both", "Neither"], answer: 0,
      why: "The uniform is symmetric. The exponential's median (ln 2)/λ is below its mean 1/λ." },
    { id: "s1t07-L5-7", level: 5, type: "nat", marks: 2, q: "X and Y are independent Uniform(0, 1). P(min(X, Y) > 0.3) = ______.", answer: 0.49, tol: 0.002,
      why: "Both must exceed 0.3: 0.7 × 0.7 = 0.49." },
    { id: "s1t07-L5-8", level: 5, type: "msq", marks: 2, q: "X ~ Exponential with rate λ = 2. Which are TRUE?", options: ["E[X] = 0.5", "P(X > 1) = e^(−2)", "The median of X is 0.5", "P(X < 0.5) = 0.5"], answer: [0, 1],
      why: "The median is (ln 2)/2 ≈ 0.347, below the mean 0.5; and P(X < 0.5) = 1 − e^(−1) ≈ 0.632, not 0.5." },
  ]
};

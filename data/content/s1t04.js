// Topic pack: s1t04 Random variables, PMF, expectation and variance, conditional expectation
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s1t04"] = {
  id: "s1t04",
  title: "Random variables, PMF, expectation and variance, conditional expectation",
  whyItMatters: "Expectation and variance are the currency of the whole paper: loss functions in ML, bias-variance, estimators in statistics, expected utility in AI. The tower rule E[X] = E[E[X|Y]] is the single most useful trick for GATE 2-mark problems.",

  surveyQuestions: [
    "What makes a function a valid PMF, and how do I read E[X] and Var(X) off it?",
    "Which of these are always true and which need independence: E[X+Y] = E[X]+E[Y], Var(X+Y) = Var(X)+Var(Y), E[XY] = E[X]E[Y]?",
    "How does Var(aX + b) relate to Var(X)?",
    "What is E[X | Y = y], and what does the law of total expectation let me compute?",
    "Why are indicator variables the fastest route to expectations of counts?"
  ],

  mindmap: {
    label: "Random variables",
    children: [
      { label: "Definition & PMF", children: [
        { label: "X: outcome → number" },
        { label: "p(x) = P(X = x) ≥ 0, Σ p(x) = 1" },
        { label: "CDF F(x) = P(X ≤ x), step function" }
      ]},
      { label: "Expectation", children: [
        { label: "E[X] = Σ x·p(x)" },
        { label: "LOTUS: E[g(X)] = Σ g(x)·p(x)" },
        { label: "Linearity: E[aX+b] = aE[X]+b" },
        { label: "E[X+Y] = E[X]+E[Y] ALWAYS" },
        { label: "Indicators: E[I_A] = P(A)" }
      ]},
      { label: "Variance", children: [
        { label: "Var = E[X²] − (E[X])² = E[(X−μ)²]" },
        { label: "Var(aX+b) = a²Var(X)" },
        { label: "Var(X+Y) = VarX + VarY + 2Cov" },
        { label: "Independent ⇒ variances add" },
        { label: "SD = √Var; Var ≥ 0" }
      ]},
      { label: "Two variables", children: [
        { label: "Joint pmf p(x,y); marginals by summing" },
        { label: "Independent ⇔ p(x,y) = p(x)p(y)" },
        { label: "E[XY] = E[X]E[Y] if independent" },
        { label: "Cov = E[XY] − E[X]E[Y]" }
      ]},
      { label: "Conditional expectation", children: [
        { label: "E[X|Y=y] = Σ x·P(X=x|Y=y)" },
        { label: "Tower: E[X] = E[ E[X|Y] ]" },
        { label: "Total variance: Var X = E[Var(X|Y)] + Var(E[X|Y])" },
        { label: "Independent ⇒ E[X|Y] = E[X]" }
      ]},
      { label: "Traps", children: [
        { label: "E[X²] ≠ (E[X])²  (Jensen: E[X²] ≥ (E[X])²)" },
        { label: "E[1/X] ≠ 1/E[X]" },
        { label: "Var(X−Y) = VarX + VarY when independent (plus, not minus)" }
      ]}
    ]
  },

  notes: [
    { cue: "Random variable & PMF", items: [
      { t: "def", x: "A random variable X assigns a number to each outcome. For a discrete X, the probability mass function p(x) = P(X = x) satisfies p(x) ≥ 0 and Σ_x p(x) = 1. The CDF F(x) = P(X ≤ x) is a non-decreasing step function from 0 to 1." },
      { t: "example", x: "P(X = k) = c·k for k = 1,2,3,4 needs c(1+2+3+4) = 1, so c = 1/10." },
      { t: "trap", x: "A table where the probabilities sum to 1.1 or contain a negative is not a PMF, however plausible it looks. Check the sum first in any 'which is a valid PMF' question." }
    ]},
    { cue: "Expectation", items: [
      { t: "formula", x: "E[X] = Σ x·p(x). For a function, LOTUS: E[g(X)] = Σ g(x)·p(x) — you never need the distribution of g(X)." },
      { t: "formula", x: "Linearity: E[aX + b] = aE[X] + b and E[X + Y] = E[X] + E[Y] for ANY X, Y — no independence needed. This is what makes indicator variables work." },
      { t: "example", x: "Fair die: E[X] = 21/6 = 3.5; E[X²] = 91/6. Two dice: E[sum] = 7 by linearity." },
      { t: "example", x: "Expected number of fixed points in a random permutation of n items: X = I_1 + … + I_n with E[I_i] = 1/n, so E[X] = 1 for every n." }
    ]},
    { cue: "Variance", items: [
      { t: "formula", x: "Var(X) = E[(X − μ)²] = E[X²] − (E[X])². The second form is the one to compute with." },
      { t: "formula", x: "Var(aX + b) = a²Var(X): shifts do nothing, scaling squares. SD(aX+b) = |a|·SD(X)." },
      { t: "formula", x: "Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y). For independent (or merely uncorrelated) X, Y the covariance is 0 and variances add. Var(X − Y) = Var(X) + Var(Y) − 2Cov(X,Y): for independent variables it is a PLUS." },
      { t: "example", x: "Fair die: Var = 91/6 − 12.25 = 35/12 ≈ 2.917. Sum of two dice: 35/6. Indicator with P(A) = p: Var = p(1−p)." },
      { t: "trap", x: "Var(X + X) = Var(2X) = 4Var(X), not 2Var(X): X is not independent of itself." }
    ]},
    { cue: "Joint PMFs", items: [
      { t: "def", x: "p(x, y) = P(X = x, Y = y). Marginals: p_X(x) = Σ_y p(x,y). X and Y are independent iff p(x,y) = p_X(x)p_Y(y) for every cell." },
      { t: "formula", x: "E[XY] = Σ_x Σ_y xy·p(x,y). Cov(X,Y) = E[XY] − E[X]E[Y]. Independent ⇒ Cov = 0, but Cov = 0 does not imply independent." },
      { t: "example", x: "Cells P(0,0)=0.3, P(0,1)=0.2, P(1,0)=0.1, P(1,1)=0.4: E[X] = 0.5, E[Y] = 0.6, E[XY] = 0.4, Cov = 0.4 − 0.3 = 0.1 (dependent)." }
    ]},
    { cue: "Conditional expectation", items: [
      { t: "def", x: "E[X | Y = y] = Σ_x x·P(X = x | Y = y): the mean of X inside the slice where Y = y. As y varies this is a function of Y, written E[X|Y], itself a random variable." },
      { t: "formula", x: "Law of total expectation (tower rule): E[X] = E[E[X|Y]] = Σ_y E[X|Y=y]·P(Y=y). Use it whenever the experiment has a two-stage structure." },
      { t: "formula", x: "Law of total variance: Var(X) = E[Var(X|Y)] + Var(E[X|Y]) — 'average of the within-variances plus the variance of the averages'." },
      { t: "example", x: "Roll a die (N), then toss a fair coin N times; X = heads. E[X|N] = N/2, so E[X] = E[N]/2 = 1.75. Var(X) = E[N/4] + Var(N/2) = 0.875 + 35/48 ≈ 1.604." },
      { t: "trap", x: "E[X|Y] = Y does NOT mean X = Y; it only forces E[X] = E[Y] by the tower rule." }
    ]},
    { cue: "Inequalities to remember", items: [
      { t: "formula", x: "Jensen: for convex g, E[g(X)] ≥ g(E[X]). So E[X²] ≥ (E[X])² (that is why variance ≥ 0) and, for positive X, E[1/X] ≥ 1/E[X]." },
      { t: "formula", x: "Markov: P(X ≥ a) ≤ E[X]/a for X ≥ 0. Chebyshev: P(|X − μ| ≥ kσ) ≤ 1/k²." }
    ]}
  ],

  summary: "A PMF is non-negative and sums to 1. E[X] = Σ x p(x); LOTUS gives E[g(X)] without new distributions. Expectation is linear with no assumptions, which is why indicators give expected counts instantly. Var = E[X²] − (E[X])², Var(aX+b) = a²Var(X), and variances add only when covariance is zero (independence is enough). Conditional expectation slices on Y; the tower rule E[X] = E[E[X|Y]] and total variance Var X = E[Var(X|Y)] + Var(E[X|Y]) solve every two-stage problem. Jensen: E[X²] ≥ (E[X])², E[1/X] ≥ 1/E[X].",

  examples: [
    { q: "X takes values 1, 2, 3 with probabilities 0.2, 0.5, 0.3. Find E[X], E[X²] and Var(X).",
      a: "E[X] = 0.2 + 1.0 + 0.9 = 2.1. E[X²] = 0.2 + 2.0 + 2.7 = 4.9. Var(X) = 4.9 − 2.1² = 4.9 − 4.41 = 0.49, so SD = 0.7." },
    { q: "Each of 10 people throws their hat in a pile and takes one back at random. What is the expected number of people who get their own hat?",
      a: "Let I_k = 1 if person k gets their own hat. E[I_k] = 1/10. By linearity E[Σ I_k] = 10 × 1/10 = 1. (Independence is not needed, and the answer is 1 for any number of people.)" },
    { q: "A fair die is rolled to get N, then a fair coin is tossed N times. X is the number of heads. Find E[X] and Var(X).",
      a: "E[X|N] = N/2 and Var(X|N) = N/4. Tower: E[X] = E[N]/2 = 3.5/2 = 1.75. Total variance: E[N/4] + Var(N/2) = 3.5/4 + (35/12)/4 = 0.875 + 0.7292 = 1.604." }
  ],

  videos: [
    { title: "Harvard Stat 110, Lectures 7–10 (Blitzstein): random variables, expectation, indicator variables, variance, LOTUS", url: "https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo", note: "Lecture 9 (expectation, indicators) is the one to rewatch; Lecture 26 covers conditional expectation and the tower rule." },
    { title: "NPTEL (IIT Kanpur) Essentials of Data Science with R, Lectures 22–23: random variables, expectation and variance", url: "https://archive.nptel.ac.in/courses/111104146", note: "Exam-style, compact." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official mapping of each syllabus line to IIT lectures." }
  ],

  flashcards: [
    { f: "Conditions for a valid PMF", b: "p(x) ≥ 0 for all x and Σ p(x) = 1" },
    { f: "E[X] for discrete X", b: "Σ x·p(x)" },
    { f: "LOTUS", b: "E[g(X)] = Σ g(x)·p(x) — no need for the distribution of g(X)" },
    { f: "E[aX + b] = ?", b: "aE[X] + b (linearity; no assumptions)" },
    { f: "Does E[X + Y] = E[X] + E[Y] need independence?", b: "No. Always true." },
    { f: "Var(X) computational formula", b: "E[X²] − (E[X])²" },
    { f: "Var(aX + b) = ?", b: "a²·Var(X)" },
    { f: "Var(X + Y) = ?", b: "Var X + Var Y + 2Cov(X,Y); = Var X + Var Y if independent" },
    { f: "Var(X − Y) for independent X, Y", b: "Var X + Var Y (plus!)" },
    { f: "E and Var of an indicator I_A with P(A) = p", b: "E = p, Var = p(1 − p)" },
    { f: "Fair die: E[X], Var(X)", b: "3.5 and 35/12 ≈ 2.917" },
    { f: "Law of total expectation", b: "E[X] = E[ E[X|Y] ] = Σ_y E[X|Y=y] P(Y=y)" },
    { f: "Law of total variance", b: "Var X = E[Var(X|Y)] + Var(E[X|Y])" },
    { f: "Expected fixed points of a random permutation of n", b: "1 (for every n ≥ 1); variance is also 1 for n ≥ 2" },
    { f: "Jensen's inequality (convex g)", b: "E[g(X)] ≥ g(E[X]); e.g. E[X²] ≥ (E[X])², E[1/X] ≥ 1/E[X] for X > 0" },
    { f: "Cov(X, Y) = ?", b: "E[XY] − E[X]E[Y]" }
  ],

  questions: [
    // ---------- Level 1 ----------
    { id: "s1t04-L1-1", level: 1, type: "mcq", marks: 1, q: "Which of the following is a valid probability mass function?", options: ["p(1) = 0.5, p(2) = 0.6", "p(1) = 0.2, p(2) = 0.3, p(3) = 0.5", "p(1) = −0.1, p(2) = 1.1", "p(1) = 0.4, p(2) = 0.4"], answer: 1,
      why: "Only p = (0.2, 0.3, 0.5) has non-negative values summing to 1: (0.5, 0.6) sums to 1.1, (−0.1, 1.1) has a negative value, and (0.4, 0.4) sums to 0.8." },
    { id: "s1t04-L1-2", level: 1, type: "mcq", marks: 1, q: "X takes values 1, 2, 3 with probabilities 0.2, 0.5, 0.3. E[X] equals", options: ["2.0", "2.1", "2.3", "1.9"], answer: 1,
      why: "E[X] = 1(0.2) + 2(0.5) + 3(0.3) = 0.2 + 1.0 + 0.9 = 2.1." },
    { id: "s1t04-L1-3", level: 1, type: "nat", marks: 1, q: "With the same X (values 1, 2, 3 with probabilities 0.2, 0.5, 0.3), Var(X) = ______.", answer: 0.49, tol: 0.002,
      why: "E[X²] = 0.2 + 2.0 + 2.7 = 4.9. Var = 4.9 − 2.1² = 4.9 − 4.41 = 0.49." },
    { id: "s1t04-L1-4", level: 1, type: "mcq", marks: 1, q: "Var(3X + 2) in terms of Var(X) is", options: ["3·Var(X)", "9·Var(X)", "9·Var(X) + 2", "3·Var(X) + 2"], answer: 1,
      why: "Var(aX + b) = a²Var(X); the constant shift contributes nothing." },
    { id: "s1t04-L1-5", level: 1, type: "mcq", marks: 1, q: "E[X + Y] = E[X] + E[Y] holds", options: ["always", "only if X and Y are independent", "only if X and Y are uncorrelated", "only if X and Y are identically distributed"], answer: 0,
      why: "Linearity of expectation needs no assumption at all. (Variances adding is what needs zero covariance.)" },
    { id: "s1t04-L1-6", level: 1, type: "nat", marks: 1, q: "A fair six-sided die is rolled. E[X] = ______.", answer: 3.5, tol: 0.001,
      why: "(1+2+3+4+5+6)/6 = 21/6 = 3.5." },

    // ---------- Level 2 ----------
    { id: "s1t04-L2-1", level: 2, type: "nat", marks: 1, q: "A fair six-sided die is rolled. Var(X) = ______. (3 decimal places)", answer: 2.917, tol: 0.003,
      why: "E[X²] = 91/6 ≈ 15.167; Var = 15.167 − 3.5² = 35/12 ≈ 2.917." },
    { id: "s1t04-L2-2", level: 2, type: "mcq", marks: 1, q: "P(X = k) = c·k for k = 1, 2, 3, 4. The constant c is", options: ["1/4", "1/10", "1/6", "1/8"], answer: 1,
      why: "c(1 + 2 + 3 + 4) = 1 ⇒ c = 1/10." },
    { id: "s1t04-L2-3", level: 2, type: "nat", marks: 1, q: "P(X = k) = k²/14 for k = 1, 2, 3. E[X] = ______. (3 decimal places)", answer: 2.571, tol: 0.003,
      why: "Σ k·k²/14 = (1 + 8 + 27)/14 = 36/14 ≈ 2.571." },
    { id: "s1t04-L2-4", level: 2, type: "mcq", marks: 1, q: "I is the indicator of an event A with P(A) = p. Var(I) equals", options: ["p", "p(1 − p)", "p²", "1 − p"], answer: 1,
      why: "I² = I, so E[I²] = E[I] = p and Var = p − p² = p(1−p)." },
    { id: "s1t04-L2-5", level: 2, type: "nat", marks: 1, q: "X and Y are independent with Var(X) = 2 and Var(Y) = 3. Var(2X − Y) = ______.", answer: 11, tol: 0.001,
      why: "Var(2X − Y) = 4·Var(X) + Var(Y) = 8 + 3 = 11 (independent ⇒ no covariance term; the minus sign disappears when squared)." },
    { id: "s1t04-L2-6", level: 2, type: "mcq", marks: 1, q: "E[X] = 5 and E[(X − 5)²] = 4. Then E[X²] equals", options: ["29", "21", "9", "25"], answer: 0,
      why: "E[(X−5)²] is Var(X) = 4, and E[X²] = Var + (E[X])² = 4 + 25 = 29." },
    { id: "s1t04-L2-7", level: 2, type: "msq", marks: 2, q: "Which of the following are ALWAYS true?", options: ["E[aX + b] = aE[X] + b", "Var(X + Y) = Var(X) + Var(Y)", "Var(X − Y) = Var(X) − Var(Y) when X and Y are independent", "E[X²] ≤ (E[X])²"], answer: [0],
      why: "Only linearity holds unconditionally. Var(X + Y) = Var X + Var Y needs Cov = 0; Var(X − Y) = Var X − Var Y is wrong even for independent variables, where Var(X − Y) = Var X + Var Y; E[X²] ≤ (E[X])² is backwards, since E[X²] − (E[X])² = Var X ≥ 0." },

    // ---------- Level 3 ----------
    { id: "s1t04-L3-1", level: 3, type: "nat", marks: 2, q: "Two fair dice are rolled and S is their sum. Var(S) = ______. (3 decimal places)", answer: 5.833, tol: 0.004,
      why: "Independent dice: Var(S) = 2 × 35/12 = 35/6 ≈ 5.833." },
    { id: "s1t04-L3-2", level: 3, type: "mcq", marks: 1, q: "8 people each pick a hat uniformly at random from a pile of their own 8 hats. The expected number of people who do NOT get their own hat is", options: ["7", "1", "8", "1/8"], answer: 0,
      why: "Expected number who DO get their own hat is 8 × 1/8 = 1 (indicators), so the expected number who do not is 8 − 1 = 7." },
    { id: "s1t04-L3-3", level: 3, type: "nat", marks: 1, q: "A coin with P(heads) = 0.3 is tossed 4 times; X is the number of heads. Var(X) = ______.", answer: 0.84, tol: 0.002,
      why: "Sum of 4 independent indicators each with variance 0.3 × 0.7 = 0.21: 4 × 0.21 = 0.84." },
    { id: "s1t04-L3-4", level: 3, type: "mcq", marks: 2, q: "Joint pmf of X, Y ∈ {0, 1}: P(0,0) = 0.1, P(0,1) = 0.4, P(1,0) = 0.3, P(1,1) = 0.2. E[X | Y = 1] equals", options: ["1/3", "0.2", "1/2", "0.4"], answer: 0,
      why: "E[X|Y=1] = P(X=1|Y=1) = 0.2/(0.4 + 0.2) = 1/3." },
    { id: "s1t04-L3-5", level: 3, type: "nat", marks: 2, q: "With the same joint pmf (P(0,0) = 0.1, P(0,1) = 0.4, P(1,0) = 0.3, P(1,1) = 0.2), Cov(X, Y) = ______.", answer: -0.1, tol: 0.002,
      why: "E[XY] = P(1,1) = 0.2; E[X] = 0.5, E[Y] = 0.6; Cov = 0.2 − 0.3 = −0.1 (negative: X = 1 goes with Y = 0)." },
    { id: "s1t04-L3-6", level: 3, type: "mcq", marks: 1, q: "Y is the number on a fair die and X = 1 if Y is even, 0 otherwise. E[Y | X = 1] equals", options: ["3.5", "3", "4", "4.5"], answer: 2,
      why: "Given even, Y is uniform on {2, 4, 6}: mean 4." },
    { id: "s1t04-L3-7", level: 3, type: "msq", marks: 2, q: "X has pmf P(X = −1) = 0.25, P(X = 0) = 0.5, P(X = 1) = 0.25. Which are TRUE?", options: ["E[X] = 0", "Var(X) = 0.5", "E[|X|] = 0.5", "E[X³] = 0.25"], answer: [0, 1, 2],
      why: "Symmetric pmf ⇒ E[X] = 0 and all odd moments are 0, so E[X³] = 0. E[X²] = 0.5 = Var; E[|X|] = 0.25 + 0.25 = 0.5." },

    // ---------- Level 4 ----------
    { id: "s1t04-L4-1", level: 4, type: "nat", marks: 2, q: "A fair die is rolled to get N; a coin with P(heads) = 0.4 is then tossed N times. X is the number of heads. E[X] = ______.", answer: 1.4, tol: 0.002,
      why: "Tower rule: E[X] = E[E[X|N]] = E[0.4N] = 0.4 × 3.5 = 1.4." },
    { id: "s1t04-L4-2", level: 4, type: "nat", marks: 2, q: "In the same experiment (die gives N, then N tosses of a coin with P(heads) = 0.4, X = heads), Var(X) = ______. (3 decimal places)", answer: 1.307, tol: 0.005,
      why: "Total variance: E[Var(X|N)] + Var(E[X|N]) = E[0.24N] + Var(0.4N) = 0.84 + 0.16 × 35/12 = 0.84 + 0.467 = 1.307." },
    { id: "s1t04-L4-3", level: 4, type: "mcq", marks: 2, q: "Two fair dice are rolled. E[max of the two] equals", options: ["4", "161/36", "7/2", "91/36"], answer: 1,
      why: "P(max = k) = (2k − 1)/36. Σ k(2k−1)/36 = (1 + 6 + 15 + 28 + 45 + 66)/36 = 161/36 ≈ 4.47." },
    { id: "s1t04-L4-4", level: 4, type: "nat", marks: 1, q: "X is uniform on {1, 2, …, 10}. Var(X) = ______.", answer: 8.25, tol: 0.002,
      why: "Discrete uniform on {1..n}: Var = (n² − 1)/12 = 99/12 = 8.25." },
    { id: "s1t04-L4-5", level: 4, type: "mcq", marks: 2, q: "If E[X | Y] = Y (as random variables), which of the following must be true?", options: ["E[X] = E[Y]", "X = Y", "Var(X) = Var(Y)", "X and Y are independent"], answer: 0,
      why: "Tower rule: E[X] = E[E[X|Y]] = E[Y]. Nothing forces X = Y or equal variances (X = Y + noise with mean 0 satisfies the hypothesis)." },
    { id: "s1t04-L4-6", level: 4, type: "nat", marks: 2, q: "A fair die is rolled 3 times. The expected number of DISTINCT faces that appear is ______. (3 decimal places)", answer: 2.528, tol: 0.004,
      why: "Indicator for each face: P(face appears) = 1 − (5/6)³ = 91/216. Expected count = 6 × 91/216 = 546/216 ≈ 2.528." },
    { id: "s1t04-L4-7", level: 4, type: "msq", marks: 2, q: "X and Y are independent. Which are TRUE?", options: ["E[XY] = E[X]E[Y]", "Var(XY) = Var(X)Var(Y)", "E[X | Y] = E[X]", "Var(X + Y) = Var(X − Y)"], answer: [0, 2, 3],
      why: "Var(XY) = Var X · Var Y fails in general: Var(XY) = E[X²]E[Y²] − (E[X]E[Y])², which equals Var X Var Y only when both means are 0. Var(X + Y) and Var(X − Y) both equal Var X + Var Y under independence, and E[X | Y] = E[X] follows from independence." },

    // ---------- Level 5 boss ----------
    { id: "s1t04-L5-1", level: 5, type: "mcq", marks: 1, q: "I and J are independent indicator variables, each equal to 1 with probability 0.5. Var(I − J) equals", options: ["0.5", "0", "0.25", "1"], answer: 0,
      why: "Independent ⇒ Var(I − J) = Var I + Var J = 0.25 + 0.25 = 0.5; the minus sign does not subtract variances." },
    { id: "s1t04-L5-2", level: 5, type: "nat", marks: 1, q: "E[X] = 3 and E[X²] = 13. Var(2X + 1) = ______.", answer: 16, tol: 0.001,
      why: "Var(X) = 13 − 9 = 4; Var(2X + 1) = 4 × 4 = 16." },
    { id: "s1t04-L5-3", level: 5, type: "nat", marks: 2, q: "An urn has 4 red and 6 blue balls. Three balls are drawn without replacement; X is the number of red balls. E[X] = ______.", answer: 1.2, tol: 0.002,
      why: "Each draw is red with probability 0.4 (symmetry), so by linearity E[X] = 3 × 0.4 = 1.2. Dependence between draws does not matter for the mean." },
    { id: "s1t04-L5-4", level: 5, type: "mcq", marks: 2, q: "A permutation of 4 distinct items is chosen uniformly at random. The probability that it has EXACTLY 2 fixed points is", options: ["1/4", "1/6", "1/8", "3/8"], answer: 0,
      why: "Choose the 2 fixed positions (C(4,2) = 6); the other two must be deranged, which can happen in D₂ = 1 way. 6/24 = 1/4." },
    { id: "s1t04-L5-5", level: 5, type: "nat", marks: 2, q: "Var(X) = 4, Var(Y) = 9 and the correlation between X and Y is 0.5. Var(X + Y) = ______.", answer: 19, tol: 0.001,
      why: "Cov = ρσ_Xσ_Y = 0.5 × 2 × 3 = 3. Var(X+Y) = 4 + 9 + 2(3) = 19." },
    { id: "s1t04-L5-6", level: 5, type: "mcq", marks: 1, q: "X is a positive, non-constant random variable. Then E[1/X] is", options: ["greater than 1/E[X]", "less than 1/E[X]", "equal to 1/E[X]", "not comparable with 1/E[X]"], answer: 0,
      why: "1/x is convex on x > 0, so Jensen gives E[1/X] ≥ 1/E[X], with strict inequality for a non-constant X." },
    { id: "s1t04-L5-7", level: 5, type: "nat", marks: 2, q: "A fair coin is tossed 10 times. X is the number of positions i (1 ≤ i ≤ 9) such that tosses i and i+1 are both heads. E[X] = ______.", answer: 2.25, tol: 0.002,
      why: "Indicator for each of the 9 adjacent pairs: P(HH) = 1/4. Linearity gives 9/4 = 2.25 even though the indicators overlap and are dependent." },
    { id: "s1t04-L5-8", level: 5, type: "msq", marks: 2, q: "Joint pmf: P(X=0,Y=0) = 0.2, P(0,1) = 0.3, P(1,0) = 0.3, P(1,1) = 0.2. Which are TRUE?", options: ["X and Y are independent", "Cov(X, Y) = −0.05", "E[X | Y = 0] = 0.6", "Var(X) = 0.25"], answer: [1, 2, 3],
      why: "Marginals are 0.5/0.5 for both. P(1,1) = 0.2 ≠ 0.25 ⇒ dependent. Cov = 0.2 − 0.25 = −0.05. E[X|Y=0] = 0.3/0.5 = 0.6. Var(X) = 0.5(0.5) = 0.25." }
  ]
};

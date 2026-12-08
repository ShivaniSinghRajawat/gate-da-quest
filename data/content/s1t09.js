// Topic pack: s1t09 Central limit theorem and confidence intervals
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s1t09"] = {
  id: "s1t09",
  title: "Central limit theorem and confidence intervals",
  whyItMatters: "The CLT is why sample means behave like normals no matter what the population is, which is what every z-test, t-test and confidence interval relies on. GATE asks the mechanics: a probability about a sample mean or total, a CI from a few numbers, or the sample size for a target margin.",

  surveyQuestions: [
    "What exactly does the CLT claim, and what does it need (and not need) from the population?",
    "What is the standard error, and how does it change with n?",
    "How do I build a 95% CI for a mean when σ is known, and when it is not?",
    "How do I build a CI for a proportion, and what sample size gives a target margin?",
    "What does '95% confidence' mean, and what does it NOT mean?"
  ],

  mindmap: {
    label: "CLT & confidence intervals",
    children: [
      { label: "Sampling distribution", children: [
        { label: "x̄ has mean μ, variance σ²/n" },
        { label: "SE = σ/√n (×4 n ⇒ half SE)" },
        { label: "sum: mean nμ, variance nσ²" }
      ]},
      { label: "Central limit theorem", children: [
        { label: "any population with finite σ²" },
        { label: "x̄ ≈ N(μ, σ²/n) for large n" },
        { label: "rule of thumb n ≥ 30" },
        { label: "normal population ⇒ exact for all n" },
        { label: "binomial ≈ N(np, np(1−p)) when np, n(1−p) ≥ 5–10" }
      ]},
      { label: "CI for a mean", children: [
        { label: "σ known: x̄ ± z_{α/2} σ/√n" },
        { label: "σ unknown: x̄ ± t_{α/2, n−1} s/√n" },
        { label: "z: 1.645 (90%), 1.96 (95%), 2.576 (99%)" },
        { label: "margin E = z σ/√n" }
      ]},
      { label: "CI for a proportion", children: [
        { label: "p̂ ± z √(p̂(1−p̂)/n)" },
        { label: "worst case p = 0.5" }
      ]},
      { label: "Sample size", children: [
        { label: "mean: n = (zσ/E)²" },
        { label: "proportion: n = z² p(1−p)/E²" },
        { label: "always round UP" }
      ]},
      { label: "Interpretation & width", children: [
        { label: "95%: the procedure captures μ 95% of the time" },
        { label: "NOT P(μ in this interval) = 0.95" },
        { label: "wider: higher confidence, larger σ, smaller n" },
        { label: "t interval wider than z, converges for large n" }
      ]}
    ]
  },

  notes: [
    { cue: "Sampling distribution of x̄", items: [
      { t: "formula", x: "For any population with mean μ and variance σ², the sample mean of n iid observations has E[x̄] = μ and Var(x̄) = σ²/n. Its standard deviation σ/√n is the standard error. Quadrupling n halves the SE; doubling n divides it by √2." },
      { t: "formula", x: "The total S = ΣX_i has mean nμ and variance nσ². For a normal population, x̄ and S are exactly normal for every n." }
    ]},
    { cue: "Central limit theorem", items: [
      { t: "def", x: "CLT: as n → ∞, (x̄ − μ)/(σ/√n) → N(0, 1) in distribution, whatever the population shape, provided σ² is finite. In practice n ≥ 30 is the usual rule, fewer for near-symmetric populations and more for heavily skewed ones." },
      { t: "example", x: "Population mean 50, SD 10, n = 100: SE = 1, so P(x̄ > 52) = 1 − Φ(2) = 0.0228. Exponential with mean 2 (var 4), n = 100: S ≈ N(200, 400), P(S > 220) = 1 − Φ(1) = 0.1587." },
      { t: "example", x: "Normal approximation to the binomial: 100 fair coin flips ≈ N(50, 25); P(≥ 60 heads) ≈ 1 − Φ(2) = 0.0228 (0.0287 with the continuity correction at 59.5). 180 die rolls, X sixes ≈ N(30, 25): P(25 ≤ X ≤ 35) ≈ P(|Z| ≤ 1) = 0.6826." },
      { t: "trap", x: "The CLT is about the MEAN (or sum), not about the individual observations: a skewed population stays skewed. It does not require the population to be normal, and it says nothing useful for n = 5 from a heavy-tailed population." }
    ]},
    { cue: "CI for a mean", items: [
      { t: "formula", x: "σ known (or n large): x̄ ± z_{α/2}·σ/√n with z = 1.645, 1.96, 2.576 for 90%, 95%, 99%. The half-width (margin of error) is E = z σ/√n; the full width is 2E." },
      { t: "formula", x: "σ unknown, normal population: x̄ ± t_{α/2, n−1}·s/√n. The t critical value exceeds z (2.131 vs 1.96 at n = 16), so the interval is wider; for large n the two coincide." },
      { t: "example", x: "x̄ = 100, σ = 15, n = 9: 95% CI = 100 ± 1.96(5) = (90.2, 109.8). n = 16, x̄ = 30, s = 8, t₀.₀₂₅,₁₅ = 2.131: margin = 2.131 × 2 = 4.26. A reported interval (46, 54) at 95% means x̄ = 50 and SE = 4/1.96 = 2.04." }
    ]},
    { cue: "CI for a proportion", items: [
      { t: "formula", x: "p̂ ± z_{α/2} √(p̂(1 − p̂)/n), valid when np̂ and n(1 − p̂) are both at least about 5–10." },
      { t: "example", x: "64 defectives in 400: p̂ = 0.16, SE = √(0.16 × 0.84/400) = 0.0183, 95% margin ≈ 0.036. p̂ = 0.5, n = 100: margin = 1.96 × 0.05 = 0.098, CI (0.402, 0.598)." }
    ]},
    { cue: "Sample size", items: [
      { t: "formula", x: "For a mean with target margin E: n = (zσ/E)². For a proportion: n = z² p(1−p)/E², with p = 0.5 when nothing is known (worst case). Always round UP to the next integer." },
      { t: "example", x: "σ = 20, E = 5, 95%: n = (1.96 × 20/5)² = 61.5 → 62. Proportion, E = 0.03, 95%, p unknown: n = 1.96² × 0.25/0.03² = 1067.1 → 1068. Width ≤ 4 with σ = 10 means E = 2: n = (1.96 × 10/2)² = 96.04 → 97." }
    ]},
    { cue: "Interpretation", items: [
      { t: "def", x: "'95% confidence' describes the PROCEDURE: across many samples, 95% of the intervals built this way contain μ. Any one computed interval either contains μ or it does not; writing P(46 < μ < 54) = 0.95 treats the fixed μ as random and is wrong in the classical framework." },
      { t: "trap", x: "What narrows an interval: larger n, smaller σ, LOWER confidence. Raising confidence from 95% to 99% widens it. Halving the margin needs four times the sample." }
    ]}
  ],

  summary: "x̄ has mean μ and SE σ/√n; the CLT makes it approximately normal for large n (n ≥ 30 rule) for any population with finite variance, and exactly normal for normal data. Sums have mean nμ and variance nσ²; binomials are approximately N(np, np(1−p)). CI for a mean: x̄ ± zσ/√n (z = 1.645/1.96/2.576) or x̄ ± t_{n−1}s/√n when σ is unknown (wider). Proportion: p̂ ± z√(p̂(1−p̂)/n). Sample size n = (zσ/E)² or z²p(1−p)/E², rounded up, p = 0.5 worst case. The confidence level describes the procedure, not the probability that μ lies in one specific interval.",

  examples: [
    { q: "A population has mean 50 and SD 10. A sample of 100 is taken. Find P(x̄ > 52). Use Φ(2) = 0.9772.",
      a: "SE = 10/√100 = 1. z = (52 − 50)/1 = 2. P = 1 − 0.9772 = 0.0228. The CLT justifies the normal approximation regardless of the population shape." },
    { q: "n = 16, x̄ = 30, s = 8, population normal, σ unknown. Build a 95% CI. Use t₀.₀₂₅,₁₅ = 2.131.",
      a: "SE = 8/4 = 2. Margin = 2.131 × 2 = 4.262. CI = (25.74, 34.26). With z = 1.96 the margin would have been 3.92: the t interval is wider because s replaces σ." },
    { q: "How many people must be surveyed to estimate a proportion to within ±3% with 95% confidence, when nothing is known about p?",
      a: "Worst case p = 0.5: n = 1.96² × 0.25 / 0.03² = 0.9604/0.0009 = 1067.1, so n = 1068." }
  ],

  videos: [
    { title: "Harvard Stat 110, Lecture 29–30 (Blitzstein): law of large numbers, central limit theorem", url: "https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo", note: "The CLT proof sketch and why sample means are normal." },
    { title: "NPTEL (IIT Madras) Introduction to Probability and Statistics, Prof. G. Srinivasan — sampling distributions and confidence intervals", url: "https://onlinecourses.nptel.ac.in/noc21_ma01/preview", note: "Confidence intervals for means and proportions with worked numbers." },
    { title: "NPTEL (IIT Kanpur) Essentials of Data Science with R — sampling distribution, CLT and interval estimation lectures", url: "https://archive.nptel.ac.in/courses/111104146", note: "Second half of the course." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official syllabus-line → lecture index." }
  ],

  flashcards: [
    { f: "Standard error of x̄", b: "σ/√n" },
    { f: "Var of the sum of n iid observations", b: "nσ² (mean nμ)" },
    { f: "CLT statement", b: "(x̄ − μ)/(σ/√n) → N(0,1) as n → ∞, any population with finite variance" },
    { f: "Rule of thumb for 'large n' in the CLT", b: "n ≥ 30 (more for very skewed populations)" },
    { f: "Does the CLT need a normal population?", b: "No. (Normal population ⇒ x̄ exactly normal for every n.)" },
    { f: "z values for 90%, 95%, 99%", b: "1.645, 1.96, 2.576" },
    { f: "CI for μ, σ known", b: "x̄ ± z_{α/2} σ/√n" },
    { f: "CI for μ, σ unknown", b: "x̄ ± t_{α/2, n−1} s/√n (wider than z)" },
    { f: "CI for a proportion", b: "p̂ ± z √(p̂(1−p̂)/n)" },
    { f: "Sample size for a mean with margin E", b: "n = (zσ/E)², round up" },
    { f: "Sample size for a proportion, p unknown", b: "n = z²(0.25)/E², round up" },
    { f: "To halve the margin of error, n must…", b: "be multiplied by 4" },
    { f: "Correct meaning of '95% confidence'", b: "95% of intervals built this way (over repeated samples) contain μ" },
    { f: "What makes a CI wider?", b: "higher confidence, larger σ, smaller n, using t instead of z" },
    { f: "Normal approximation to Bin(n,p)", b: "N(np, np(1−p)) when np and n(1−p) are ≥ about 5–10" },
    { f: "From a 95% CI (a, b): x̄ and SE", b: "x̄ = (a+b)/2, SE = (b−a)/(2 × 1.96)" }
  ],

  questions: [
    // ---------- Level 1 ----------
    { id: "s1t09-L1-1", level: 1, type: "mcq", marks: 1, q: "The standard error of the sample mean is", options: ["σ/n", "σ/√n", "σ²/n", "√n·σ"], answer: 1,
      why: "Var(x̄) = σ²/n, so its SD is σ/√n." },
    { id: "s1t09-L1-2", level: 1, type: "nat", marks: 1, q: "σ = 12 and n = 36. The standard error of x̄ is ______.", answer: 2, tol: 0.001,
      why: "12/√36 = 12/6 = 2." },
    { id: "s1t09-L1-3", level: 1, type: "mcq", marks: 1, q: "The central limit theorem says that, for large n, the sampling distribution of the sample mean is approximately", options: ["uniform", "exponential", "normal", "the same as the population"], answer: 2,
      why: "Normal, whatever the population shape, provided the variance is finite." },
    { id: "s1t09-L1-4", level: 1, type: "mcq", marks: 1, q: "A 95% confidence interval with σ known uses the critical value", options: ["1.645", "1.96", "2.576", "2.00"], answer: 1,
      why: "z₀.₀₂₅ = 1.96 leaves 2.5% in each tail." },
    { id: "s1t09-L1-5", level: 1, type: "mcq", marks: 1, q: "Increasing the sample size (everything else fixed) makes a confidence interval", options: ["wider", "narrower", "unchanged", "centred at a different value"], answer: 1,
      why: "The margin zσ/√n shrinks as n grows." },
    { id: "s1t09-L1-6", level: 1, type: "nat", marks: 1, q: "x̄ = 50, σ = 12, n = 16. The half-width (margin of error) of a 95% CI for μ is ______.", answer: 5.88, tol: 0.01,
      why: "1.96 × 12/4 = 5.88." },

    // ---------- Level 2 ----------
    { id: "s1t09-L2-1", level: 2, type: "nat", marks: 1, q: "x̄ = 80, σ = 12, n = 36. The UPPER limit of the 95% CI for μ is ______. (2 decimal places)", answer: 83.92, tol: 0.02,
      why: "80 + 1.96 × 12/6 = 80 + 3.92 = 83.92." },
    { id: "s1t09-L2-2", level: 2, type: "mcq", marks: 1, q: "For the same data, a 99% confidence interval compared with the 95% interval is", options: ["wider", "narrower", "the same width", "shifted to the right"], answer: 0,
      why: "2.576 > 1.96: more confidence costs width." },
    { id: "s1t09-L2-3", level: 2, type: "nat", marks: 1, q: "To halve the margin of error of a CI for μ (same σ and confidence), the sample size must be multiplied by ______.", answer: 4, tol: 0.001,
      why: "Margin ∝ 1/√n, so halving it needs 4n." },
    { id: "s1t09-L2-4", level: 2, type: "nat", marks: 1, q: "p̂ = 0.4 from n = 100. The standard error of p̂ is ______. (3 decimal places)", answer: 0.049, tol: 0.002,
      why: "√(0.4 × 0.6/100) = √0.0024 = 0.049." },
    { id: "s1t09-L2-5", level: 2, type: "mcq", marks: 1, q: "The correct interpretation of a 95% confidence interval for μ is", options: ["95% of the data lie inside the interval", "the probability that μ lies in this particular interval is 0.95", "if the procedure were repeated many times, about 95% of the intervals would contain μ", "the sample mean lies in the interval with probability 0.95"], answer: 2,
      why: "Confidence describes the long-run behaviour of the method; μ is fixed and the interval either contains it or not." },
    { id: "s1t09-L2-6", level: 2, type: "nat", marks: 2, q: "σ = 15. The minimum sample size for a 95% CI with margin of error 4 is ______.", answer: 55, tol: 0.5,
      why: "n = (1.96 × 15/4)² = 7.35² = 54.02 → round up to 55." },
    { id: "s1t09-L2-7", level: 2, type: "msq", marks: 2, q: "Which statements about the central limit theorem are TRUE?", options: ["It applies to any population with finite variance", "It requires the population to be normal", "The variance of the sample mean is σ²/n", "The sum of n iid variables is approximately normal for large n"], answer: [0, 2, 3],
      why: "No normality assumption is needed; that is the whole point of the theorem." },

    // ---------- Level 3 ----------
    { id: "s1t09-L3-1", level: 3, type: "nat", marks: 2, q: "A population has mean 80 and SD 12. For a sample of 36, using Φ(1.25) = 0.8944, P(x̄ < 77.5) = ______. (4 decimal places)", answer: 0.1056, tol: 0.002,
      why: "SE = 2, z = −1.25, Φ(−1.25) = 1 − 0.8944 = 0.1056." },
    { id: "s1t09-L3-2", level: 3, type: "mcq", marks: 2, q: "n = 10, x̄ = 30, s = 6, σ unknown, normal population. Using t₀.₀₂₅,₉ = 2.262, the half-width of the 95% CI is closest to", options: ["3.72", "4.29", "2.26", "1.90"], answer: 1,
      why: "2.262 × 6/√10 = 2.262 × 1.897 = 4.29. (3.72 is what z = 1.96 would give.)" },
    { id: "s1t09-L3-3", level: 3, type: "nat", marks: 2, q: "A fair coin is flipped 400 times. Using the normal approximation WITHOUT continuity correction and Φ(1.5) = 0.9332, P(at least 215 heads) = ______. (4 decimal places)", answer: 0.0668, tol: 0.002,
      why: "Mean 200, SD 10, z = 1.5, 1 − 0.9332." },
    { id: "s1t09-L3-4", level: 3, type: "nat", marks: 2, q: "A reported 95% CI for μ (σ known) is (18.6, 25.4). The standard error of x̄ is ______. (2 decimal places)", answer: 1.73, tol: 0.01,
      why: "Margin 3.4 = 1.96 × SE ⇒ SE = 3.4/1.96 = 1.7347 ≈ 1.73." },
    { id: "s1t09-L3-5", level: 3, type: "mcq", marks: 1, q: "Which of the following does NOT make a confidence interval narrower?", options: ["Increasing the sample size", "Lowering the confidence level", "A smaller population standard deviation", "Raising the confidence level"], answer: 3,
      why: "Raising confidence increases z and widens the interval." },
    { id: "s1t09-L3-6", level: 3, type: "nat", marks: 2, q: "50 of 200 sampled items are defective. The margin of error of a 95% CI for the defect proportion is ______. (3 decimal places)", answer: 0.06, tol: 0.002,
      why: "p̂ = 0.25; SE = √(0.25 × 0.75/200) = 0.0306; 1.96 × 0.0306 = 0.060." },
    { id: "s1t09-L3-7", level: 3, type: "msq", marks: 2, q: "A sample of size n is drawn from N(μ, σ²). Which are TRUE about the sampling distribution of x̄?", options: ["It is exactly normal for every n", "Its mean is μ", "Its standard deviation is σ/n", "Its standard deviation is σ/√n"], answer: [0, 1, 3],
      why: "Normal data give an exactly normal x̄; the SD is σ/√n, not σ/n." },

    // ---------- Level 4 ----------
    { id: "s1t09-L4-1", level: 4, type: "nat", marks: 2, q: "A population is exponential with mean 4 (variance 16). For n = 64, S is the sample total. Using Φ(2) = 0.9772, P(S > 320) ≈ ______. (4 decimal places)", answer: 0.0228, tol: 0.003,
      why: "S ≈ N(256, 1024), SD 32, z = 64/32 = 2, 1 − 0.9772." },
    { id: "s1t09-L4-2", level: 4, type: "mcq", marks: 2, q: "Twelve independent Uniform(0, 1) variables are summed. The variance of the sum is", options: ["1", "12", "1/12", "6"], answer: 0,
      why: "Each has variance 1/12; 12 × 1/12 = 1 (mean 6). This is the classic quick normal generator." },
    { id: "s1t09-L4-3", level: 4, type: "nat", marks: 1, q: "σ = 6, n = 36 gives a 90% CI for μ with a certain half-width. The sample size that would HALVE that half-width is ______.", answer: 144, tol: 0.5,
      why: "Half-width ∝ 1/√n, so halving it needs 4 × 36 = 144." },
    { id: "s1t09-L4-4", level: 4, type: "nat", marks: 2, q: "A proportion is to be estimated to within ±0.04 with 95% confidence, with no prior information about p. The minimum sample size is ______.", answer: 601, tol: 1,
      why: "n = 1.96² × 0.5 × 0.5/0.04² = 600.25 → 601." },
    { id: "s1t09-L4-5", level: 4, type: "mcq", marks: 1, q: "A 95% CI for μ computed from one sample is (46, 54). Which statement is correct?", options: ["P(46 < μ < 54) = 0.95", "The interval either contains μ or it does not; 95% refers to the method's long-run success rate", "95% of future sample means will fall in (46, 54)", "μ is 50 with probability 0.95"], answer: 1,
      why: "μ is a fixed number; the randomness is in the interval, not in μ." },
    { id: "s1t09-L4-6", level: 4, type: "nat", marks: 2, q: "A fair die is rolled 720 times; X is the number of sixes. Using the normal approximation without continuity correction, Φ(0.5) = 0.6915 and Φ(1.5) = 0.9332, P(105 ≤ X ≤ 125) ≈ ______. (3 decimal places)", answer: 0.625, tol: 0.003,
      why: "Mean 120, variance 720 × (1/6)(5/6) = 100, SD 10: Φ(0.5) − Φ(−1.5) = 0.6915 − 0.0668 = 0.6247." },
    { id: "s1t09-L4-7", level: 4, type: "msq", marks: 2, q: "Comparing a t-based and a z-based CI for μ from the same sample, which are TRUE?", options: ["The t interval is wider", "The t interval is the right one when σ is unknown", "The t interval uses n degrees of freedom", "For large n the two intervals nearly coincide"], answer: [0, 1, 3],
      why: "Degrees of freedom are n − 1." },

    // ---------- Level 5 boss ----------
    { id: "s1t09-L5-1", level: 5, type: "mcq", marks: 1, q: "The sample size is increased from 4 to 16. The standard error of x̄ becomes", options: ["half as large", "a quarter as large", "twice as large", "unchanged"], answer: 0,
      why: "SE ∝ 1/√n; √16/√4 = 2, so SE halves." },
    { id: "s1t09-L5-2", level: 5, type: "nat", marks: 1, q: "σ = 4. A 99% CI for μ (z = 2.576) has half-width 5.152. The sample size is ______.", answer: 4, tol: 0.01,
      why: "2.576 × 4/√n = 5.152 ⇒ √n = 2 ⇒ n = 4." },
    { id: "s1t09-L5-3", level: 5, type: "nat", marks: 2, q: "σ = 12. The minimum n so that a 95% CI for μ has TOTAL width at most 6 is ______.", answer: 62, tol: 0.5,
      why: "Half-width 3: n = (1.96 × 12/3)² = 61.47 → 62." },
    { id: "s1t09-L5-4", level: 5, type: "mcq", marks: 2, q: "The mean of 50 iid Bernoulli(0.2) variables has standard deviation closest to", options: ["0.0566", "0.0032", "0.4", "0.08"], answer: 0,
      why: "√(0.2 × 0.8/50) = √0.0032 = 0.0566." },
    { id: "s1t09-L5-5", level: 5, type: "nat", marks: 2, q: "A 95% CI for μ with σ known and n = 25 is (12.4, 17.6). σ = ______. (2 decimal places)", answer: 6.63, tol: 0.03,
      why: "Margin 2.6 = 1.96 × σ/5 ⇒ σ = 13/1.96 = 6.63." },
    { id: "s1t09-L5-6", level: 5, type: "mcq", marks: 1, q: "For a heavily skewed population, which sample size would you trust the normal approximation to x̄ for?", options: ["n = 5", "n = 10", "n = 30 or more", "the CLT never applies to skewed populations"], answer: 2,
      why: "n ≥ 30 is the standard rule of thumb; skewness slows convergence but does not stop it." },
    { id: "s1t09-L5-7", level: 5, type: "nat", marks: 2, q: "Weights have mean 70 kg and SD 8 kg. A lift holds 16 people and has capacity 1200 kg. Using Φ(2.5) = 0.9938, P(total weight exceeds 1200) ≈ ______. (4 decimal places)", answer: 0.0062, tol: 0.001,
      why: "Total ≈ N(1120, 16 × 64 = 1024), SD 32; z = 80/32 = 2.5; 1 − 0.9938 = 0.0062." },
    { id: "s1t09-L5-8", level: 5, type: "msq", marks: 2, q: "p̂ = 0.3 from n = 100 gives the 95% CI (0.210, 0.390). Which are TRUE?", options: ["The margin of error is about 0.09", "The interval contains 0.4", "Doubling n to 200 would halve the margin", "A 90% CI from the same data would be narrower"], answer: [0, 3],
      why: "Margin = 1.96 × √(0.21/100) = 0.0898. 0.4 > 0.39, so it is outside. Doubling n divides the margin by √2, not 2; quadrupling halves it. Lower confidence narrows the interval." },
  ]
};

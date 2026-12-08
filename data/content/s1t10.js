// Topic pack: s1t10 Hypothesis testing: z-test, t-test, chi-squared test
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s1t10"] = {
  id: "s1t10",
  title: "Hypothesis testing: z-test, t-test, chi-squared test",
  whyItMatters: "This closes Section 1. GATE asks you to compute a test statistic, compare it with a given critical value or convert it to a p-value, and state the decision, or to reason about Type I/II errors and power. The chi-squared test also appears as 'is this feature independent of the label?' in ML-flavoured questions.",

  surveyQuestions: [
    "What are H₀, H₁, α, the p-value and the decision rule, in one sentence each?",
    "Which error is Type I, which is Type II, and what is power?",
    "When is it a z-test, when a t-test, and what are the degrees of freedom?",
    "How do I compute a chi-squared statistic, and what are its degrees of freedom for goodness-of-fit and for independence?",
    "How does a two-tailed test at level α relate to a (1 − α) confidence interval?"
  ],

  mindmap: {
    label: "Hypothesis testing",
    children: [
      { label: "Framework", children: [
        { label: "H₀ (status quo) vs H₁ (claim)" },
        { label: "α = significance = P(Type I)" },
        { label: "p-value = P(statistic at least this extreme | H₀)" },
        { label: "reject H₀ iff p < α iff |stat| > critical" },
        { label: "one-tailed vs two-tailed" }
      ]},
      { label: "Errors & power", children: [
        { label: "Type I: reject true H₀, prob α" },
        { label: "Type II: keep false H₀, prob β" },
        { label: "power = 1 − β" },
        { label: "↑n ⇒ ↑power; ↓α ⇒ ↑β" }
      ]},
      { label: "z-test (σ known)", children: [
        { label: "z = (x̄ − μ₀)/(σ/√n)" },
        { label: "critical: 1.645 (1-tail 5%), 1.96 (2-tail 5%), 2.576 (2-tail 1%)" },
        { label: "proportion: z = (p̂ − p₀)/√(p₀(1−p₀)/n)" },
        { label: "two-sample: SE = √(σ₁²/n₁ + σ₂²/n₂)" }
      ]},
      { label: "t-test (σ unknown)", children: [
        { label: "t = (x̄ − μ₀)/(s/√n), df n−1" },
        { label: "paired: t on the differences" },
        { label: "critical t > z for small n" }
      ]},
      { label: "Chi-squared tests", children: [
        { label: "χ² = Σ (O − E)²/E" },
        { label: "goodness of fit: df = k − 1 − (params estimated)" },
        { label: "independence r×c: df = (r−1)(c−1), E = row·col/N" },
        { label: "always right-tailed" },
        { label: "critical at 5%: 3.841, 5.991, 7.815, 9.488 (df 1–4)" }
      ]},
      { label: "Links & traps", children: [
        { label: "2-tail test at α ⇔ (1−α) CI excludes μ₀" },
        { label: "p-value ≠ P(H₀ true)" },
        { label: "'fail to reject' ≠ 'accept'" },
        { label: "many tests ⇒ inflated Type I" }
      ]}
    ]
  },

  notes: [
    { cue: "The framework", items: [
      { t: "def", x: "H₀ is the default (no effect, μ = μ₀); H₁ is what you hope to show (μ ≠ μ₀ two-tailed, μ > μ₀ or μ < μ₀ one-tailed). Fix α (usually 0.05), compute a test statistic, then either compare it with a critical value or compute the p-value = P(a statistic at least this extreme | H₀ true). Reject H₀ when p < α, equivalently when the statistic passes the critical value." },
      { t: "trap", x: "A p-value is computed ASSUMING H₀; it is not P(H₀ is true) and p < 0.05 does not 'prove' H₁. Smaller p = stronger evidence against H₀. 'Fail to reject' is not 'accept H₀'." },
      { t: "example", x: "Two-tailed p-value from z: 2(1 − Φ(|z|)). z = 2.5 ⇒ 2(1 − 0.9938) = 0.0124. z = ±2 ⇒ 0.0456. One-tailed: 1 − Φ(z)." }
    ]},
    { cue: "Errors and power", items: [
      { t: "def", x: "Type I error: rejecting a true H₀; its probability is α. Type II error: failing to reject a false H₀; probability β (depends on the true parameter). Power = 1 − β = P(reject H₀ | H₁ true)." },
      { t: "formula", x: "Lowering α lowers Type I but raises β (less power); increasing n raises power; a larger true effect raises power. Running many tests without correction inflates the overall Type I rate." },
      { t: "example", x: "H₀: μ = 50 vs H₁: μ = 53, σ = 10, n = 25, α = 0.05 one-tailed. Reject when x̄ > 50 + 1.645(2) = 53.29. β = P(x̄ < 53.29 | μ = 53) = Φ(0.29/2) = Φ(0.145) ≈ 0.558; power ≈ 0.442." }
    ]},
    { cue: "z-tests", items: [
      { t: "formula", x: "One-sample mean, σ known: z = (x̄ − μ₀)/(σ/√n). Critical values: one-tailed 5% → 1.645; two-tailed 5% → 1.96; two-tailed 1% → 2.576. Proportion: z = (p̂ − p₀)/√(p₀(1 − p₀)/n) using the HYPOTHESISED p₀ in the SE. Two independent samples with known σ: z = (x̄₁ − x̄₂)/√(σ₁²/n₁ + σ₂²/n₂)." },
      { t: "example", x: "x̄ = 52, μ₀ = 50, σ = 8, n = 16 ⇒ z = 2/2 = 1. x̄ = 49, μ₀ = 50, σ = 4, n = 64 ⇒ z = −1/0.5 = −2 ⇒ two-tailed p = 0.0456 ⇒ reject at 5%. 60 heads in 100 ⇒ z = 0.1/0.05 = 2. x̄₁ = 100, x̄₂ = 96, σ = 8, n = 32 each ⇒ SE = √(2 + 2) = 2 ⇒ z = 2." }
    ]},
    { cue: "t-tests", items: [
      { t: "formula", x: "σ unknown: t = (x̄ − μ₀)/(s/√n) with n − 1 degrees of freedom; compare with t_{α/2, n−1} (two-tailed) or t_{α, n−1}. Paired data: take the differences d_i and run a one-sample t on them with df n − 1. For large n the t-test and z-test agree." },
      { t: "example", x: "x̄ = 105, μ₀ = 100, s = 15, n = 9 ⇒ t = 5/5 = 1. n = 16, t = 2.0, critical t₀.₀₂₅,₁₅ = 2.131 ⇒ fail to reject. Paired differences 2, 3, 1, 4, 5: mean 3, s² = 10/4 = 2.5, t = 3/(1.581/√5) = 3/0.707 = 4.24 with df 4." },
      { t: "def", x: "Which test: before/after on the SAME subjects → paired t; two unrelated groups → two-sample t (or z with known σ); counts in categories → chi-squared." }
    ]},
    { cue: "Chi-squared tests", items: [
      { t: "formula", x: "χ² = Σ (O − E)²/E over all cells, compared with the RIGHT tail of χ²_df. Goodness of fit: df = k − 1 − m where k = categories and m = parameters estimated from the data (e.g. a fitted Poisson λ costs one df). Independence in an r × c table: E_ij = (row total)(column total)/N, df = (r − 1)(c − 1)." },
      { t: "example", x: "Die rolled 60 times, counts 8, 12, 10, 9, 11, 10, expected 10 each: χ² = (4 + 4 + 0 + 1 + 1 + 0)/10 = 1.0, df 5, far below 11.07 ⇒ fair. Mendel 3:1 with 160/40 observed vs 150/50 expected: χ² = 100/150 + 100/50 = 2.667, df 1, below 3.841 ⇒ consistent." },
      { t: "example", x: "2 × 2 table 30, 20 / 20, 30 with all margins 50: every E = 25, χ² = 4 × 25/25 = 4 > 3.841 ⇒ reject independence at 5%. A 3 × 4 table has df 6; a 2 × 3 table has df 2 (critical 5.991)." },
      { t: "trap", x: "Chi-squared tests are always right-tailed, use counts (never percentages), and need expected counts of at least about 5 per cell." }
    ]},
    { cue: "Connections", items: [
      { t: "formula", x: "A two-tailed test of μ = μ₀ at level α rejects exactly when the (1 − α) confidence interval excludes μ₀. The two are the same calculation viewed from different sides." },
      { t: "formula", x: "z² for one standard-normal statistic equals a χ²₁ statistic: the 2 × 2 independence test and the two-proportion z-test give z² = χ² and the same p-value." }
    ]}
  ],

  summary: "Set H₀/H₁ and α; reject H₀ when the p-value is below α or the statistic passes the critical value; p is computed assuming H₀ and is not P(H₀). Type I has probability α; Type II has probability β; power = 1 − β, raised by larger n or larger effect, lowered by smaller α. z = (x̄ − μ₀)/(σ/√n) when σ is known (1.645 one-tail, 1.96 two-tail at 5%; 2.576 at 1%); proportions use p₀ in the SE; two samples use √(σ₁²/n₁ + σ₂²/n₂). t = (x̄ − μ₀)/(s/√n) with df n − 1 when σ is unknown; paired data → t on differences. χ² = Σ(O − E)²/E, right-tailed, df k − 1 − m for goodness of fit and (r − 1)(c − 1) for independence (E = row × col/N). A two-tailed test at α matches the (1 − α) CI.",

  examples: [
    { q: "A process should give μ = 50. A sample of 64 has x̄ = 49 with σ = 4 known. Test at α = 0.05 (two-tailed). Use Φ(2) = 0.9772.",
      a: "z = (49 − 50)/(4/8) = −2. Two-tailed p = 2(1 − 0.9772) = 0.0456 < 0.05 (equivalently |z| = 2 > 1.96): reject H₀. The 95% CI 49 ± 0.98 = (48.02, 49.98) excludes 50, the same conclusion." },
    { q: "Paired before/after differences are 2, 3, 1, 4, 5. Test whether the mean difference is 0 at α = 0.05. Use t₀.₀₂₅,₄ = 2.776.",
      a: "d̄ = 3, s² = (1 + 0 + 4 + 1 + 4)/4 = 2.5, s = 1.581, SE = 1.581/√5 = 0.707. t = 3/0.707 = 4.24 > 2.776 with 4 df: reject H₀; the treatment changed the mean." },
    { q: "A 2 × 2 table has counts 30, 20 in row 1 and 20, 30 in row 2. Test independence at α = 0.05 (critical 3.841).",
      a: "All margins are 50, N = 100, so every expected count is 50 × 50/100 = 25. χ² = 4 × (5²/25) = 4 with df (2−1)(2−1) = 1. 4 > 3.841: reject independence; the row and column variables are associated." }
  ],

  videos: [
    { title: "NPTEL (IIT Madras) Introduction to Probability and Statistics, Prof. G. Srinivasan — hypothesis testing: z, t and chi-squared tests", url: "https://onlinecourses.nptel.ac.in/noc21_ma01/preview", note: "Engineering-style worked tests with table lookups." },
    { title: "NPTEL (IIT Kanpur) Essentials of Data Science with R — testing of hypotheses lectures (second half of the course)", url: "https://archive.nptel.ac.in/courses/111104146", note: "Covers errors, power, one- and two-sample tests, chi-squared." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official syllabus-line → lecture index." }
  ],

  flashcards: [
    { f: "Type I vs Type II error", b: "I: reject a true H₀ (prob α). II: keep a false H₀ (prob β)" },
    { f: "Power = ?", b: "1 − β = P(reject H₀ | H₁ true); rises with n and effect size" },
    { f: "p-value definition", b: "P(statistic at least as extreme as observed | H₀ true)" },
    { f: "Decision rule", b: "reject H₀ iff p < α iff statistic beyond the critical value" },
    { f: "z-test statistic for a mean", b: "(x̄ − μ₀)/(σ/√n), σ known" },
    { f: "z critical values", b: "1.645 (one-tail 5%), 1.96 (two-tail 5%), 2.576 (two-tail 1%)" },
    { f: "Two-tailed p from z", b: "2(1 − Φ(|z|))" },
    { f: "z-test for a proportion", b: "(p̂ − p₀)/√(p₀(1−p₀)/n) — use p₀ in the SE" },
    { f: "t-test statistic and df", b: "(x̄ − μ₀)/(s/√n), df = n − 1" },
    { f: "Paired t-test", b: "one-sample t on the differences, df = n − 1" },
    { f: "Chi-squared statistic", b: "Σ (O − E)²/E, right-tailed" },
    { f: "df: goodness of fit", b: "k − 1 − (number of parameters estimated)" },
    { f: "df: independence r×c; expected counts", b: "(r−1)(c−1); E = row·col/N" },
    { f: "χ² critical values at 5% (df 1, 2, 3, 4)", b: "3.841, 5.991, 7.815, 9.488" },
    { f: "Test ⇔ CI link", b: "two-tailed test at α rejects μ₀ iff the (1−α) CI excludes μ₀" },
    { f: "Does lowering α change β?", b: "Yes: lower α ⇒ higher β (less power), other things fixed" }
  ],

  questions: [
    // ---------- Level 1 ----------
    { id: "s1t10-L1-1", level: 1, type: "mcq", marks: 1, q: "A Type I error is", options: ["rejecting H₀ when it is true", "failing to reject H₀ when it is false", "rejecting H₁ when it is true", "choosing the wrong test"], answer: 0,
      why: "Type I = false alarm, with probability α." },
    { id: "s1t10-L1-2", level: 1, type: "mcq", marks: 1, q: "If the p-value is smaller than the significance level α, you should", options: ["accept H₀", "reject H₀", "increase the sample", "conclude H₀ is true with probability p"], answer: 1,
      why: "Small p means the data would be unusual under H₀; reject at level α." },
    { id: "s1t10-L1-3", level: 1, type: "mcq", marks: 1, q: "A z-test for a mean (rather than a t-test) is appropriate when", options: ["σ is known (or n is large)", "the sample is paired", "the data are categorical", "σ is unknown and n is small"], answer: 0,
      why: "Known σ (or a large sample making s ≈ σ) justifies the normal reference distribution." },
    { id: "s1t10-L1-4", level: 1, type: "nat", marks: 1, q: "x̄ = 53, μ₀ = 50, σ = 12, n = 36. The z statistic is ______.", answer: 1.5, tol: 0.001,
      why: "(53 − 50)/(12/6) = 3/2 = 1.5." },
    { id: "s1t10-L1-5", level: 1, type: "mcq", marks: 1, q: "The degrees of freedom of a one-sample t-test with n = 10 are", options: ["10", "9", "8", "1"], answer: 1,
      why: "One degree of freedom is spent estimating the mean, leaving n − 1 = 9." },
    { id: "s1t10-L1-6", level: 1, type: "mcq", marks: 1, q: "A chi-squared test of independence on a 3 × 4 contingency table has degrees of freedom", options: ["12", "11", "6", "7"], answer: 2,
      why: "(3 − 1)(4 − 1) = 6." },

    // ---------- Level 2 ----------
    { id: "s1t10-L2-1", level: 2, type: "nat", marks: 1, q: "A two-tailed z-test gives z = 2.5. Using Φ(2.5) = 0.9938, the p-value is ______. (3 decimal places)", answer: 0.012, tol: 0.002,
      why: "2(1 − 0.9938) = 0.0124." },
    { id: "s1t10-L2-2", level: 2, type: "mcq", marks: 1, q: "H₁: μ > 50 (one-tailed), z = 1.8, α = 0.05, critical value 1.645. The decision is", options: ["reject H₀", "fail to reject H₀", "accept H₁ with probability 0.95", "the test is inconclusive"], answer: 0,
      why: "1.8 > 1.645 puts the statistic in the rejection region." },
    { id: "s1t10-L2-3", level: 2, type: "nat", marks: 1, q: "x̄ = 110, μ₀ = 100, s = 25, n = 16. The t statistic is ______.", answer: 1.6, tol: 0.001,
      why: "(110 − 100)/(25/4) = 10/6.25 = 1.6." },
    { id: "s1t10-L2-4", level: 2, type: "mcq", marks: 1, q: "The power of a test is", options: ["P(reject H₀ | H₀ true)", "P(reject H₀ | H₁ true)", "P(fail to reject H₀ | H₁ true)", "1 − α"], answer: 1,
      why: "Power = 1 − β, the chance of detecting a real effect." },
    { id: "s1t10-L2-5", level: 2, type: "nat", marks: 2, q: "A die is rolled 120 times with observed counts 15, 25, 20, 18, 22, 20 for faces 1–6. The chi-squared goodness-of-fit statistic (expected 20 each) is ______. (1 decimal place)", answer: 2.9, tol: 0.01,
      why: "(25 + 25 + 0 + 4 + 4 + 0)/20 = 58/20 = 2.9." },
    { id: "s1t10-L2-6", level: 2, type: "mcq", marks: 1, q: "A goodness-of-fit test of whether a six-sided die is fair (six categories, no parameter estimated) has degrees of freedom", options: ["6", "5", "n − 1 where n is the number of rolls", "1"], answer: 1,
      why: "k − 1 = 6 − 1 = 5; the number of rolls does not enter the df." },
    { id: "s1t10-L2-7", level: 2, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Decreasing α reduces the probability of a Type I error", "Decreasing α (other things fixed) increases the probability of a Type II error", "The p-value is the probability that H₀ is true", "A larger sample size increases α"], answer: [0, 1],
      why: "p is computed under H₀, not a probability about H₀. α is chosen by the analyst and does not depend on n (larger n raises POWER, not α)." },

    // ---------- Level 3 ----------
    { id: "s1t10-L3-1", level: 3, type: "nat", marks: 2, q: "x̄ = 51.5, μ₀ = 50, σ = 6, n = 36, two-tailed test. Using Φ(1.5) = 0.9332, the p-value is ______. (3 decimal places)", answer: 0.134, tol: 0.003,
      why: "z = 1.5/1 = 1.5; p = 2(1 − 0.9332) = 0.1336." },
    { id: "s1t10-L3-2", level: 3, type: "mcq", marks: 1, q: "A two-tailed z-test gives a p-value of 0.21. At α = 0.05 the decision is", options: ["fail to reject H₀", "reject H₀", "reject H₀ at α = 0.10", "accept H₁"], answer: 0,
      why: "0.21 exceeds 0.05 (and 0.10), so the result is not significant at either level." },
    { id: "s1t10-L3-3", level: 3, type: "nat", marks: 2, q: "H₀: p = 0.5. A coin gives 65 heads in 100 tosses. The z statistic for the proportion (use p₀ in the standard error) is ______.", answer: 3, tol: 0.001,
      why: "(0.65 − 0.5)/√(0.25/100) = 0.15/0.05 = 3." },
    { id: "s1t10-L3-4", level: 3, type: "mcq", marks: 2, q: "One-sample t-test, n = 10, t = 2.5, two-tailed α = 0.05, critical t₀.₀₂₅,₉ = 2.262. The decision is", options: ["reject H₀", "fail to reject H₀", "fail to reject because 2.5 < 2.576", "undefined: n is too small"], answer: 0,
      why: "2.5 > 2.262. Comparing with the 1% z value 2.576 is the wrong reference for a 5% t-test." },
    { id: "s1t10-L3-5", level: 3, type: "nat", marks: 2, q: "A 2 × 2 table has counts 40 and 10 in row 1, and 25 and 25 in row 2. The chi-squared statistic for independence (no continuity correction) is ______. (2 decimal places)", answer: 9.89, tol: 0.03,
      why: "Row totals 50, 50; column totals 65, 35; N = 100. Expected 32.5, 17.5, 32.5, 17.5. χ² = 2(7.5²/32.5) + 2(7.5²/17.5) = 3.46 + 6.43 = 9.89." },
    { id: "s1t10-L3-6", level: 3, type: "mcq", marks: 1, q: "A chi-squared test of independence gives χ² = 3.2 on 1 degree of freedom. With critical value 3.841 at α = 0.05, the conclusion is", options: ["fail to reject independence", "reject independence: the variables are associated", "the test is invalid", "reject independence at α = 0.01"], answer: 0,
      why: "3.2 < 3.841, so there is not enough evidence against independence at 5% (and certainly not at 1%)." },
    { id: "s1t10-L3-7", level: 3, type: "msq", marks: 2, q: "For a two-tailed test at α = 0.05, which results lead to rejecting H₀?", options: ["z = −2.1", "z = 1.5", "p-value = 0.03", "p-value = 0.07"], answer: [0, 2],
      why: "|−2.1| > 1.96 and 0.03 < 0.05 reject; 1.5 and 0.07 do not." },

    // ---------- Level 4 ----------
    { id: "s1t10-L4-1", level: 4, type: "nat", marks: 2, q: "H₀: μ = 100 vs H₁: μ = 104, σ = 8, n = 16, one-tailed test at α = 0.05 (reject when z > 1.645). Using Φ(0.355) = 0.639, the probability of a Type II error β is ______. (3 decimal places)", answer: 0.361, tol: 0.005,
      why: "Reject when x̄ > 100 + 1.645(2) = 103.29. β = P(x̄ < 103.29 | μ = 104) = Φ((103.29 − 104)/2) = Φ(−0.355) = 1 − 0.639 = 0.361." },
    { id: "s1t10-L4-2", level: 4, type: "mcq", marks: 1, q: "A test has Type II error probability β = 0.2 at the alternative of interest. Its power there is", options: ["0.8", "0.2", "0.05", "0.95"], answer: 0,
      why: "Power = 1 − β = 0.8. α plays no role in this relation." },
    { id: "s1t10-L4-3", level: 4, type: "nat", marks: 2, q: "Paired differences: 3, 5, 2, 6, 4. The paired t statistic for H₀: mean difference = 0 is ______. (2 decimal places)", answer: 5.66, tol: 0.03,
      why: "d̄ = 4, s² = (1 + 1 + 4 + 4 + 0)/4 = 2.5, SE = √2.5/√5 = 0.7071, t = 4/0.7071 = 5.66." },
    { id: "s1t10-L4-4", level: 4, type: "mcq", marks: 1, q: "A 95% confidence interval for μ excludes μ₀. Then a two-tailed test of H₀: μ = μ₀ at α = 0.05", options: ["rejects H₀", "fails to reject H₀", "needs the p-value to decide", "is not related to the interval"], answer: 0,
      why: "The two procedures are equivalent: excluding μ₀ from the CI is the same as |z| > 1.96." },
    { id: "s1t10-L4-5", level: 4, type: "nat", marks: 2, q: "A goodness-of-fit test compares observed counts in 5 categories with a Poisson model whose λ was estimated from the data. The degrees of freedom are ______.", answer: 3, tol: 0.001,
      why: "k − 1 − m = 5 − 1 − 1 = 3." },
    { id: "s1t10-L4-6", level: 4, type: "mcq", marks: 1, q: "Which practice INFLATES the overall Type I error rate?", options: ["Running many hypothesis tests without any correction", "Increasing the sample size", "Lowering α from 0.05 to 0.01", "Using a t-test instead of a z-test"], answer: 0,
      why: "Each test has its own α; twenty tests at 5% expect one false rejection even if every H₀ is true." },
    { id: "s1t10-L4-7", level: 4, type: "msq", marks: 2, q: "Which statements about p-values are TRUE?", options: ["The p-value is computed assuming H₀ is true", "p < 0.05 proves that H₁ is true", "A smaller p-value is stronger evidence against H₀", "For a fixed effect, the p-value depends on the sample size"], answer: [0, 2, 3],
      why: "Nothing is proved; p only quantifies surprise under H₀. Larger n makes the same effect more surprising, lowering p." },

    // ---------- Level 5 boss ----------
    { id: "s1t10-L5-1", level: 5, type: "mcq", marks: 1, q: "H₀: μ = 10 vs H₁: μ ≠ 10, z = 1.5, α = 0.05. The decision is", options: ["fail to reject H₀", "reject H₀", "reject H₀ at 10% only if one-tailed", "accept H₁"], answer: 0,
      why: "|z| = 1.5 is below the two-tailed critical value 1.96, so the result is not significant at 5%." },
    { id: "s1t10-L5-2", level: 5, type: "nat", marks: 1, q: "x̄ = 78, μ₀ = 75, σ = 9. The smallest sample size for which a one-tailed test (H₁: μ > 75, reject when z ≥ 1.645) rejects H₀ is ______.", answer: 25, tol: 0.5,
      why: "3√n/9 ≥ 1.645 ⇒ √n ≥ 4.935 ⇒ n ≥ 24.4, so n = 25." },
    { id: "s1t10-L5-3", level: 5, type: "nat", marks: 2, q: "Two independent samples: x̄₁ = 52, x̄₂ = 49, σ₁ = σ₂ = 6, n₁ = n₂ = 36. Using Φ(2.12) = 0.983, the two-tailed p-value for H₀: μ₁ = μ₂ is ______. (3 decimal places)", answer: 0.034, tol: 0.003,
      why: "SE = √(36/36 + 36/36) = √2 = 1.414; z = 3/1.414 = 2.12; p = 2(1 − 0.983) = 0.034." },
    { id: "s1t10-L5-4", level: 5, type: "mcq", marks: 2, q: "A chi-squared test of independence on a 2 × 3 table gives χ² = 7.2. With critical value 5.991 at α = 0.05, the conclusion is", options: ["reject independence; the variables are associated", "fail to reject independence", "the test has 6 degrees of freedom so the critical value is wrong", "accept H₀ because 7.2 < 12.59"], answer: 0,
      why: "df = (2−1)(3−1) = 2 and 7.2 > 5.991." },
    { id: "s1t10-L5-5", level: 5, type: "nat", marks: 2, q: "A 1:1 ratio is expected among 100 seeds. Observed counts are 58 and 42. The chi-squared goodness-of-fit statistic is ______. (2 decimal places)", answer: 2.56, tol: 0.01,
      why: "Expected 50 and 50: 8²/50 + 8²/50 = 1.28 + 1.28 = 2.56, df 1, below 3.841." },
    { id: "s1t10-L5-6", level: 5, type: "mcq", marks: 1, q: "To compare measurements taken before and after a treatment on the SAME subjects, the appropriate test is", options: ["a paired t-test", "a two-sample z-test", "a chi-squared test of independence", "a one-sample test on the 'after' values"], answer: 0,
      why: "The natural unit is the within-subject difference; pairing removes between-subject variation." },
    { id: "s1t10-L5-7", level: 5, type: "nat", marks: 2, q: "n = 25, x̄ = 12.5, s = 2.5. Using t₀.₀₂₅,₂₄ = 2.064, the LOWER limit of the 95% CI for μ is ______. (2 decimal places)", answer: 11.47, tol: 0.02,
      why: "SE = 2.5/5 = 0.5; 12.5 − 2.064 × 0.5 = 11.468. Since 11.5 lies inside the CI, a two-tailed test of μ = 11.5 would NOT reject at 5% (t = 2 < 2.064)." },
    { id: "s1t10-L5-8", level: 5, type: "msq", marks: 2, q: "Two-tailed tests at α = 0.01 (critical z = 2.576). Which conclusions are correct?", options: ["z = 2.4: fail to reject H₀", "z = −2.7: reject H₀", "p-value = 0.008: reject H₀", "p-value = 0.02: reject H₀"], answer: [0, 1, 2],
      why: "|z| = 2.4 < 2.576 → fail to reject; |z| = 2.7 > 2.576 → reject; p = 0.008 < 0.01 → reject; p = 0.02 > 0.01 → fail to reject at the 1 % level (it would reject at 5 %)." }
  ]
};

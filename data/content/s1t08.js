// Topic pack: s1t08 Normal, standard normal, t and chi-squared distributions
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s1t08"] = {
  id: "s1t08",
  title: "Normal, standard normal, t and chi-squared distributions",
  whyItMatters: "Standardising to Z and reading a few table values is the core skill for CLT, confidence intervals and every z/t test. t and chi-squared appear as the sampling distributions behind the tests in the next two topics, and chi-squared also shows up in the independence test. Questions give the table values; you must know what to do with them.",

  surveyQuestions: [
    "How do I convert any normal question into a standard-normal one?",
    "Which Φ values should I know cold: Φ(1), Φ(1.645), Φ(1.96), Φ(2), Φ(2.576), Φ(3)?",
    "What is the distribution of a sum or difference of independent normals, and of the sample mean?",
    "How is the t distribution related to the normal, and when is it used?",
    "What is a chi-squared variable made of, and what are its mean and variance?"
  ],

  mindmap: {
    label: "Normal family",
    children: [
      { label: "Normal N(μ, σ²)", children: [
        { label: "bell curve, symmetric about μ" },
        { label: "mean = median = mode = μ" },
        { label: "68–95–99.7 rule (1σ, 2σ, 3σ)" },
        { label: "Z = (X − μ)/σ ~ N(0,1)" }
      ]},
      { label: "Standard normal tables", children: [
        { label: "Φ(z) = P(Z ≤ z); Φ(−z) = 1 − Φ(z)" },
        { label: "Φ(1) = .8413, Φ(1.5) = .9332, Φ(2) = .9772, Φ(2.5) = .9938, Φ(3) = .9987" },
        { label: "z_{.05} = 1.645, z_{.025} = 1.96, z_{.005} = 2.576" },
        { label: "P(|Z| > 2) = .0456, P(|Z| > 1.96) = .05" }
      ]},
      { label: "Combining normals", children: [
        { label: "aX + b ~ N(aμ + b, a²σ²)" },
        { label: "X ± Y (indep) ~ N(μ_X ± μ_Y, σ_X² + σ_Y²)" },
        { label: "Σ of n iid ~ N(nμ, nσ²)" },
        { label: "x̄ ~ N(μ, σ²/n) exactly for normal data" }
      ]},
      { label: "Chi-squared χ²_k", children: [
        { label: "sum of k squared iid N(0,1)" },
        { label: "mean k, variance 2k" },
        { label: "(n−1)s²/σ² ~ χ²_{n−1}" },
        { label: "right-skewed, non-negative" },
        { label: "χ²_{.05}: 3.841 (1 df), 5.991 (2), 7.815 (3)" }
      ]},
      { label: "Student's t_ν", children: [
        { label: "T = Z / √(χ²_ν / ν)" },
        { label: "(x̄ − μ)/(s/√n) ~ t_{n−1}" },
        { label: "symmetric, mean 0, heavier tails" },
        { label: "ν → ∞: becomes N(0,1)" },
        { label: "t_{.025,9} = 2.262 > 1.96" }
      ]},
      { label: "Traps", children: [
        { label: "N(μ, σ²): second parameter is VARIANCE" },
        { label: "X/Y of normals is NOT normal" },
        { label: "nX ≠ sum of n copies (var n²σ² vs nσ²)" }
      ]}
    ]
  },

  notes: [
    { cue: "Normal distribution", items: [
      { t: "def", x: "X ~ N(μ, σ²) has density (1/(σ√2π)) exp(−(x−μ)²/(2σ²)): symmetric about μ, so mean = median = mode. GATE writes the second parameter as the VARIANCE σ²; N(100, 16) has SD 4." },
      { t: "formula", x: "Standardise: Z = (X − μ)/σ ~ N(0, 1), so P(X < x) = Φ((x − μ)/σ). Φ(−z) = 1 − Φ(z). Roughly 68% of values lie within 1σ, 95% within 2σ (95.44%), 99.7% within 3σ." },
      { t: "formula", x: "Table values worth knowing: Φ(0.5) = 0.6915, Φ(1) = 0.8413, Φ(1.5) = 0.9332, Φ(1.645) = 0.95, Φ(1.96) = 0.975, Φ(2) = 0.9772, Φ(2.5) = 0.9938, Φ(2.576) = 0.995, Φ(3) = 0.9987. Exam questions usually supply the value they need; these let you sanity-check." },
      { t: "example", x: "N(70, 100): P(60 < X < 85) = Φ(1.5) − Φ(−1) = 0.9332 − 0.1587 = 0.7745. Top 5% cutoff of N(500, 100²): 500 + 1.645(100) = 664.5. N(μ, 9) with P(X > 10) = 0.1587 ⇒ (10 − μ)/3 = 1 ⇒ μ = 7." }
    ]},
    { cue: "Combining normals", items: [
      { t: "formula", x: "Linear maps stay normal: aX + b ~ N(aμ + b, a²σ²). Independent normals add: X + Y ~ N(μ_X + μ_Y, σ_X² + σ_Y²) and X − Y ~ N(μ_X − μ_Y, σ_X² + σ_Y²) — the variances ADD in both cases." },
      { t: "formula", x: "n iid N(μ, σ²): the sum is N(nμ, nσ²) and the sample mean x̄ is N(μ, σ²/n), exactly, for any n. SD of x̄ = σ/√n (standard error)." },
      { t: "trap", x: "nX (one variable scaled) has variance n²σ²; X₁ + … + Xₙ (n independent copies) has variance nσ². Also, X/Y for independent standard normals is Cauchy, which has no mean." },
      { t: "example", x: "X₁..X₄ iid N(2, 1): S ~ N(8, 4), P(S > 10) = 1 − Φ(1) = 0.1587. n = 25 from N(μ, 100): P(|x̄ − μ| < 4) = P(|Z| < 2) = 0.9544." }
    ]},
    { cue: "Chi-squared", items: [
      { t: "def", x: "If Z₁, …, Z_k are iid N(0,1), then Σ Z_i² ~ χ²_k (k degrees of freedom). Mean k, variance 2k, support [0, ∞), right-skewed, approaching normal for large k. Z² alone is χ²₁ with mean 1 and variance 2." },
      { t: "formula", x: "For a normal sample, (n − 1)s²/σ² ~ χ²_{n−1}, independent of x̄. Hence E[s²] = σ² and Var(s²) = 2σ⁴/(n − 1). Critical values at α = 0.05: χ²₁ = 3.841, χ²₂ = 5.991, χ²₃ = 7.815, χ²₄ = 9.488." },
      { t: "example", x: "P(Z² > 3.841) = P(|Z| > 1.96) = 0.05. For n = 5 and σ² = 4: Var(s²) = 2·16/4 = 8." }
    ]},
    { cue: "Student's t", items: [
      { t: "def", x: "T = Z/√(V/ν) with Z ~ N(0,1) and V ~ χ²_ν independent is t_ν. Symmetric about 0 with heavier tails than the normal; variance ν/(ν−2) for ν > 2; as ν → ∞ it becomes N(0,1). Used when σ is unknown and replaced by s: (x̄ − μ)/(s/√n) ~ t_{n−1} for normal data." },
      { t: "formula", x: "Heavier tails mean larger critical values: t_{0.025, 9} = 2.262, t_{0.025, 15} = 2.131, t_{0.025, 24} = 2.064 versus z_{0.025} = 1.96. The smaller the df, the larger P(|T| > 2)." },
      { t: "trap", x: "'t_5 has mean 5' is wrong: every t distribution is centred at 0. The subscript is degrees of freedom, not the mean." }
    ]},
    { cue: "Reading questions", items: [
      { t: "trap", x: "'Within 2 SD' = P(|Z| < 2) = 0.9544; 'outside 2 SD' = 0.0456 — two tails. 'More than 2 SD above' = 0.0228 — one tail. Read whether the question wants one tail or two." },
      { t: "example", x: "Bottles N(500, 4): reject outside 496–504 ⇒ |Z| > 2 ⇒ 0.0456. Demand N(200, 30²): stock for 97.72% service ⇒ z = 2 ⇒ 260." }
    ]}
  ],

  summary: "N(μ, σ²) is symmetric with mean = median = mode; standardise with Z = (X − μ)/σ and use Φ(−z) = 1 − Φ(z). Know Φ(1) = 0.8413, Φ(1.645) = 0.95, Φ(1.96) = 0.975, Φ(2) = 0.9772, Φ(2.576) = 0.995, Φ(3) = 0.9987 and the 68–95–99.7 rule. Linear maps and sums of independent normals stay normal; variances add for both sums and differences; x̄ ~ N(μ, σ²/n). χ²_k = sum of k squared standard normals, mean k, variance 2k, and (n−1)s²/σ² ~ χ²_{n−1}. t_ν = Z/√(χ²_ν/ν): symmetric, mean 0, heavier tails, larger critical values than z, tends to N(0,1) as ν grows; used when σ is unknown.",

  examples: [
    { q: "Test scores are N(500, 100²). What score marks the top 5%? Use Φ(1.645) = 0.95.",
      a: "Need P(X > x) = 0.05 ⇒ (x − 500)/100 = 1.645 ⇒ x = 664.5." },
    { q: "A filling machine produces N(500, 4) ml bottles (variance 4). Bottles outside 496–504 ml are rejected. What fraction is rejected? Use Φ(2) = 0.9772.",
      a: "SD = 2, so the limits are ±2σ: P(|Z| > 2) = 2(1 − 0.9772) = 0.0456, about 4.6%." },
    { q: "X₁, …, X₄ are iid N(2, 1). Find P(X₁ + X₂ + X₃ + X₄ > 10). Use Φ(1) = 0.8413.",
      a: "Sum ~ N(8, 4), SD 2. P(S > 10) = P(Z > 1) = 1 − 0.8413 = 0.1587." }
  ],

  videos: [
    { title: "Harvard Stat 110, Lecture 13 (Blitzstein): normal distribution, standardisation, properties", url: "https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo", note: "Lecture 14 derives the normal's mean and variance and sums of normals." },
    { title: "NPTEL (IIT Madras) Introduction to Probability and Statistics, Prof. G. Srinivasan — normal distribution and sampling distributions (t, chi-squared)", url: "https://onlinecourses.nptel.ac.in/noc21_ma01/preview", note: "Engineering examples with table lookups." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official syllabus-line → lecture index." }
  ],

  flashcards: [
    { f: "Standardisation", b: "Z = (X − μ)/σ ~ N(0,1); P(X < x) = Φ((x−μ)/σ)" },
    { f: "Φ(−z) = ?", b: "1 − Φ(z)" },
    { f: "Φ(1), Φ(2), Φ(3)", b: "0.8413, 0.9772, 0.9987" },
    { f: "Φ(1.645), Φ(1.96), Φ(2.576)", b: "0.95, 0.975, 0.995 (one-tail 5%, 2.5%, 0.5%)" },
    { f: "68–95–99.7 rule", b: "within 1σ: 68.3%; 2σ: 95.4%; 3σ: 99.7%" },
    { f: "N(μ, σ²): second parameter is…", b: "the VARIANCE (SD = σ)" },
    { f: "aX + b for X ~ N(μ, σ²)", b: "N(aμ + b, a²σ²)" },
    { f: "X − Y for independent normals", b: "N(μ_X − μ_Y, σ_X² + σ_Y²) — variances add" },
    { f: "Sample mean of n iid N(μ, σ²)", b: "N(μ, σ²/n), SE = σ/√n" },
    { f: "χ²_k definition, mean, variance", b: "Σ of k squared iid N(0,1); mean k; variance 2k" },
    { f: "(n−1)s²/σ² ~ ?", b: "χ²_{n−1} for a normal sample" },
    { f: "t_ν definition", b: "Z / √(χ²_ν / ν), Z and χ² independent" },
    { f: "t vs normal", b: "symmetric, mean 0, heavier tails, larger critical values; → N(0,1) as ν → ∞" },
    { f: "When to use t instead of z", b: "σ unknown (use s), especially for small n from a normal population" },
    { f: "P(|Z| > 2)", b: "0.0456 (two tails); one tail 0.0228" },
    { f: "Is X/Y normal for independent normals X, Y?", b: "No — the ratio is not normal and has no mean (only sums and linear maps stay normal)" }
  ],

  questions: [
    // ---------- Level 1 ----------
    { id: "s1t08-L1-1", level: 1, type: "mcq", marks: 1, q: "The standard normal distribution has mean and variance", options: ["0 and 1", "1 and 0", "0 and 0", "1 and 1"], answer: 0,
      why: "N(0, 1) by definition." },
    { id: "s1t08-L1-2", level: 1, type: "nat", marks: 1, q: "X ~ N(50, 25) (variance 25). The z-score of the value 60 is ______.", answer: 2, tol: 0.001,
      why: "SD = 5; (60 − 50)/5 = 2." },
    { id: "s1t08-L1-3", level: 1, type: "mcq", marks: 1, q: "Given Φ(1.96) = 0.975, Φ(−1.96) equals", options: ["0.975", "0.025", "0.05", "0.5"], answer: 1,
      why: "Symmetry: Φ(−z) = 1 − Φ(z) = 0.025." },
    { id: "s1t08-L1-4", level: 1, type: "mcq", marks: 1, q: "For a normal distribution, the fraction of values within one standard deviation of the mean is about", options: ["50%", "68%", "95%", "99.7%"], answer: 1,
      why: "The 68–95–99.7 rule." },
    { id: "s1t08-L1-5", level: 1, type: "mcq", marks: 1, q: "A chi-squared distribution with k degrees of freedom has mean", options: ["k", "2k", "√k", "k/2"], answer: 0,
      why: "Each Z_i² has mean 1; the sum of k has mean k (variance 2k)." },
    { id: "s1t08-L1-6", level: 1, type: "mcq", marks: 1, q: "As the degrees of freedom tend to infinity, the t distribution approaches the", options: ["chi-squared distribution", "standard normal distribution", "uniform distribution", "exponential distribution"], answer: 1,
      why: "s converges to σ, so the t statistic behaves like a z statistic." },

    // ---------- Level 2 ----------
    { id: "s1t08-L2-1", level: 2, type: "nat", marks: 1, q: "X ~ N(100, 16) (variance 16). Using Φ(0.5) = 0.6915, P(X < 102) = ______. (3 decimal places)", answer: 0.692, tol: 0.002,
      why: "SD 4; (102 − 100)/4 = 0.5; Φ(0.5) = 0.6915." },
    { id: "s1t08-L2-2", level: 2, type: "nat", marks: 1, q: "Z ~ N(0, 1). Using Φ(1.96) = 0.975, P(|Z| < 1.96) = ______.", answer: 0.95, tol: 0.002,
      why: "0.975 − 0.025 = 0.95." },
    { id: "s1t08-L2-3", level: 2, type: "mcq", marks: 1, q: "X ~ N(10, 4) (variance 4). Using Φ(1.5) = 0.9332, P(X > 13) equals", options: ["0.9332", "0.0668", "0.1587", "0.0228"], answer: 1,
      why: "SD 2; z = 1.5; 1 − 0.9332 = 0.0668." },
    { id: "s1t08-L2-4", level: 2, type: "nat", marks: 1, q: "Z ~ N(0, 1). Using Φ(1) = 0.8413 and Φ(2) = 0.9772, P(−1 < Z < 2) = ______. (3 decimal places)", answer: 0.819, tol: 0.003,
      why: "Φ(2) − Φ(−1) = 0.9772 − 0.1587 = 0.8185." },
    { id: "s1t08-L2-5", level: 2, type: "mcq", marks: 1, q: "X ~ N(5, 4) and Y ~ N(3, 9) are independent. X − Y follows", options: ["N(2, 13)", "N(2, 5)", "N(8, 13)", "N(2, −5)"], answer: 0,
      why: "Means subtract, variances add: N(5 − 3, 4 + 9)." },
    { id: "s1t08-L2-6", level: 2, type: "nat", marks: 1, q: "Z ~ N(0, 1). Var(Z²) = ______.", answer: 2, tol: 0.001,
      why: "Z² ~ χ²₁ with variance 2k = 2." },
    { id: "s1t08-L2-7", level: 2, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["The normal density is symmetric about its mean", "The t distribution has heavier tails than N(0, 1)", "χ²_k has variance 2k", "t₅ has mean 5"], answer: [0, 1, 2],
      why: "Every t distribution is centred at 0; the subscript is the degrees of freedom." },

    // ---------- Level 3 ----------
    { id: "s1t08-L3-1", level: 3, type: "nat", marks: 2, q: "X ~ N(60, 64). Using Φ(2.5) = 0.9938 and Φ(0.5) = 0.6915, P(56 < X < 80) = ______. (3 decimal places)", answer: 0.685, tol: 0.003,
      why: "SD 8; z from −0.5 to 2.5: Φ(2.5) − Φ(−0.5) = 0.9938 − 0.3085 = 0.6853." },
    { id: "s1t08-L3-2", level: 3, type: "mcq", marks: 2, q: "Scores are N(500, 100²). Using Φ(1.96) = 0.975, the cutoff for the top 2.5% is", options: ["696", "664.5", "600", "757.6"], answer: 0,
      why: "500 + 1.96 × 100 = 696." },
    { id: "s1t08-L3-3", level: 3, type: "nat", marks: 2, q: "A sample of 25 is drawn from N(20, 100) (SD 10). Using Φ(1.5) = 0.9332, P(sample mean > 23) = ______. (4 decimal places)", answer: 0.0668, tol: 0.002,
      why: "SE = 10/5 = 2; z = 1.5; 1 − 0.9332 = 0.0668." },
    { id: "s1t08-L3-4", level: 3, type: "nat", marks: 2, q: "X ~ N(μ, 16) and P(X < 12) = 0.9772. Using Φ(2) = 0.9772, μ = ______.", answer: 4, tol: 0.01,
      why: "(12 − μ)/4 = 2 ⇒ μ = 4." },
    { id: "s1t08-L3-5", level: 3, type: "mcq", marks: 1, q: "For a sample of size 10 from a normal population, (n − 1)s²/σ² follows a chi-squared distribution with degrees of freedom", options: ["10", "9", "8", "1"], answer: 1,
      why: "n − 1 = 9 (one degree lost estimating the mean)." },
    { id: "s1t08-L3-6", level: 3, type: "mcq", marks: 1, q: "Student's t is used instead of z mainly when", options: ["the population standard deviation is unknown and estimated by s", "the sample size is very large", "the data are not numeric", "the population mean is known"], answer: 0,
      why: "Replacing σ with s adds uncertainty that the heavier t tails account for; the effect fades as n grows." },
    { id: "s1t08-L3-7", level: 3, type: "msq", marks: 2, q: "Z ~ N(0, 1). Using Φ(1) = 0.8413 and Φ(2) = 0.9772, which are TRUE?", options: ["P(Z > 1) = 0.1587", "P(Z < −2) = 0.0228", "P(|Z| > 2) = 0.0456", "P(Z > 0) = 0.6"], answer: [0, 1, 2],
      why: "P(Z > 0) = 0.5 by symmetry; the others follow from the two table values." },

    // ---------- Level 4 ----------
    { id: "s1t08-L4-1", level: 4, type: "nat", marks: 2, q: "X₁, …, X₉ are iid N(1, 4). Using Φ(2) = 0.9772, P(X₁ + … + X₉ > 21) = ______. (4 decimal places)", answer: 0.0228, tol: 0.002,
      why: "Sum ~ N(9, 36), SD 6; z = 12/6 = 2; 1 − 0.9772." },
    { id: "s1t08-L4-2", level: 4, type: "mcq", marks: 2, q: "Z ~ N(0, 1). P(Z² > 3.841) equals", options: ["0.05", "0.95", "0.025", "0.10"], answer: 0,
      why: "Z² > 3.841 ⇔ |Z| > 1.96, which has probability 0.05. (3.841 is the 5% critical value of χ²₁.)" },
    { id: "s1t08-L4-3", level: 4, type: "nat", marks: 2, q: "Bottle volumes are N(250, 9) ml (variance 9). Bottles outside 245.5–254.5 ml are rejected. Using Φ(1.5) = 0.9332, the rejected fraction is ______. (3 decimal places)", answer: 0.134, tol: 0.002,
      why: "SD 3, limits at ±1.5σ: 2(1 − 0.9332) = 0.1336." },
    { id: "s1t08-L4-4", level: 4, type: "mcq", marks: 1, q: "Which of the following has the LARGEST value of P(|T| > 2)?", options: ["t with 3 df", "t with 10 df", "t with 30 df", "N(0, 1)"], answer: 0,
      why: "Fewer degrees of freedom ⇒ heavier tails ⇒ more probability beyond ±2." },
    { id: "s1t08-L4-5", level: 4, type: "nat", marks: 1, q: "Z₁, …, Z₆ are iid N(0, 1). Var(Z₁² + … + Z₆²) = ______.", answer: 12, tol: 0.001,
      why: "χ²₆ has variance 2 × 6 = 12." },
    { id: "s1t08-L4-6", level: 4, type: "mcq", marks: 1, q: "X ~ N(μ, σ²) and Y = aX + b with a ≠ 0. Then Y follows", options: ["N(aμ + b, a²σ²)", "N(aμ + b, aσ²)", "N(aμ, a²σ² + b)", "a non-normal distribution"], answer: 0,
      why: "Linear transformations preserve normality; the variance picks up a²." },
    { id: "s1t08-L4-7", level: 4, type: "msq", marks: 2, q: "X and Y are iid N(0, 1). Which are TRUE?", options: ["X + Y ~ N(0, 2)", "(X + Y)/√2 ~ N(0, 1)", "X² + Y² ~ χ²₁", "X/Y ~ N(0, 1)"], answer: [0, 1],
      why: "X² + Y² has 2 degrees of freedom, χ²₂. The ratio of independent standard normals is not normal (it has no mean)." },

    // ---------- Level 5 boss ----------
    { id: "s1t08-L5-1", level: 5, type: "mcq", marks: 1, q: "X ~ N(μ, σ²). P(μ − 2σ < X < μ + 2σ) is approximately", options: ["0.954", "0.683", "0.997", "0.900"], answer: 0,
      why: "P(|Z| < 2) = 2(0.9772) − 1 = 0.9544." },
    { id: "s1t08-L5-2", level: 5, type: "nat", marks: 1, q: "X ~ N(20, 25). P(X < 20) = ______.", answer: 0.5, tol: 0.001,
      why: "The mean is the median of a normal distribution." },
    { id: "s1t08-L5-3", level: 5, type: "nat", marks: 2, q: "IQ scores are N(100, 15²). Using Φ(3) = 0.9987, P(IQ > 145) = ______. (4 decimal places)", answer: 0.0013, tol: 0.0005,
      why: "(145 − 100)/15 = 3; 1 − 0.9987 = 0.0013." },
    { id: "s1t08-L5-4", level: 5, type: "mcq", marks: 2, q: "Daily demand is N(200, 30²). Using Φ(1.645) = 0.95, the stock level that meets demand with probability 95% is closest to", options: ["249", "260", "230", "290"], answer: 0,
      why: "200 + 1.645 × 30 = 249.35." },
    { id: "s1t08-L5-5", level: 5, type: "nat", marks: 2, q: "A sample of 16 is drawn from N(μ, 64). Using Φ(1.5) = 0.9332, P(|x̄ − μ| < 3) = ______. (3 decimal places)", answer: 0.866, tol: 0.003,
      why: "SE = 8/4 = 2; |x̄ − μ| < 3 ⇔ |Z| < 1.5: 2(0.9332) − 1 = 0.8664." },
    { id: "s1t08-L5-6", level: 5, type: "mcq", marks: 1, q: "Compared with z₀.₀₂₅ = 1.96, the critical value t₀.₀₂₅ with 9 degrees of freedom is", options: ["larger (about 2.262)", "smaller (about 1.83)", "exactly equal", "undefined for 9 df"], answer: 0,
      why: "Heavier tails push the 2.5% point outward: t₀.₀₂₅,₉ = 2.262." },
    { id: "s1t08-L5-7", level: 5, type: "nat", marks: 2, q: "s² is the sample variance of n = 9 observations from a normal population with σ² = 3. Var(s²) = ______. (2 decimal places)", answer: 2.25, tol: 0.01,
      why: "Var(s²) = 2σ⁴/(n − 1) = 2 × 9/8 = 2.25 (from (n−1)s²/σ² ~ χ²₈ with variance 16)." },
    { id: "s1t08-L5-8", level: 5, type: "msq", marks: 2, q: "X ~ N(50, 100). Using Φ(1) = 0.8413 and Φ(2) = 0.9772, which are TRUE?", options: ["P(X > 60) = 0.1587", "P(40 < X < 60) = 0.6826", "P(X > 70) = 0.0228", "P(X < 30) = 0.0456"], answer: [0, 1, 2],
      why: "SD 10. P(X < 30) = P(Z < −2) = 0.0228, not 0.0456 (that is the two-tailed value)." }
  ]
};

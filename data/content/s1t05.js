// Topic pack: s1t05 Descriptive statistics: mean, median, mode, SD, covariance, correlation
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s1t05"] = {
  id: "s1t05",
  title: "Descriptive statistics: mean, median, mode, SD, covariance, correlation",
  whyItMatters: "Cheap marks if you are careful: GATE asks for a variance from Σx and Σx², a correlation from a tiny table, or how a statistic changes under a transformation. Correlation also feeds PCA, regression and feature selection later in the paper.",

  surveyQuestions: [
    "Which summary statistics move when I add a constant to every value, and which move when I multiply?",
    "When does the mean sit above the median, and which one is robust to outliers?",
    "What is the difference between dividing by n and by n − 1 in a variance?",
    "How is correlation built from covariance, and what are its bounds?",
    "What does r = 0 tell me, and what does it NOT tell me?"
  ],

  mindmap: {
    label: "Descriptive statistics",
    children: [
      { label: "Centre", children: [
        { label: "Mean x̄ = Σx/n (pulled by outliers)" },
        { label: "Median = middle value (robust)" },
        { label: "Mode = most frequent" },
        { label: "Right skew: mean > median; left skew: mean < median" },
        { label: "Combined mean = Σ n_i x̄_i / Σ n_i" }
      ]},
      { label: "Spread", children: [
        { label: "Population var σ² = Σ(x−μ)²/n = Σx²/n − μ²" },
        { label: "Sample var s² = Σ(x−x̄)²/(n−1)" },
        { label: "SD = √var, same units as data" },
        { label: "Range, IQR = Q3 − Q1 (robust)" }
      ]},
      { label: "Transformations", children: [
        { label: "y = ax + b: mean → a·mean + b" },
        { label: "SD → |a|·SD; var → a²·var" },
        { label: "z-score = (x − μ)/σ: mean 0, SD 1" }
      ]},
      { label: "Covariance", children: [
        { label: "Cov = Σ(x−x̄)(y−ȳ)/n  (or n−1)" },
        { label: "= E[XY] − E[X]E[Y]" },
        { label: "Cov(aX+b, cY+d) = ac·Cov(X,Y)" },
        { label: "Cov(X,X) = Var(X)" }
      ]},
      { label: "Correlation r", children: [
        { label: "r = Cov(X,Y) / (σ_X σ_Y)" },
        { label: "−1 ≤ r ≤ 1; ±1 ⇔ exact line" },
        { label: "Unit-free; unchanged by positive linear maps" },
        { label: "Sign flips if one variable is negated" },
        { label: "Measures LINEAR association only" }
      ]},
      { label: "Traps", children: [
        { label: "r = 0 ≠ independent (Y = X² on symmetric X)" },
        { label: "Correlation ≠ causation" },
        { label: "Var(X+Y) needs Cov" }
      ]}
    ]
  },

  notes: [
    { cue: "Centre", items: [
      { t: "def", x: "Mean x̄ = Σx/n. Median: sort, take the middle (average of the two middles for even n). Mode: most frequent value; can be absent or multiple." },
      { t: "formula", x: "Mean of combined groups: x̄ = (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂). Removing one value v from n values with mean m: new mean = (nm − v)/(n − 1)." },
      { t: "trap", x: "The median ignores how extreme the extremes are: raising the largest value by 1000 leaves it unchanged. The mean moves by 1000/n. Right-skewed (long right tail) data has mean > median." },
      { t: "example", x: "3, 7, 7, 19: mean 9, median 7, mode 7 — a right skew shows as mean above median." }
    ]},
    { cue: "Spread", items: [
      { t: "formula", x: "Population variance σ² = Σ(x − μ)²/n = Σx²/n − μ². Sample variance s² = Σ(x − x̄)²/(n − 1) (Bessel's correction makes s² unbiased for σ²). SD is the square root." },
      { t: "example", x: "2, 4, 4, 4, 5, 5, 7, 9: mean 5, Σ(x−5)² = 32, population var 4 (SD 2), sample var 32/7 ≈ 4.571." },
      { t: "formula", x: "From totals: with Σx = 50, Σx² = 330, n = 10 → μ = 5, σ² = 33 − 25 = 8. Conversely Σx² = n(σ² + μ²)." },
      { t: "def", x: "IQR = Q3 − Q1 and the median are robust (an outlier barely moves them); range, mean, SD are not." }
    ]},
    { cue: "Transformations", items: [
      { t: "formula", x: "If y = ax + b for every value: ȳ = ax̄ + b, median_y = a·median_x + b (for a > 0), SD_y = |a|·SD_x, Var_y = a²Var_x. Adding a constant changes nothing about spread." },
      { t: "formula", x: "z-score: z = (x − μ)/σ. The z-scores of any dataset have mean 0 and SD 1." },
      { t: "example", x: "Mean 50, SD 5: the value 62 has z = 2.4. Multiplying every value by −2 doubles the SD (sign dropped) and quadruples the variance." }
    ]},
    { cue: "Covariance", items: [
      { t: "formula", x: "Cov(X,Y) = Σ(x − x̄)(y − ȳ)/n for a population (n − 1 for a sample) = E[XY] − E[X]E[Y]. Positive when x and y rise together." },
      { t: "formula", x: "Bilinear: Cov(aX + b, cY + d) = ac·Cov(X,Y). Cov(X, X) = Var(X). Cov(X, X + Y) = Var(X) + Cov(X,Y)." },
      { t: "example", x: "x: 1,2,3,4 and y: 2,1,4,3: deviations (−1.5,−.5,.5,1.5) and (−.5,−1.5,1.5,.5), products all 0.75 → Cov = 3/4 = 0.75, Var_x = Var_y = 1.25, so r = 0.6." }
    ]},
    { cue: "Correlation", items: [
      { t: "formula", x: "Pearson r = Cov(X,Y)/(σ_X σ_Y) = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² Σ(y−ȳ)²). Always in [−1, 1]; |r| = 1 iff the points lie exactly on a line." },
      { t: "formula", x: "r is unchanged under x → ax + b, y → cy + d when a, c > 0; it flips sign if exactly one of a, c is negative. Units cancel, so r is dimensionless. r² is the fraction of variance of one variable explained by a linear fit on the other." },
      { t: "trap", x: "r measures LINEAR association. Y = X² on x = −2..2 gives r = 0 although Y is a deterministic function of X. r = 0 never proves independence; independence does imply r = 0." },
      { t: "formula", x: "Var(X + Y) = Var X + Var Y + 2Cov = Var X + Var Y + 2rσ_Xσ_Y. Corr(X+Y, X−Y) = (Var X − Var Y)/(…) = 0 when the variances are equal." }
    ]},
    { cue: "Pooled variance of groups", items: [
      { t: "formula", x: "Overall variance of merged groups = within part + between part: Σ n_i σ_i²/N + Σ n_i (x̄_i − x̄)²/N. Forgetting the between part is the classic mistake." },
      { t: "example", x: "A: n = 20, mean 40, var 16; B: n = 30, mean 50, var 25. Overall mean 46; within = (320 + 750)/50 = 21.4; between = (20·36 + 30·16)/50 = 24; total 45.4." }
    ]}
  ],

  summary: "Mean is pulled by outliers; median and IQR are robust; right skew puts the mean above the median. Population variance divides by n (σ² = Σx²/n − μ²), sample variance by n − 1. Adding a constant shifts centre only; multiplying by a scales SD by |a| and variance by a². Cov = E[XY] − E[X]E[Y], bilinear, Cov(X,X) = Var X. r = Cov/(σ_Xσ_Y) lies in [−1,1], is unit-free, invariant to positive linear maps, flips sign under negation, and measures only linear association, so r = 0 does not mean independent. Merged-group variance = within + between.",

  examples: [
    { q: "Data: 2, 4, 4, 4, 5, 5, 7, 9. Find the mean, median, mode, population SD and sample variance.",
      a: "Mean 40/8 = 5. Sorted middle values 4 and 5 → median 4.5. Mode 4. Squared deviations 9,1,1,1,0,0,4,16 sum to 32: population variance 4, SD 2; sample variance 32/7 ≈ 4.571." },
    { q: "x: 2, 4, 6, 8 and y: 1, 3, 2, 6. Find the sample covariance and the correlation.",
      a: "Means 5 and 3. Deviation products: (−3)(−2) + (−1)(0) + (1)(−1) + (3)(3) = 6 + 0 − 1 + 9 = 14. Sample covariance 14/3 ≈ 4.667. Σdx² = 20, Σdy² = 14, so r = 14/√(20 × 14) = 14/16.73 ≈ 0.837." },
    { q: "Var(X) = 1, Var(Y) = 2, Cov(X,Y) = −0.5. Find Var(2X − 3Y).",
      a: "Var(2X − 3Y) = 4Var X + 9Var Y − 2(2)(3)Cov = 4 + 18 − 12(−0.5) = 4 + 18 + 6 = 28." }
  ],

  videos: [
    { title: "NPTEL (IIT Madras) Introduction to Probability and Statistics, Prof. G. Srinivasan — weeks 1–2: data summaries and measures of association", url: "https://onlinecourses.nptel.ac.in/noc21_ma01/preview", note: "Descriptive statistics and correlation taught for engineers." },
    { title: "NPTEL (IIT Kanpur) Essentials of Data Science with R — early lectures on central tendency, dispersion and correlation", url: "https://archive.nptel.ac.in/courses/111104146", note: "Skip the R commands; the formulas and examples are the useful part." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'mean, median, mode, SD, correlation, covariance'." }
  ],

  flashcards: [
    { f: "Population variance from totals", b: "σ² = Σx²/n − μ²   (and Σx² = n(σ² + μ²))" },
    { f: "Sample variance divides by…", b: "n − 1 (Bessel's correction; unbiased for σ²)" },
    { f: "Effect of y = ax + b on mean, SD, variance", b: "mean → a·mean + b; SD → |a|·SD; var → a²·var" },
    { f: "Right-skewed data: mean vs median", b: "mean > median (tail pulls the mean)" },
    { f: "Robust statistics", b: "median, IQR, mode; not mean, SD, range" },
    { f: "Combined mean of two groups", b: "(n₁x̄₁ + n₂x̄₂)/(n₁ + n₂)" },
    { f: "Cov(X,Y) definition", b: "E[XY] − E[X]E[Y] = Σ(x−x̄)(y−ȳ)/n" },
    { f: "Cov(aX+b, cY+d) = ?", b: "ac·Cov(X,Y)" },
    { f: "Pearson r formula", b: "Cov(X,Y)/(σ_X σ_Y), in [−1, 1]" },
    { f: "r under x → 3x+1", b: "unchanged (positive linear map)" },
    { f: "r under y → −y", b: "sign flips" },
    { f: "Does r = 0 imply independence?", b: "No (Y = X² on symmetric X has r = 0). Independence ⇒ r = 0 only." },
    { f: "r² means…", b: "fraction of variance explained by a linear fit" },
    { f: "Var(aX + bY) = ?", b: "a²Var X + b²Var Y + 2ab·Cov(X,Y)" },
    { f: "Variance of merged groups", b: "within (Σ n_iσ_i²/N) + between (Σ n_i(x̄_i − x̄)²/N)" },
    { f: "Variance of 1, 2, …, n", b: "(n² − 1)/12" }
  ],

  questions: [
    // ---------- Level 1 ----------
    { id: "s1t05-L1-1", level: 1, type: "nat", marks: 1, q: "The mean of 1, 3, 3, 4, 6, 7 is ______.", answer: 4, tol: 0.001,
      why: "Sum 24 over 6 values = 4." },
    { id: "s1t05-L1-2", level: 1, type: "mcq", marks: 1, q: "The median of 3, 1, 4, 1, 5, 9, 2 is", options: ["4", "3", "1", "2"], answer: 1,
      why: "Sorted: 1, 1, 2, 3, 4, 5, 9. The 4th of 7 values is 3." },
    { id: "s1t05-L1-3", level: 1, type: "mcq", marks: 1, q: "The mode of 1, 3, 3, 4, 6, 7 is", options: ["4", "3", "3.5", "7"], answer: 1,
      why: "3 is the only value that appears more than once." },
    { id: "s1t05-L1-4", level: 1, type: "mcq", marks: 1, q: "The Pearson correlation coefficient always lies in", options: ["[0, 1]", "[−1, 1]", "[0, ∞)", "(−∞, ∞)"], answer: 1,
      why: "By the Cauchy–Schwarz inequality |Cov| ≤ σ_Xσ_Y, so −1 ≤ r ≤ 1." },
    { id: "s1t05-L1-5", level: 1, type: "mcq", marks: 1, q: "Every value in a dataset is increased by 10. The standard deviation", options: ["increases by 10", "is multiplied by 10", "is unchanged", "increases by √10"], answer: 2,
      why: "A shift moves every value and the mean equally; deviations, hence SD, do not change." },
    { id: "s1t05-L1-6", level: 1, type: "nat", marks: 1, q: "The population standard deviation of 1, 3, 3, 4, 6, 7 is ______.", answer: 2, tol: 0.002,
      why: "Mean 4; squared deviations 9, 1, 1, 0, 4, 9 sum to 24; 24/6 = 4; SD = 2." },

    // ---------- Level 2 ----------
    { id: "s1t05-L2-1", level: 2, type: "nat", marks: 1, q: "The SAMPLE variance (divide by n − 1) of 1, 3, 3, 4, 6, 7 is ______. (1 decimal place)", answer: 4.8, tol: 0.02,
      why: "Σ(x − 4)² = 24; 24/(6 − 1) = 4.8." },
    { id: "s1t05-L2-2", level: 2, type: "mcq", marks: 1, q: "Every value in a dataset is multiplied by −2. The standard deviation becomes", options: ["−2 times the original", "2 times the original", "4 times the original", "unchanged"], answer: 1,
      why: "SD scales by |a| = 2; variance would scale by 4; SD is never negative." },
    { id: "s1t05-L2-3", level: 2, type: "mcq", marks: 1, q: "For a strongly right-skewed distribution, typically", options: ["mean > median", "mean < median", "mean = median", "mode > mean"], answer: 0,
      why: "The long right tail pulls the mean up past the median; the mode sits lowest." },
    { id: "s1t05-L2-4", level: 2, type: "nat", marks: 1, q: "x = 1, 2, 3 and y = 2, 4, 6. The correlation coefficient r = ______.", answer: 1, tol: 0.001,
      why: "y = 2x exactly: a perfect positive linear relation, r = 1." },
    { id: "s1t05-L2-5", level: 2, type: "mcq", marks: 1, q: "Cov(X, Y) = 6, Var(X) = 4, Var(Y) = 16. The correlation is", options: ["0.75", "0.375", "1.5", "0.094"], answer: 0,
      why: "r = 6/(√4·√16) = 6/8 = 0.75." },
    { id: "s1t05-L2-6", level: 2, type: "nat", marks: 1, q: "10 students have mean score 60 and 30 students have mean score 80. The mean of all 40 students is ______.", answer: 75, tol: 0.001,
      why: "(600 + 2400)/40 = 75." },
    { id: "s1t05-L2-7", level: 2, type: "msq", marks: 2, q: "Which statements about Pearson's r are TRUE?", options: ["It measures only linear association", "r = 0 implies X and Y are independent", "r is unchanged if X is replaced by −3X", "r changes sign if Y is replaced by −Y"], answer: [0, 3],
      why: "r = 0 can coexist with a perfect non-linear relation (Y = X²). Replacing X by −3X negates r (the scale 3 cancels, the sign does not); negating Y flips the sign too." },

    // ---------- Level 3 ----------
    { id: "s1t05-L3-1", level: 3, type: "nat", marks: 1, q: "x = 1, 2, 3, 4, 5 and y = 5, 4, 3, 2, 1. The correlation r = ______.", answer: -1, tol: 0.001,
      why: "y = 6 − x exactly: perfect negative linear relation, r = −1." },
    { id: "s1t05-L3-2", level: 3, type: "mcq", marks: 1, q: "A dataset has mean 80 and SD 8. The z-score of the value 70 is", options: ["−10", "−1.25", "1.25", "−0.8"], answer: 1,
      why: "(70 − 80)/8 = −1.25." },
    { id: "s1t05-L3-3", level: 3, type: "nat", marks: 2, q: "For 8 values, Σx = 40 and Σx² = 232. The population variance is ______.", answer: 4, tol: 0.002,
      why: "μ = 5; σ² = Σx²/n − μ² = 29 − 25 = 4." },
    { id: "s1t05-L3-4", level: 3, type: "nat", marks: 2, q: "x = 1, 2, 3, 4 and y = 1, 3, 2, 4. The correlation coefficient r = ______.", answer: 0.8, tol: 0.003,
      why: "Means 2.5 and 2.5. Σ dx·dy = 2.25 − 0.25 − 0.25 + 2.25 = 4; Σdx² = Σdy² = 5. r = 4/5 = 0.8." },
    { id: "s1t05-L3-5", level: 3, type: "mcq", marks: 1, q: "A dataset of at least 3 values has median 20. The largest value is increased by 100. The median", options: ["is unchanged", "increases", "decreases", "cannot be determined"], answer: 0,
      why: "The largest value stays the largest; the ordering of the rest, and hence the middle value, does not change." },
    { id: "s1t05-L3-6", level: 3, type: "nat", marks: 1, q: "The mean of 5 numbers is 10. One number, 18, is removed. The mean of the remaining 4 numbers is ______.", answer: 8, tol: 0.001,
      why: "(50 − 18)/4 = 8." },
    { id: "s1t05-L3-7", level: 3, type: "msq", marks: 2, q: "Which statistics are robust to a single extreme outlier?", options: ["Median", "Interquartile range", "Mean", "Standard deviation"], answer: [0, 1],
      why: "Median and IQR depend on order positions, not on how extreme the extremes are. Mean and SD are pulled by any single large value." },

    // ---------- Level 4 ----------
    { id: "s1t05-L4-1", level: 4, type: "nat", marks: 2, q: "Var(X) = Var(Y) = 1 and Corr(X, Y) = 0.5. Corr(X + Y, X − Y) = ______.", answer: 0, tol: 0.001,
      why: "Cov(X+Y, X−Y) = Var X − Var Y = 0 (the cross terms cancel), so the correlation is 0 regardless of ρ." },
    { id: "s1t05-L4-2", level: 4, type: "mcq", marks: 2, q: "X and Y are independent with Var(X) = 2 and Var(Y) = 3. Cov(X, X + Y) equals", options: ["5", "2", "3", "0"], answer: 1,
      why: "Cov(X, X+Y) = Cov(X,X) + Cov(X,Y) = Var X + 0 = 2." },
    { id: "s1t05-L4-3", level: 4, type: "nat", marks: 1, q: "The correlation between X and Y is 0.8. The correlation between 2X + 1 and −3Y + 4 is ______.", answer: -0.8, tol: 0.001,
      why: "Scaling by 2 and −3 gives Cov × (2)(−3) and SDs × 2 and 3: r × (−6)/(6) = −0.8." },
    { id: "s1t05-L4-4", level: 4, type: "nat", marks: 2, q: "A dataset of 4 values has mean 10 and population SD 2. Σx² = ______.", answer: 416, tol: 0.001,
      why: "Σx² = n(σ² + μ²) = 4(4 + 100) = 416." },
    { id: "s1t05-L4-5", level: 4, type: "mcq", marks: 1, q: "The population variance of the values 1, 2, 3, 4, 5, 6, 7 is", options: ["4", "2", "28/6", "3.5"], answer: 0,
      why: "(n² − 1)/12 with n = 7: 48/12 = 4. Direct check: deviations −3..3, squares sum 28, /7 = 4." },
    { id: "s1t05-L4-6", level: 4, type: "nat", marks: 2, q: "x = −2, −1, 0, 1, 2 and y = x². The Pearson correlation r = ______.", answer: 0, tol: 0.001,
      why: "x̄ = 0, ȳ = 2. Σ x(y − 2) = (−2)(2) + (−1)(−1) + 0 + (1)(−1) + (2)(2) = 0. A perfect non-linear relation with r = 0." },
    { id: "s1t05-L4-7", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["The SD of a dataset can exceed its mean", "Variance is measured in squared units of the data", "Adding a constant to every x changes Cov(x, y)", "The correlation of a non-constant X with itself is 1"], answer: [0, 1, 3],
      why: "Data like 0, 0, 10 have mean 3.3 and SD 4.7. Covariance uses deviations, so shifts cancel. Cov(X,X)/(σσ) = 1." },

    // ---------- Level 5 boss ----------
    { id: "s1t05-L5-1", level: 5, type: "mcq", marks: 1, q: "A dataset has mean 20 and standard deviation 0. Then", options: ["every value equals 20", "the median is unknown", "the data must be symmetric but not constant", "the mode is undefined"], answer: 0,
      why: "Zero SD means zero deviation for every value: all values equal the mean." },
    { id: "s1t05-L5-2", level: 5, type: "nat", marks: 1, q: "For the values 2, 5, 5, 20, (mean − median) = ______.", answer: 3, tol: 0.001,
      why: "Mean 32/4 = 8; median (5 + 5)/2 = 5; difference 3." },
    { id: "s1t05-L5-3", level: 5, type: "nat", marks: 2, q: "x = 1, 3, 5, 7 and y = 2, 2, 5, 7. The SAMPLE covariance (divide by n − 1) is ______.", answer: 6, tol: 0.01,
      why: "Means 4 and 4; Σ(x−4)(y−4) = 6 + 2 + 1 + 9 = 18; 18/3 = 6." },
    { id: "s1t05-L5-4", level: 5, type: "mcq", marks: 2, q: "For the same data (x = 1, 3, 5, 7; y = 2, 2, 5, 7), the correlation coefficient is closest to", options: ["0.900", "0.949", "0.800", "0.667"], answer: 1,
      why: "Σdx² = 20, Σdy² = 18, Σdxdy = 18: r = 18/√360 ≈ 0.949." },
    { id: "s1t05-L5-5", level: 5, type: "nat", marks: 2, q: "Var(X) = 2, Var(Y) = 3, Cov(X, Y) = 1. Var(3X − 2Y) = ______.", answer: 18, tol: 0.001,
      why: "9(2) + 4(3) − 2(3)(2)(1) = 18 + 12 − 12 = 18." },
    { id: "s1t05-L5-6", level: 5, type: "mcq", marks: 1, q: "A scatter plot of (x, y) points forms a perfect circle centred at the origin. The Pearson correlation is approximately", options: ["0", "1", "−1", "undefined"], answer: 0,
      why: "By symmetry Σxy over the circle is 0: no linear trend, even though x and y are tightly related." },
    { id: "s1t05-L5-7", level: 5, type: "nat", marks: 2, q: "Group A: 10 values, mean 20, population variance 9. Group B: 30 values, mean 28, population variance 16. The population variance of all 40 values is ______. (2 decimal places)", answer: 26.25, tol: 0.03,
      why: "Overall mean 26. Within: (10·9 + 30·16)/40 = 14.25. Between: (10·36 + 30·4)/40 = 12. Total 26.25." },
    { id: "s1t05-L5-8", level: 5, type: "msq", marks: 2, q: "The correlation between X and Y is 0.6. Which are TRUE?", options: ["Corr(Y, X) = 0.6", "A linear fit of Y on X explains 36% of the variance of Y", "Y = 0.6X", "Corr(X, −Y) = −0.6"], answer: [0, 1, 3],
      why: "Correlation is symmetric; r² = 0.36 is the explained fraction; negating Y flips the sign. r says nothing about the slope being 0.6." }
  ]
};

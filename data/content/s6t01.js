// Topic pack: s6t01 Simple, multiple and ridge linear regression  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s6t01"] = {
  id: "s6t01",
  title: "Simple, multiple and ridge linear regression",
  whyItMatters: "Linear regression is the first model in the ML section and the one GATE DA computes by hand: fit a line to five points, read off R², predict, or write the ridge solution. It also carries the ideas every later model reuses — least squares, the normal equations, regularisation, and the bias–variance story behind the ridge penalty.",

  surveyQuestions: [
    "What are the least-squares formulas for the slope and intercept, and what do they say about the point (x̄, ȳ)?",
    "How are SST, SSE, SSR and R² related, and what does R² = r² mean in simple regression?",
    "What is the normal-equations solution β = (XᵀX)⁻¹Xᵀy, and when does XᵀX fail to be invertible?",
    "How does the ridge penalty change the solution, the coefficients and the bias–variance trade-off?",
    "What are the Gauss–Markov assumptions, and what do residual plots reveal?",
    "Why must features be standardised before ridge, and why is the intercept not penalised?"
  ],

  mindmap: {
    label: "Linear regression",
    children: [
      { label: "Simple regression", children: [
        { label: "ŷ = a + bx; b = Sxy/Sxx; a = ȳ − b·x̄" },
        { label: "line passes through (x̄, ȳ)" },
        { label: "b = r·sy/sx" },
        { label: "residuals sum to zero; Σ eᵢxᵢ = 0" }
      ]},
      { label: "Goodness of fit", children: [
        { label: "SST = SSR + SSE" },
        { label: "R² = SSR/SST = 1 − SSE/SST" },
        { label: "simple regression: R² = r²" },
        { label: "adjusted R² penalises predictors" },
        { label: "RMSE = √(SSE/n)" }
      ]},
      { label: "Multiple regression", children: [
        { label: "y = Xβ + ε, X has a column of ones" },
        { label: "β̂ = (XᵀX)⁻¹Xᵀy (normal equations)" },
        { label: "needs full column rank: p + 1 ≤ n, no collinearity" },
        { label: "hat matrix H = X(XᵀX)⁻¹Xᵀ, ŷ = Hy" },
        { label: "one-hot categories: drop one level" }
      ]},
      { label: "Ridge", children: [
        { label: "min ‖y − Xβ‖² + λ‖β‖²" },
        { label: "β̂ = (XᵀX + λI)⁻¹Xᵀy" },
        { label: "always invertible for λ > 0" },
        { label: "shrinks coefficients, never exactly zero" },
        { label: "λ ↑ ⇒ bias ↑, variance ↓" },
        { label: "standardise features; don't penalise intercept" },
        { label: "lasso (L1) gives exact zeros" }
      ]},
      { label: "Assumptions & diagnostics", children: [
        { label: "linearity, independence, homoscedasticity, normal errors" },
        { label: "Gauss–Markov: OLS is BLUE" },
        { label: "residual plot patterns; outliers & leverage" },
        { label: "gradient descent alternative: β ← β − η·Xᵀ(Xβ − y)/n" }
      ]}
    ]
  },

  notes: [
    { cue: "Simple linear regression", items: [
      { t: "formula", x: "Model ŷ = a + bx fitted by least squares: b = Sxy/Sxx = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)², a = ȳ − b·x̄. Equivalent: b = r·(sy/sx). The fitted line always passes through (x̄, ȳ); the residuals eᵢ = yᵢ − ŷᵢ satisfy Σeᵢ = 0 and Σeᵢxᵢ = 0 (they are orthogonal to the fitted values)." },
      { t: "example", x: "x = 1, 2, 3, 4, 5; y = 2, 4, 5, 4, 5. x̄ = 3, ȳ = 4. Sxx = 4 + 1 + 0 + 1 + 4 = 10; Sxy = (−2)(−2) + (−1)(0) + 0 + (1)(0) + (2)(1) = 6. b = 0.6, a = 4 − 1.8 = 2.2: ŷ = 2.2 + 0.6x. Fitted values 2.8, 3.4, 4.0, 4.6, 5.2; residuals −0.8, 0.6, 1.0, −0.6, −0.2 (sum 0). SSE = 0.64 + 0.36 + 1 + 0.36 + 0.04 = 2.4; SST = 4 + 0 + 1 + 0 + 1 = 6; R² = 1 − 2.4/6 = 0.6." },
      { t: "trap", x: "Regressing x on y gives a DIFFERENT line (slope Sxy/Syy), not the inverse of the first. Swapping the roles of the variables changes the fit; r stays the same. Adding a constant to every y shifts a, not b; multiplying every x by c divides b by c." }
    ]},
    { cue: "Goodness of fit", items: [
      { t: "formula", x: "SST = Σ(yᵢ − ȳ)² = SSR + SSE with SSR = Σ(ŷᵢ − ȳ)² (explained) and SSE = Σ(yᵢ − ŷᵢ)² (residual). R² = SSR/SST = 1 − SSE/SST ∈ [0, 1] for OLS with an intercept; in simple regression R² = r². Adjusted R² = 1 − (1 − R²)(n − 1)/(n − p − 1) can fall when a useless predictor is added, while R² never decreases. MSE = SSE/n (or SSE/(n − p − 1) as an unbiased σ² estimate); RMSE = √MSE." },
      { t: "example", x: "With the fit above: SSR = SST − SSE = 3.6, and r = Sxy/√(Sxx·Syy) = 6/√(10·6) = 0.7746, r² = 0.6 = R² ✓. Adding a second predictor to a model with n = 5 and R² = 0.6: adjusted R² = 1 − 0.4·4/2 = 0.2 (p = 2) versus 1 − 0.4·4/3 = 0.467 for p = 1 — the extra predictor must raise R² substantially to pay for itself." },
      { t: "trap", x: "R² can be negative for a model without an intercept or for a model evaluated on new data (SSE > SST). A high R² does not mean the model is correct (Anscombe's quartet) — look at residual plots. R² is not a measure of causation or of prediction error on unseen data." }
    ]},
    { cue: "Multiple regression and normal equations", items: [
      { t: "formula", x: "Stack the n observations as y = Xβ + ε, where X is n × (p + 1) with a leading column of ones. Least squares minimises ‖y − Xβ‖², giving the normal equations XᵀXβ = Xᵀy and β̂ = (XᵀX)⁻¹Xᵀy when XᵀX is invertible (X has full column rank: n ≥ p + 1 and no exact linear dependence among columns). Fitted values ŷ = Hy with hat matrix H = X(XᵀX)⁻¹Xᵀ (symmetric, idempotent, trace = p + 1 = number of parameters)." },
      { t: "example", x: "Two predictors, X rows (1, x₁, x₂): (1, 0, 0), (1, 1, 0), (1, 0, 1), (1, 1, 1) and y = 1, 3, 2, 4. XᵀX = [[4, 2, 2], [2, 2, 1], [2, 1, 2]], Xᵀy = [10, 7, 6]. Solving gives β̂ = (1, 2, 1): ŷ = 1 + 2x₁ + x₂, which fits exactly (SSE = 0) — a perfect additive design." },
      { t: "trap", x: "Perfect multicollinearity (one column a linear combination of others — e.g. all k one-hot dummies plus the intercept) makes XᵀX singular; drop one dummy level. Near-collinearity inflates the variance of β̂ (VIF = 1/(1 − Rⱼ²)) without affecting fitted values much. With n < p + 1 there are infinitely many exact fits; ridge or the pseudo-inverse picks one." }
    ]},
    { cue: "Ridge regression", items: [
      { t: "formula", x: "Ridge minimises ‖y − Xβ‖² + λ‖β‖²₂ (λ ≥ 0), giving β̂_ridge = (XᵀX + λI)⁻¹Xᵀy — always invertible for λ > 0 even when XᵀX is singular. The intercept is normally excluded from the penalty (centre y and the features first) and features are standardised so one λ treats them equally. As λ → 0 ridge → OLS; as λ → ∞ all penalised coefficients → 0. Coefficients shrink towards zero but never become exactly zero; lasso (L1 penalty λ‖β‖₁) does produce exact zeros and so selects features." },
      { t: "example", x: "One predictor, no intercept, x = 1, 2, 3 and y = 2, 4, 6: OLS slope = Σxy/Σx² = 28/14 = 2. Ridge with λ = 2: 28/(14 + 2) = 1.75; with λ = 14: 28/28 = 1. Orthonormal design (XᵀX = I): β̂_ridge = β̂_OLS/(1 + λ) — every coefficient shrinks by the same factor." },
      { t: "trap", x: "Ridge trades a little bias for a lot of variance reduction: as λ grows, bias increases and variance decreases; training error rises, test error typically falls then rises. λ is chosen by cross-validation, never by training error (which is minimised at λ = 0). Ridge's effective degrees of freedom tr(X(XᵀX + λI)⁻¹Xᵀ) = Σ dⱼ²/(dⱼ² + λ) < p. The ridge solution is also the MAP estimate under a Gaussian prior on β." }
    ]},
    { cue: "Assumptions, diagnostics, gradient descent", items: [
      { t: "def", x: "Classical assumptions: the relationship is linear in parameters; errors have mean zero, constant variance (homoscedasticity), are uncorrelated, and (for inference) normally distributed; predictors are measured without error. Under the first four, the Gauss–Markov theorem says OLS is the Best Linear Unbiased Estimator (smallest variance among linear unbiased estimators). Residual-vs-fitted plots reveal curvature (non-linearity) or a funnel (heteroscedasticity); high-leverage points have large hᵢᵢ and can drag the line." },
      { t: "formula", x: "Gradient descent for MSE loss J(β) = (1/2n)‖Xβ − y‖²: gradient ∇J = (1/n)Xᵀ(Xβ − y); update β ← β − η∇J. With one feature and no intercept, J(b) = (1/2n)Σ(bxᵢ − yᵢ)², so b ← b − (η/n)Σ(bxᵢ − yᵢ)xᵢ. The loss is convex, so GD converges to the OLS solution for a small enough η (η < 2/λ_max(XᵀX/n))." }
    ]}
  ],

  summary: "Simple regression: b = Sxy/Sxx = r·sy/sx, a = ȳ − b·x̄, line through (x̄, ȳ), residuals sum to zero. SST = SSR + SSE, R² = 1 − SSE/SST = r² (simple case), adjusted R² = 1 − (1 − R²)(n − 1)/(n − p − 1). Multiple: β̂ = (XᵀX)⁻¹Xᵀy needs full column rank (n ≥ p + 1, no collinearity; drop a dummy level); hat matrix trace = p + 1. Ridge: (XᵀX + λI)⁻¹Xᵀy, always invertible, shrinks but never zeroes (lasso does), λ ↑ ⇒ bias ↑ variance ↓, intercept unpenalised, standardise features, choose λ by CV; orthonormal design shrinks by 1/(1 + λ). Gauss–Markov: OLS is BLUE. GD: β ← β − η·Xᵀ(Xβ − y)/n.",

  examples: [
    { q: "Fit ŷ = a + bx to x = 2, 4, 6, 8 and y = 3, 7, 8, 12. Give b, a, R² and the prediction at x = 5.",
      a: "x̄ = 5, ȳ = 7.5. Sxx = 9 + 1 + 1 + 9 = 20; Sxy = (−3)(−4.5) + (−1)(−0.5) + (1)(0.5) + (3)(4.5) = 13.5 + 0.5 + 0.5 + 13.5 = 28. b = 1.4, a = 7.5 − 7 = 0.5. Fitted 3.3, 6.1, 8.9, 11.7; SSE = 0.09 + 0.81 + 0.81 + 0.09 = 1.8; SST = 20.25 + 0.25 + 0.25 + 20.25 = 41; R² = 1 − 1.8/41 = 0.956. At x = 5: 0.5 + 7 = 7.5 (= ȳ, since x = x̄)." },
    { q: "Using the normal equations, fit y = β₀ + β₁x₁ + β₂x₂ to rows (x₁, x₂, y): (1, 2, 6), (2, 1, 6), (3, 3, 11), (4, 2, 10).",
      a: "XᵀX = [[4, 10, 8], [10, 30, 21], [8, 21, 18]], Xᵀy = [33, 91, 71]. Solving: β̂ ≈ (1.25, 1.333, 1.833), i.e. ŷ = 1.25 + 1.333x₁ + 1.833x₂ (verified by substituting back: fitted 6.25, 5.75, 10.75, 10.25)." },
    { q: "Two uncorrelated standardised features with XᵀX = diag(2, 8) and Xᵀy = (4, 8) (no intercept). Give the OLS and ridge (λ = 1) coefficients.",
      a: "OLS: (4/2, 8/8) = (2, 1). Ridge: (4/(2 + 1), 8/(8 + 1)) = (1.333, 0.889). The coefficient on the feature with less variance (2) shrinks more — ridge shrinks low-variance directions hardest." }
  ],

  videos: [
    { title: "StatQuest — Linear Regression, R² and Ridge Regression (clearly explained)", url: "https://www.youtube.com/c/joshstarmer", note: "Josh Starmer's channel; the regression playlist is the fastest intuition for SSE/SST and the ridge penalty." },
    { title: "NPTEL — Introduction to Machine Learning (Balaraman Ravindran, IIT Madras): weeks 2–3, linear regression, subset selection, shrinkage", url: "https://onlinecourses.nptel.ac.in/noc23_cs18/preview", note: "Normal equations, ridge and lasso in the GATE framing." },
    { title: "Stanford CS229 — Lecture notes 1 (linear regression, normal equations, LMS)", url: "https://cs229.stanford.edu/", note: "The derivation of β̂ = (XᵀX)⁻¹Xᵀy and gradient descent." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'simple linear regression, multiple linear regression, ridge regression'." }
  ],

  flashcards: [
    { f: "OLS slope and intercept (simple regression)", b: "b = Sxy/Sxx = r·sy/sx; a = ȳ − b·x̄" },
    { f: "The fitted line always passes through", b: "(x̄, ȳ)" },
    { f: "Two residual identities", b: "Σeᵢ = 0 and Σeᵢxᵢ = 0" },
    { f: "SST decomposition", b: "SST = SSR + SSE (total = explained + residual)" },
    { f: "R² definitions", b: "SSR/SST = 1 − SSE/SST; equals r² in simple regression" },
    { f: "Adjusted R²", b: "1 − (1 − R²)(n − 1)/(n − p − 1); can decrease when a predictor is added" },
    { f: "Normal equations solution", b: "β̂ = (XᵀX)⁻¹Xᵀy" },
    { f: "When XᵀX is singular", b: "X lacks full column rank: n < p + 1 or exact collinearity (e.g. all dummy levels + intercept)" },
    { f: "Hat matrix", b: "H = X(XᵀX)⁻¹Xᵀ; ŷ = Hy; symmetric, idempotent, trace p + 1" },
    { f: "Ridge objective and solution", b: "‖y − Xβ‖² + λ‖β‖²₂; β̂ = (XᵀX + λI)⁻¹Xᵀy" },
    { f: "Ridge vs lasso on coefficients", b: "ridge shrinks (never exactly 0); lasso (L1) sets some exactly to 0" },
    { f: "Effect of increasing λ", b: "bias ↑, variance ↓, training error ↑; coefficients → 0" },
    { f: "Orthonormal design: ridge coefficient", b: "β̂_OLS / (1 + λ)" },
    { f: "Why standardise before ridge?", b: "one λ penalises all coefficients equally only if features share a scale" },
    { f: "Is the intercept penalised in ridge?", b: "no — centre the data; penalise slopes only" },
    { f: "Gauss–Markov theorem", b: "with zero-mean, uncorrelated, homoscedastic errors, OLS is BLUE" },
    { f: "Gradient of MSE loss", b: "∇J = (1/n)Xᵀ(Xβ − y); update β ← β − η∇J" },
    { f: "Choosing λ", b: "by cross-validation, never by training error (minimised at λ = 0)" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s6t01-L1-1", level: 1, type: "nat", marks: 1, q: "x = 1, 2, 3 and y = 3, 6, 9. The least-squares slope b is ______.", answer: 3, tol: 0.001,
      why: "The points lie exactly on y = 3x, so Sxy/Sxx = 6/2 = 3." },
    { id: "s6t01-L1-2", level: 1, type: "mcq", marks: 1, q: "The least-squares line always passes through", options: ["the first data point", "the point of maximum y", "the origin", "the point (x̄, ȳ)"], answer: 3,
      why: "a = ȳ − b·x̄ guarantees ŷ(x̄) = ȳ." },
    { id: "s6t01-L1-3", level: 1, type: "mcq", marks: 1, q: "R² is defined as", options: ["SSE/SST", "SST/SSR", "1 − SSE/SST", "SSE/SSR"], answer: 2,
      why: "The fraction of total variation explained: SSR/SST = 1 − SSE/SST." },
    { id: "s6t01-L1-4", level: 1, type: "nat", marks: 1, q: "A fitted line is ŷ = 3 + 1.5x. The residual for the observation (x = 4, y = 10) is ______.", answer: 1, tol: 0.001,
      why: "ŷ = 9; residual = y − ŷ = 1." },
    { id: "s6t01-L1-5", level: 1, type: "mcq", marks: 1, q: "The ridge regression estimate is", options: ["(XᵀX − λI)⁻¹Xᵀy", "(XᵀX + λI)⁻¹Xᵀy", "(XᵀX)⁻¹Xᵀy", "Xᵀ(XXᵀ)⁻¹y"], answer: 1,
      why: "Adding λI to XᵀX is what the L2 penalty does to the normal equations." },
    { id: "s6t01-L1-6", level: 1, type: "nat", marks: 1, q: "In a simple linear regression the correlation between x and y is 0.8. R² is ______.", answer: 0.64, tol: 0.001,
      why: "R² = r² for one predictor." },
    { id: "s6t01-L1-7", level: 1, type: "mcq", marks: 1, q: "As the ridge penalty λ → ∞, the penalised coefficients", options: ["approach zero", "grow without bound", "approach the OLS values", "become exactly the lasso coefficients"], answer: 0,
      why: "The penalty dominates the fit term." },

    // ---------- Level 2 (8) ----------
    { id: "s6t01-L2-1", level: 2, type: "nat", marks: 1, q: "x = 0, 1, 2, 3 and y = 1, 3, 2, 4. The least-squares slope b is ______. (2 decimal places)", answer: 0.8, tol: 0.01,
      why: "x̄ = 1.5, ȳ = 2.5; Sxy = (−1.5)(−1.5) + (−0.5)(0.5) + (0.5)(−0.5) + (1.5)(1.5) = 4; Sxx = 5; b = 0.8." },
    { id: "s6t01-L2-2", level: 2, type: "nat", marks: 1, q: "Same data (x = 0, 1, 2, 3; y = 1, 3, 2, 4). The intercept a is ______. (2 decimal places)", answer: 1.3, tol: 0.01,
      why: "a = ȳ − b·x̄ = 2.5 − 0.8·1.5 = 1.3." },
    { id: "s6t01-L2-3", level: 2, type: "mcq", marks: 1, q: "The sum of the residuals of an OLS fit with an intercept is", options: ["always positive", "equal to SSE", "equal to n·ȳ", "always zero"], answer: 3,
      why: "The intercept's normal equation is exactly Σeᵢ = 0." },
    { id: "s6t01-L2-4", level: 2, type: "nat", marks: 1, q: "A regression has SST = 50 and SSE = 8. R² is ______.", answer: 0.84, tol: 0.001,
      why: "R² = 1 − SSE/SST = 1 − 8/50 = 0.84: 84 % of the variation is explained." },
    { id: "s6t01-L2-5", level: 2, type: "mcq", marks: 1, q: "Which situation makes XᵀX singular?", options: ["y has large variance", "one predictor is exactly twice another predictor", "the predictors are standardised", "n is much larger than p"], answer: 1,
      why: "An exact linear dependence among columns destroys full column rank." },
    { id: "s6t01-L2-6", level: 2, type: "nat", marks: 1, q: "One predictor, no intercept, x = 1, 2, 4 and y = 3, 5, 9. The OLS coefficient Σxy/Σx² is ______. (3 decimal places)", answer: 2.333, tol: 0.003,
      why: "Σxy = 3 + 10 + 36 = 49; Σx² = 1 + 4 + 16 = 21; 49/21." },
    { id: "s6t01-L2-7", level: 2, type: "mcq", marks: 1, q: "Increasing the ridge penalty λ", options: ["decreases variance and increases bias", "increases both", "decreases both", "increases variance and decreases bias"], answer: 0,
      why: "Shrinkage stabilises the estimate at the cost of systematic underestimation." },
    { id: "s6t01-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements about R² are TRUE?", options: ["Adding a predictor can never decrease R² on the training data", "Adjusted R² can decrease when a predictor is added", "R² is always between 0 and 1 for any model evaluated on any data", "In simple regression R² equals the correlation coefficient itself (not its square)"], answer: [0, 1],
      why: "On new data or without an intercept R² can be negative; R² = r², not r." },

    // ---------- Level 3 (8) ----------
    { id: "s6t01-L3-1", level: 3, type: "nat", marks: 2, q: "x = 1, 2, 3, 4, 5 and y = 3, 5, 4, 8, 10. The least-squares slope b is ______. (1 decimal place)", answer: 1.7, tol: 0.01,
      why: "x̄ = 3, ȳ = 6; Sxy = (−2)(−3) + (−1)(−1) + 0 + (1)(2) + (2)(4) = 17; Sxx = 10; b = 1.7." },
    { id: "s6t01-L3-2", level: 3, type: "nat", marks: 2, q: "Same data (x = 1..5; y = 3, 5, 4, 8, 10). R² of the fit is ______. (2 decimal places)", answer: 0.85, tol: 0.01,
      why: "SSR = b²·Sxx = 2.89·10 = 28.9; SST = 9 + 1 + 4 + 4 + 16 = 34; R² = 28.9/34 = 0.85." },
    { id: "s6t01-L3-3", level: 3, type: "nat", marks: 2, q: "One predictor, no intercept, x = 1, 2, 4 and y = 3, 5, 9. The ridge coefficient Σxy/(Σx² + λ) with λ = 5 is ______. (3 decimal places)", answer: 1.885, tol: 0.003,
      why: "49/(21 + 5) = 49/26 = 1.885." },
    { id: "s6t01-L3-4", level: 3, type: "mcq", marks: 2, q: "A regression has n = 20, p = 3 predictors and R² = 0.70. Its adjusted R² is", options: ["0.595", "0.700", "0.644", "0.656"], answer: 2,
      why: "1 − 0.3·19/16 = 1 − 0.35625 = 0.644." },
    { id: "s6t01-L3-5", level: 3, type: "mcq", marks: 1, q: "With an orthonormal design (XᵀX = I), the ridge coefficients equal the OLS coefficients", options: ["divided by (1 + λ)", "multiplied by (1 + λ)", "unchanged", "minus λ"], answer: 0,
      why: "(I + λI)⁻¹Xᵀy = Xᵀy/(1 + λ)." },
    { id: "s6t01-L3-6", level: 3, type: "nat", marks: 2, q: "x = 10, 20, 30, 40 and y = 15, 25, 25, 35. The predicted y at x = 50 from the least-squares line is ______.", answer: 40, tol: 0.001,
      why: "x̄ = 25, ȳ = 25; Sxy = 150 + 0 + 0 + 150 = 300; Sxx = 500; b = 0.6; a = 10; ŷ(50) = 10 + 30 = 40." },
    { id: "s6t01-L3-7", level: 3, type: "mcq", marks: 2, q: "A model with an intercept and all k levels of a categorical variable one-hot encoded as k dummy columns", options: ["is the recommended encoding for ridge", "fits better than dropping a level", "has k + 1 independent columns", "has a singular XᵀX because the dummies sum to the intercept column"], answer: 3,
      why: "The dummy trap: Σ dummies = 1 = intercept column." },
    { id: "s6t01-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements about ridge regression are TRUE?", options: ["It can be computed even when p > n", "Its coefficients are never exactly zero for λ > 0 (generic data)", "It performs feature selection", "The penalty should not apply to the intercept"], answer: [0, 1, 3],
      why: "Exact zeros are the lasso's property." },

    // ---------- Level 4 (8) ----------
    { id: "s6t01-L4-1", level: 4, type: "nat", marks: 2, q: "Rows (x₁, x₂, y): (0, 1, 3), (1, 0, 4), (1, 1, 6), (2, 1, 8). The OLS coefficient of x₁ in ŷ = β₀ + β₁x₁ + β₂x₂ is ______. (1 decimal place)", answer: 2.5, tol: 0.02,
      why: "Normal equations with XᵀX = [[4, 4, 3], [4, 6, 3], [3, 3, 3]], Xᵀy = [21, 26, 17] give β̂ = (1.5, 2.5, 1.667)." },
    { id: "s6t01-L4-2", level: 4, type: "nat", marks: 2, q: "Standardised uncorrelated features with XᵀX = diag(4, 1) and Xᵀy = (8, 3), no intercept. The ridge coefficient of the SECOND feature with λ = 2 is ______.", answer: 1, tol: 0.001,
      why: "3/(1 + 2) = 1 (the first is 8/6 = 1.333)." },
    { id: "s6t01-L4-3", level: 4, type: "mcq", marks: 2, q: "Gradient descent on J(b) = (1/2n)Σ(bxᵢ − yᵢ)² with x = (1, 2), y = (2, 4), starting at b = 0 with η = 0.2. After one step b equals", options: ["2.0", "1.0", "0.2", "0.4"], answer: 1,
      why: "Gradient at b = 0: (1/2)Σ(0 − yᵢ)xᵢ = (1/2)(−2 − 8) = −5; b = 0 + 0.2·5 = 1." },
    { id: "s6t01-L4-4", level: 4, type: "mcq", marks: 2, q: "Every y value is multiplied by 10 and every x value is multiplied by 2. The new OLS slope is the old slope", options: ["× 10", "× 20", "× 5", "unchanged"], answer: 2,
      why: "b = Sxy/Sxx scales by 10·2/2² = 5." },
    { id: "s6t01-L4-5", level: 4, type: "nat", marks: 2, q: "A regression on n = 30 observations with p = 4 predictors has SST = 400 and SSE = 100. Its adjusted R² is ______. (3 decimal places)", answer: 0.71, tol: 0.003,
      why: "R² = 0.75; adjusted = 1 − 0.25·29/25 = 1 − 0.29 = 0.71." },
    { id: "s6t01-L4-6", level: 4, type: "mcq", marks: 2, q: "The hat matrix H = X(XᵀX)⁻¹Xᵀ for a model with an intercept and 3 predictors fitted on 50 observations has trace", options: ["50", "4", "47", "3"], answer: 1,
      why: "tr(H) = number of parameters = p + 1." },
    { id: "s6t01-L4-7", level: 4, type: "nat", marks: 2, q: "A ridge fit on a design with singular values d = (3, 1) (so XᵀX has eigenvalues 9 and 1) uses λ = 3. Its effective degrees of freedom Σ dⱼ²/(dⱼ² + λ) is ______. (2 decimal places)", answer: 1, tol: 0.01,
      why: "9/12 + 1/4 = 0.75 + 0.25 = 1.0 (versus 2 for OLS)." },
    { id: "s6t01-L4-8", level: 4, type: "msq", marks: 2, q: "A residual-vs-fitted plot shows residuals that fan out as the fitted value grows. Which statements are TRUE?", options: ["The homoscedasticity assumption is violated", "OLS coefficient estimates are still unbiased", "The usual standard errors of the coefficients are unreliable", "The relationship must be non-linear"], answer: [0, 1, 2],
      why: "Heteroscedasticity leaves unbiasedness intact but breaks the variance formulas; a funnel is not the same as curvature." },

    // ---------- Level 5 boss (9) ----------
    { id: "s6t01-L5-1", level: 5, type: "nat", marks: 1, q: "A regression has R² = 0.36 with a single predictor, and the slope is negative. The correlation coefficient is ______.", answer: -0.6, tol: 0.001,
      why: "|r| = √0.36 = 0.6, with the sign of the slope." },
    { id: "s6t01-L5-2", level: 5, type: "mcq", marks: 1, q: "The Gauss–Markov theorem states that, under its assumptions, the OLS estimator is", options: ["the best linear unbiased estimator", "the maximum-likelihood estimator for any error distribution", "consistent only when errors are normal", "the minimum-variance unbiased estimator among all estimators"], answer: 0,
      why: "BLUE: linear, unbiased, minimum variance within that class; normality is not required." },
    { id: "s6t01-L5-3", level: 5, type: "nat", marks: 2, q: "x = 1, 2, 3, 4, 5, 6 and y = 1, 3, 2, 5, 4, 6. The least-squares slope is ______. (3 decimal places)", answer: 0.886, tol: 0.003,
      why: "x̄ = 3.5, ȳ = 3.5; Sxy = 15.5; Sxx = 17.5; b = 0.886." },
    { id: "s6t01-L5-4", level: 5, type: "nat", marks: 2, q: "Same data (x = 1..6; y = 1, 3, 2, 5, 4, 6). SSE of the least-squares fit is ______. (2 decimal places)", answer: 3.77, tol: 0.03,
      why: "SST = 17.5; SSR = b·Sxy = 0.8857·15.5 = 13.73; SSE = 17.5 − 13.73 = 3.77." },
    { id: "s6t01-L5-5", level: 5, type: "mcq", marks: 2, q: "Ridge regression with λ chosen by minimising TRAINING error will select", options: ["the largest λ in the grid", "the λ that minimises test error", "λ = 0", "λ = 1"], answer: 2,
      why: "Any penalty raises training error relative to OLS." },
    { id: "s6t01-L5-6", level: 5, type: "nat", marks: 2, q: "Standardised uncorrelated features with XᵀX = diag(5, 2) and Xᵀy = (10, 6), no intercept. With ridge λ = 1, the SUM of the two coefficients is ______. (3 decimal places)", answer: 3.667, tol: 0.003,
      why: "10/6 + 6/3 = 1.667 + 2 = 3.667 (OLS would give 2 + 3 = 5)." },
    { id: "s6t01-L5-7", level: 5, type: "mcq", marks: 2, q: "A dataset has n = 50 observations and p = 80 standardised predictors. Which statement is TRUE?", options: ["OLS has a unique solution", "Both OLS and ridge fail", "XᵀX is invertible", "Ridge with λ > 0 has a unique solution"], answer: 3,
      why: "XᵀX is 80 × 80 with rank ≤ 50 (singular); adding λI makes it positive definite." },
    { id: "s6t01-L5-8", level: 5, type: "nat", marks: 2, q: "Gradient descent on J(b) = (1/2n)Σ(bxᵢ − yᵢ)² with x = (1, 3), y = (2, 6) starts at b = 0 with η = 0.1. The value of b after TWO steps is ______. (3 decimal places)", answer: 1.5, tol: 0.003,
      why: "∇J = (1/2)Σ(bxᵢ − yᵢ)xᵢ = (1/2)(10b − 20) = 5b − 10. Step 1: b = 0 + 1 = 1; step 2: b = 1 − 0.1(5 − 10) = 1.5." },
    { id: "s6t01-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["OLS residuals are orthogonal to every column of X", "The lasso penalty is λΣ|βⱼ|", "Ridge regression is equivalent to MAP estimation with a Gaussian prior on β", "Regressing y on x and x on y give lines with reciprocal slopes"], answer: [0, 1, 2],
      why: "The two regression lines differ unless |r| = 1; their slopes multiply to r², not 1." }
  ]
};

// Topic pack: s6t02 Logistic regression, k-nearest neighbour, naive Bayes  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s6t02"] = {
  id: "s6t02",
  title: "Logistic regression, k-nearest neighbour, naive Bayes",
  whyItMatters: "Three classifiers, three different philosophies: a discriminative linear model (logistic regression), a lazy distance-based learner (kNN) and a generative probabilistic model (naive Bayes). GATE DA asks for a sigmoid value, a decision boundary, a kNN vote on a handful of points, or a naive-Bayes posterior from a small count table — all short computations once the formulas are automatic.",

  surveyQuestions: [
    "What does logistic regression model, why is the sigmoid used, and where is its decision boundary?",
    "What is the log-loss (cross-entropy) and its gradient, and why is there no closed-form solution?",
    "How does kNN classify, what does k control, and why does feature scaling matter?",
    "What is the naive Bayes independence assumption, and how is the posterior computed from counts?",
    "What is Laplace (add-one) smoothing and when is it needed?",
    "Which of the three is parametric, which is lazy, and how do their training/prediction costs compare?"
  ],

  mindmap: {
    label: "Three classifiers",
    children: [
      { label: "Logistic regression", children: [
        { label: "p = σ(wᵀx + b), σ(z) = 1/(1 + e⁻ᶻ)" },
        { label: "logit: log(p/(1−p)) = wᵀx + b (linear)" },
        { label: "decision boundary wᵀx + b = 0 (p = 0.5)" },
        { label: "log-loss −Σ[y log p + (1−y) log(1−p)]; convex" },
        { label: "gradient Σ(pᵢ − yᵢ)xᵢ; GD / Newton" },
        { label: "coefficient = change in log-odds per unit; e^w = odds ratio" },
        { label: "L2 regularisation; multinomial = softmax" }
      ]},
      { label: "k-NN", children: [
        { label: "no training (lazy); store data" },
        { label: "predict: majority of k nearest (distance-weighted optional)" },
        { label: "Euclidean / Manhattan / Minkowski; scale features" },
        { label: "small k: low bias, high variance; large k: smooth" },
        { label: "k = n ⇒ majority class everywhere" },
        { label: "odd k avoids ties (binary)" },
        { label: "cost O(n·d) per query; curse of dimensionality" },
        { label: "regression: average of neighbours" }
      ]},
      { label: "Naive Bayes", children: [
        { label: "P(C|x) ∝ P(C)·Π P(xⱼ|C)" },
        { label: "conditional independence given class" },
        { label: "estimates from counts (MLE)" },
        { label: "Laplace: (count + 1)/(N + k)" },
        { label: "Gaussian NB for continuous features" },
        { label: "zero-frequency problem; log-space products" },
        { label: "fast, needs little data, decent even if assumption false" }
      ]},
      { label: "Comparison", children: [
        { label: "generative (NB) vs discriminative (LR)" },
        { label: "linear boundaries: LR, Gaussian NB with shared variance" },
        { label: "non-linear: kNN" },
        { label: "parametric: LR, NB; non-parametric: kNN" }
      ]}
    ]
  },

  notes: [
    { cue: "Logistic regression", items: [
      { t: "formula", x: "Model P(y = 1 | x) = σ(z) with z = wᵀx + b and σ(z) = 1/(1 + e⁻ᶻ). Properties: σ(0) = 0.5, σ(−z) = 1 − σ(z), σ′(z) = σ(z)(1 − σ(z)). The log-odds (logit) is linear: log(p/(1 − p)) = wᵀx + b, so a one-unit increase in xⱼ multiplies the odds by e^{wⱼ}. The decision boundary (p = 0.5) is the hyperplane wᵀx + b = 0 — logistic regression is a linear classifier despite the non-linear sigmoid." },
      { t: "example", x: "z = 0.4 + 0.5x₁ − 0.3x₂ at x = (2, 4): z = 0.4 + 1 − 1.2 = 0.2, p = σ(0.2) = 0.5498 → class 1. Boundary: 0.4 + 0.5x₁ − 0.3x₂ = 0, i.e. x₂ = (0.4 + 0.5x₁)/0.3. If p = 0.8 then the log-odds is log 4 = 1.386; if the coefficient of x₁ is 0.5, raising x₁ by 2 multiplies the odds by e¹ = 2.718." },
      { t: "formula", x: "Training maximises the likelihood, i.e. minimises the log-loss (binary cross-entropy) L = −Σᵢ [yᵢ log pᵢ + (1 − yᵢ) log(1 − pᵢ)], which is convex in (w, b) but has no closed form. Gradient: ∂L/∂w = Σᵢ (pᵢ − yᵢ)xᵢ, ∂L/∂b = Σᵢ (pᵢ − yᵢ); update w ← w − η·∇. Newton's method (IRLS) converges in a few steps. L2 regularisation adds λ‖w‖² and is needed when classes are perfectly separable (otherwise ‖w‖ → ∞)." },
      { t: "example", x: "Log-loss of predictions p = 0.9, 0.2, 0.6 for labels 1, 0, 1: −[log 0.9 + log 0.8 + log 0.6]/3 = (0.1054 + 0.2231 + 0.5108)/3 = 0.2798. One GD step from w = (0, 0) (bias first) with η = 0.1 on points x = 2, −1, 0.5 with labels 1, 0, 1: all pᵢ = 0.5; gradient Σ(pᵢ − yᵢ)(1, xᵢ) = (−0.5)(1, 2) + (0.5)(1, −1) + (−0.5)(1, 0.5) = (−0.5, −1.75); w ← (0.05, 0.175)." },
      { t: "trap", x: "Logistic regression does not minimise squared error (non-convex with the sigmoid) and does not output class labels — a threshold (0.5 by default, lower for recall) turns probabilities into decisions. Multiclass: one-vs-rest or softmax (multinomial) regression; the softmax of (z₁, …, z_K) is e^{zₖ}/Σe^{zⱼ}. Odds ratio ≠ probability ratio." }
    ]},
    { cue: "k-nearest neighbours", items: [
      { t: "def", x: "kNN stores the training set (lazy learning, zero training cost) and classifies a query by the majority label among its k nearest training points under a distance (Euclidean √Σ(xⱼ − zⱼ)², Manhattan Σ|xⱼ − zⱼ|, Minkowski with general p). Ties are broken by using odd k (binary case), by distance weighting (weight 1/d), or arbitrarily. kNN regression averages the neighbours' targets. Prediction costs O(n·d) per query without an index (k-d trees help in low d)." },
      { t: "formula", x: "k controls the bias–variance trade-off: k = 1 fits the training data perfectly (zero training error, highest variance, jagged boundary); k = n predicts the majority class everywhere (maximum bias). Choose k by cross-validation, typically around √n. Features must be scaled (standardise or min–max) — a feature in metres and one in millimetres otherwise dominate the distance. Irrelevant features and high dimensionality hurt (curse of dimensionality: all distances become similar)." },
      { t: "example", x: "Training points: class P at (0, 0), (2, 2); class Q at (3, 0), (0, 3), (4, 4). Query (1, 1): Euclidean distances P 1.41, P 1.41, Q 2.24, Q 2.24, Q 4.24. k = 1 or 3: P (two P's among the three nearest); k = 5: Q (3 Q vs 2 P). The same ranking holds for Manhattan here (2, 2, 3, 3, 6), but in general the metric can change the neighbours." },
      { t: "trap", x: "kNN's training error with k = 1 is 0 (each point is its own nearest neighbour) — meaningless for model selection; use leave-one-out instead. kNN decision boundaries are piecewise linear (Voronoi cells for k = 1) and can be arbitrarily non-linear; it is non-parametric. Weighted kNN with weights 1/d can let a single very close neighbour outvote several farther ones." }
    ]},
    { cue: "Naive Bayes", items: [
      { t: "formula", x: "Bayes' rule with the naive assumption that features are conditionally independent given the class: P(C | x₁..x_d) ∝ P(C)·Π P(xⱼ | C). Classify to the class with the largest product (compare unnormalised scores; divide by their sum for posteriors). Categorical features: P(xⱼ = v | C) = count(xⱼ = v, C)/count(C). Continuous features: Gaussian NB uses a normal density with per-class mean and variance. Products of many small numbers underflow — sum logs instead." },
      { t: "example", x: "Spam filter: P(spam) = 0.3. Among spam, P('free' | spam) = 0.6, P('meeting' | spam) = 0.1; among ham, P('free' | ham) = 0.1, P('meeting' | ham) = 0.5. Message containing both words: spam score 0.3·0.6·0.1 = 0.018; ham score 0.7·0.1·0.5 = 0.035. Posterior P(spam | both) = 0.018/0.053 = 0.34 → ham." },
      { t: "formula", x: "Zero-frequency problem: a feature value never seen with a class gives P = 0 and wipes out the product. Laplace (add-one) smoothing: P(xⱼ = v | C) = (count + 1)/(count(C) + k) where k is the number of distinct values of xⱼ; add-α generalises it. Smoothing is applied to every value of the feature, not only the unseen one, so the probabilities still sum to 1." },
      { t: "example", x: "Class C has 8 training examples; feature Colour ∈ {red, green, blue} appears in them as red 5, green 3, blue 0. MLE: P(blue | C) = 0; Laplace: (0 + 1)/(8 + 3) = 1/11 = 0.0909, P(red | C) = 6/11, P(green | C) = 4/11." },
      { t: "trap", x: "Naive Bayes is generative (models P(x | C)) while logistic regression is discriminative (models P(C | x) directly); NB needs less data and trains in one pass of counting, but its probabilities are poorly calibrated when features are correlated (it double-counts evidence). With Gaussian class-conditionals sharing one variance per feature, Gaussian NB's boundary is linear; with different variances it is quadratic. Duplicating a feature changes NB's output but not a correctly fitted logistic regression's." }
    ]}
  ],

  summary: "Logistic: p = σ(wᵀx + b), σ(0) = 0.5, logit linear, boundary wᵀx + b = 0, coefficient = log-odds change (e^w odds ratio); log-loss convex, gradient Σ(pᵢ − yᵢ)xᵢ, no closed form; regularise when separable; softmax for multiclass. kNN: lazy, majority of k nearest, scale features, k small ⇒ variance, k = n ⇒ majority class, k = 1 training error 0, choose k by CV, O(nd) per query, non-parametric piecewise-linear boundaries. Naive Bayes: P(C|x) ∝ P(C)ΠP(xⱼ|C), counts for MLE, Laplace (count + 1)/(N + k) fixes zero frequencies, Gaussian NB for continuous, generative, fast, double-counts correlated features.",

  examples: [
    { q: "A logistic model has z = −1 + 2x. Find P(y = 1) at x = 1 and x = 0.25, and the x at which the boundary lies.",
      a: "x = 1: z = 1, p = σ(1) = 0.731. x = 0.25: z = −0.5, p = 0.378 → class 0. Boundary: z = 0 ⇒ x = 0.5." },
    { q: "Training points: class R at (0, 0), (1, 0), (1, 1); class B at (0, 1), (2, 2), (3, 3). Classify the query (2, 1) with k = 1 and k = 3 (Euclidean; break any tie at the k-th position in favour of the point listed first).",
      a: "Distances: (2, 2) B 1.0; (1, 1) R 1.0; (1, 0) R 1.41; (0, 1) B 2.0; (3, 3) B 2.24; (0, 0) R 2.24. k = 1: tie at distance 1 between B and R — resolved to R only by the stated rule, which is exactly why ties are avoided in practice; k = 3: B, R, R → R." },
    { q: "Play/NotPlay data: P(Play) = 9/14, P(NotPlay) = 5/14. P(Outlook = Sunny | Play) = 2/9, P(Sunny | NotPlay) = 3/5; P(Wind = Strong | Play) = 3/9, P(Strong | NotPlay) = 3/5. Classify (Sunny, Strong).",
      a: "Play: (9/14)(2/9)(3/9) = 0.0476. NotPlay: (5/14)(3/5)(3/5) = 0.1286. NotPlay wins; P(NotPlay | x) = 0.1286/0.1762 = 0.73." }
  ],

  videos: [
    { title: "StatQuest — Logistic Regression (series), K-nearest neighbors, Naive Bayes (clearly explained)", url: "https://www.youtube.com/c/joshstarmer", note: "The three playlists cover exactly this pack; watch the log-odds and the Laplace-smoothing videos." },
    { title: "NPTEL — Introduction to Machine Learning (Balaraman Ravindran): logistic regression, kNN, naive Bayes weeks", url: "https://onlinecourses.nptel.ac.in/noc23_cs18/preview", note: "GATE-style derivations." },
    { title: "Stanford CS229 — notes on logistic regression, generative learning (GDA, naive Bayes)", url: "https://cs229.stanford.edu/", note: "Generative vs discriminative, Laplace smoothing." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'logistic regression, k-nearest neighbour, naive Bayes classifier'." }
  ],

  flashcards: [
    { f: "Sigmoid and its key values", b: "σ(z) = 1/(1 + e⁻ᶻ); σ(0) = 0.5; σ(−z) = 1 − σ(z); σ′ = σ(1 − σ)" },
    { f: "Logistic regression models", b: "log-odds log(p/(1−p)) = wᵀx + b — linear in x" },
    { f: "Logistic decision boundary", b: "wᵀx + b = 0 (p = 0.5): a hyperplane" },
    { f: "Interpretation of a logistic coefficient wⱼ", b: "one-unit increase in xⱼ multiplies the odds by e^{wⱼ}" },
    { f: "Log-loss (binary cross-entropy)", b: "−Σ[y log p + (1 − y) log(1 − p)]; convex; no closed form" },
    { f: "Gradient of log-loss w.r.t. w", b: "Σ(pᵢ − yᵢ)xᵢ" },
    { f: "Why regularise logistic regression on separable data?", b: "otherwise ‖w‖ → ∞ (likelihood keeps improving)" },
    { f: "Multiclass logistic regression", b: "softmax: P(k) = e^{zₖ}/Σe^{zⱼ} (or one-vs-rest)" },
    { f: "kNN training cost / prediction cost", b: "none (lazy) / O(n·d) per query" },
    { f: "Effect of k in kNN", b: "small k: low bias, high variance; large k: smoother, higher bias; k = n ⇒ majority class" },
    { f: "kNN training error at k = 1", b: "zero — useless for choosing k; use CV / LOO" },
    { f: "Why scale features for kNN?", b: "distances are dominated by large-range features" },
    { f: "Curse of dimensionality (kNN)", b: "in high d all points are nearly equidistant; neighbours stop being meaningful" },
    { f: "Naive Bayes rule", b: "P(C|x) ∝ P(C)·Π P(xⱼ|C) — conditional independence given the class" },
    { f: "Laplace smoothing", b: "(count + 1)/(N_C + k), k = number of values of the feature" },
    { f: "Why Laplace smoothing?", b: "a zero count would make the whole product zero" },
    { f: "Generative vs discriminative", b: "NB models P(x|C) and P(C); logistic regression models P(C|x) directly" },
    { f: "Gaussian NB boundary", b: "linear if class variances are shared per feature; quadratic otherwise" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s6t02-L1-1", level: 1, type: "nat", marks: 1, q: "σ(z) = 1/(1 + e⁻ᶻ). The value of σ(0) is ______.", answer: 0.5, tol: 0.001,
      why: "e⁰ = 1, so 1/(1 + 1)." },
    { id: "s6t02-L1-2", level: 1, type: "mcq", marks: 1, q: "The decision boundary of logistic regression P(y = 1|x) = σ(wᵀx + b) at threshold 0.5 is", options: ["the hyperplane wᵀx + b = 0.5", "the hyperplane wᵀx + b = 0", "a circle", "a sigmoid curve"], answer: 1,
      why: "σ(z) = 0.5 exactly when z = 0." },
    { id: "s6t02-L1-3", level: 1, type: "mcq", marks: 1, q: "In k-nearest neighbours, the 'training' phase", options: ["estimates class-conditional probabilities", "builds a decision tree", "stores the training data and does nothing else", "fits a weight vector by gradient descent"], answer: 2,
      why: "kNN is a lazy learner; all work happens at prediction time." },
    { id: "s6t02-L1-4", level: 1, type: "mcq", marks: 1, q: "Naive Bayes assumes that the features are", options: ["conditionally independent given the class", "normally distributed with equal means", "independent of the class", "linearly separable"], answer: 0,
      why: "P(x₁..x_d | C) = Π P(xⱼ | C) is the 'naive' step." },
    { id: "s6t02-L1-5", level: 1, type: "nat", marks: 1, q: "A logistic model gives z = 2 for an input. P(y = 1) = σ(2) = ______. (3 decimal places)", answer: 0.881, tol: 0.002,
      why: "1/(1 + e⁻²) = 1/(1 + 0.1353) = 0.881." },
    { id: "s6t02-L1-6", level: 1, type: "mcq", marks: 1, q: "With k = n (the whole training set) in kNN classification, every query is assigned", options: ["a random class", "the class of its nearest neighbour", "the minority class", "the majority class of the training set"], answer: 3,
      why: "All points vote regardless of the query." },
    { id: "s6t02-L1-7", level: 1, type: "nat", marks: 1, q: "A class has 10 training examples in which a 4-valued feature takes value v 2 times. With Laplace (add-one) smoothing, P(v | class) = ______. (3 decimal places)", answer: 0.214, tol: 0.002,
      why: "(2 + 1)/(10 + 4) = 3/14." },

    // ---------- Level 2 (8) ----------
    { id: "s6t02-L2-1", level: 2, type: "nat", marks: 1, q: "A logistic model is z = −1 + 3x. P(y = 1) at x = 0.6 is ______. (3 decimal places)", answer: 0.69, tol: 0.002,
      why: "z = −1 + 1.8 = 0.8; σ(0.8) = 1/(1 + e^(−0.8)) = 0.690." },
    { id: "s6t02-L2-2", level: 2, type: "nat", marks: 1, q: "For the model z = −1 + 3x, the value of x on the decision boundary (p = 0.5) is ______. (3 decimal places)", answer: 0.333, tol: 0.001,
      why: "z = 0 ⇒ x = 1/3." },
    { id: "s6t02-L2-3", level: 2, type: "mcq", marks: 1, q: "A logistic coefficient for feature x is 0.7. A one-unit increase in x multiplies the ODDS of y = 1 by", options: ["σ(0.7) ≈ 0.67", "0.7", "e^0.7 ≈ 2.01", "1.7"], answer: 2,
      why: "Log-odds rise by 0.7, so odds are multiplied by e^0.7." },
    { id: "s6t02-L2-4", level: 2, type: "mcq", marks: 1, q: "Training points: class A at (1, 1), (2, 1), (1, 2); class B at (4, 4), (5, 4), (4, 5), (3, 3). With Euclidean distance and k = 3, the query (2.5, 2.5) is classified as", options: ["a tie", "undefined", "B", "A"], answer: 3,
      why: "Nearest: (3, 3) B at 0.71, then (2, 1) A and (1, 2) A at 1.58 — two A's among three." },
    { id: "s6t02-L2-5", level: 2, type: "mcq", marks: 1, q: "Which classifier's prediction time grows linearly with the number of TRAINING examples?", options: ["k-nearest neighbours", "all three equally", "logistic regression", "naive Bayes"], answer: 0,
      why: "kNN must compute distances to all n stored points per query." },
    { id: "s6t02-L2-6", level: 2, type: "nat", marks: 1, q: "P(spam) = 0.4. Given the class, P(word₁ | spam) = 0.5, P(word₂ | spam) = 0.2, P(word₁ | ham) = 0.1, P(word₂ | ham) = 0.4. The unnormalised naive-Bayes score for spam on a message containing both words is ______. (3 decimal places)", answer: 0.04, tol: 0.001,
      why: "0.4 × 0.5 × 0.2 = 0.04 (ham: 0.6 × 0.1 × 0.4 = 0.024)." },
    { id: "s6t02-L2-7", level: 2, type: "mcq", marks: 1, q: "Why is k usually chosen odd for binary kNN?", options: ["odd k is faster", "to avoid tied votes", "to reduce bias", "to make the boundary linear"], answer: 1,
      why: "An odd number of binary votes cannot split evenly." },
    { id: "s6t02-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements about logistic regression are TRUE?", options: ["It is a linear classifier", "Its loss function is convex", "It has a closed-form solution like OLS", "It outputs a probability, which is thresholded to get a class"], answer: [0, 1, 3],
      why: "The log-loss must be minimised iteratively (GD or Newton)." },

    // ---------- Level 3 (8) ----------
    { id: "s6t02-L3-1", level: 3, type: "nat", marks: 2, q: "Using the scores from a naive-Bayes model, spam score = 0.04 and ham score = 0.024. The posterior probability of spam is ______. (3 decimal places)", answer: 0.625, tol: 0.002,
      why: "0.04/(0.04 + 0.024) = 0.625." },
    { id: "s6t02-L3-2", level: 3, type: "nat", marks: 2, q: "Predicted probabilities 0.8, 0.3, 0.9 for true labels 1, 0, 1. The average log-loss −(1/3)Σ[y log p + (1 − y) log(1 − p)] (natural log) is ______. (3 decimal places)", answer: 0.228, tol: 0.003,
      why: "−[log 0.8 + log 0.7 + log 0.9]/3 = (0.2231 + 0.3567 + 0.1054)/3 = 0.228." },
    { id: "s6t02-L3-3", level: 3, type: "mcq", marks: 2, q: "Training points: class R at (1, 1), (2, 2), (1, 3); class B at (4, 1), (5, 2), (4, 3). With Euclidean distance and k = 3, the query (3, 2) is classified as", options: ["B", "R", "a tie", "depends on the metric only"], answer: 0,
      why: "Distances: (2, 2) R 1.0; (4, 1) B 1.41; (4, 3) B 1.41; then (5, 2) B at 2.0. The three nearest are R, B, B → B." },
    { id: "s6t02-L3-4", level: 3, type: "nat", marks: 2, q: "Logistic regression with w = (w₀, w₁) = (0, 0) (bias first) is trained by one gradient-descent step with η = 0.2 on points x = 1, −2, 3 with labels 1, 0, 1, using the gradient Σ(pᵢ − yᵢ)(1, xᵢ). The new w₁ is ______. (3 decimal places)", answer: 0.6, tol: 0.002,
      why: "All pᵢ = 0.5: Σ(pᵢ − yᵢ)xᵢ = (−0.5)(1) + (0.5)(−2) + (−0.5)(3) = −3; w₁ = 0 + 0.2 × 3 = 0.6." },
    { id: "s6t02-L3-5", level: 3, type: "mcq", marks: 1, q: "A feature value never appears with class C in training. Without smoothing, naive Bayes assigns to any test example containing that value", options: ["an error", "P(C | x) = P(C)", "a posterior computed from the other features only", "P(C | x) = 0 regardless of the other features"], answer: 3,
      why: "One zero factor kills the whole product — the zero-frequency problem." },
    { id: "s6t02-L3-6", level: 3, type: "nat", marks: 2, q: "Class C has 12 training examples; a 3-valued feature shows value a 7 times, b 5 times, c 0 times. With Laplace smoothing, P(a | C) + P(c | C) = ______. (3 decimal places)", answer: 0.6, tol: 0.002,
      why: "(7 + 1)/15 + (0 + 1)/15 = 9/15." },
    { id: "s6t02-L3-7", level: 3, type: "mcq", marks: 2, q: "Two features: income in rupees (range 10⁴–10⁶) and age in years (18–70). Unscaled kNN with Euclidean distance will", options: ["effectively ignore income", "fail to run", "effectively ignore age", "weight both equally"], answer: 2,
      why: "Income differences dwarf age differences in the distance." },
    { id: "s6t02-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements about kNN are TRUE?", options: ["Its training error at k = 1 is zero", "Its decision boundary can be non-linear", "It is a parametric model", "Increasing k generally reduces variance"], answer: [0, 1, 3],
      why: "kNN keeps the whole dataset instead of a fixed set of parameters — non-parametric." },

    // ---------- Level 4 (8) ----------
    { id: "s6t02-L4-1", level: 4, type: "nat", marks: 2, q: "A logistic model gives P(y = 1 | x) = 0.2 for an input. The log-odds (natural log) for that input is ______. (3 decimal places)", answer: -1.386, tol: 0.003,
      why: "log(0.2/0.8) = log 0.25 = −1.386." },
    { id: "s6t02-L4-2", level: 4, type: "mcq", marks: 2, q: "Logistic regression is fitted on linearly separable data WITHOUT regularisation. Which statement is TRUE?", options: ["The weights diverge (‖w‖ → ∞) as training continues", "The log-loss cannot be reduced below log 2", "The weights converge to a unique finite optimum", "The model cannot separate the data"], answer: 0,
      why: "Scaling w up keeps increasing the likelihood when every point is on the correct side." },
    { id: "s6t02-L4-3", level: 4, type: "nat", marks: 2, q: "Softmax over scores z = (2, 0, 0). The probability of the first class is ______. (3 decimal places)", answer: 0.787, tol: 0.003,
      why: "e²/(e² + 1 + 1) = 7.389/9.389 = 0.787." },
    { id: "s6t02-L4-4", level: 4, type: "mcq", marks: 2, q: "Distance-weighted kNN (weight 1/d) with k = 3 has neighbours at distances 0.4 (class X), 1.0 (class Y) and 1.0 (class Y). The prediction is", options: ["X only if k = 1", "X, because 2.5 > 1 + 1", "Y, because two neighbours are Y", "a tie"], answer: 1,
      why: "Weights: X gets 1/0.4 = 2.5; Y gets 1 + 1 = 2. The single close neighbour outvotes two farther ones." },
    { id: "s6t02-L4-5", level: 4, type: "nat", marks: 2, q: "Gaussian naive Bayes: for class C, feature x has mean 10 and standard deviation 2. The class-conditional density at x = 12, using (1/(σ√(2π)))·exp(−(x − μ)²/(2σ²)), is ______. (3 decimal places)", answer: 0.121, tol: 0.002,
      why: "(1/(2·2.5066))·e^(−4/8) = 0.1995 × 0.6065 = 0.121." },
    { id: "s6t02-L4-6", level: 4, type: "mcq", marks: 2, q: "A naive-Bayes text classifier is given the same word feature twice (duplicated column). Compared with the original model, the duplicate", options: ["makes all posteriors equal", "halves the posterior", "makes the classifier more confident in the direction that word points (evidence double-counted)", "has no effect, since NB is robust to correlated features"], answer: 2,
      why: "The likelihood term for that word is squared — exactly the correlated-features weakness of NB." },
    { id: "s6t02-L4-7", level: 4, type: "nat", marks: 2, q: "Training set: 60 examples of class 0 and 40 of class 1. kNN with k = 100 is used. The predicted class for any query is ______ (enter 0 or 1).", answer: 0, tol: 0.001,
      why: "k = n ⇒ majority vote of the whole set." },
    { id: "s6t02-L4-8", level: 4, type: "msq", marks: 2, q: "Which statements about naive Bayes are TRUE?", options: ["It is a generative classifier", "Training requires iterative optimisation", "It produces well-calibrated probabilities even when features are strongly correlated", "Gaussian NB with shared per-feature variances has a linear decision boundary"], answer: [0, 3],
      why: "NB trains by counting (one pass) and is over-confident with correlated features." },

    // ---------- Level 5 boss (9) ----------
    { id: "s6t02-L5-1", level: 5, type: "nat", marks: 1, q: "σ(−1.5) = ______. (3 decimal places)", answer: 0.182, tol: 0.002,
      why: "1 − σ(1.5) = 1 − 0.8176." },
    { id: "s6t02-L5-2", level: 5, type: "mcq", marks: 1, q: "Which classifier is discriminative?", options: ["logistic regression", "Gaussian discriminant analysis", "a mixture model", "naive Bayes"], answer: 0,
      why: "It models P(y | x) directly rather than P(x | y)P(y)." },
    { id: "s6t02-L5-3", level: 5, type: "nat", marks: 2, q: "Logistic model z = 1.5 − 0.5x₁ + x₂. At x = (3, 0.5), P(y = 1) = ______. (3 decimal places)", answer: 0.622, tol: 0.003,
      why: "z = 1.5 − 1.5 + 0.5 = 0.5; σ(0.5) = 0.6225." },
    { id: "s6t02-L5-4", level: 5, type: "mcq", marks: 2, q: "Training points: class P at (0, 0), (3, 0), (0, 3); class Q at (2, 2), (4, 4), (3, 3). With Manhattan distance and k = 3, the query (1, 1) is classified as", options: ["Q", "cannot be decided with Manhattan distance", "tie", "P"], answer: 3,
      why: "Manhattan distances: (0,0) P 2, (2,2) Q 2, (3,0) P 3, (0,3) P 3, (3,3) Q 4, (4,4) Q 6. The third neighbour is one of the two P's at distance 3 whichever tie-break is used, giving P 2–1." },
    { id: "s6t02-L5-5", level: 5, type: "nat", marks: 2, q: "Naive Bayes with P(C₁) = 0.5, P(C₂) = 0.5. For an input, P(x₁ | C₁) = 0.9, P(x₂ | C₁) = 0.2, P(x₁ | C₂) = 0.3, P(x₂ | C₂) = 0.8. The posterior P(C₁ | x) is ______. (3 decimal places)", answer: 0.429, tol: 0.003,
      why: "Scores 0.5·0.18 = 0.09 and 0.5·0.24 = 0.12; 0.09/0.21 = 0.429." },
    { id: "s6t02-L5-6", level: 5, type: "mcq", marks: 2, q: "An email classifier's Laplace-smoothed estimate for a word that appears in 0 of 50 ham messages, with a binary (present/absent) feature, is", options: ["1/50", "0", "1/51", "1/52"], answer: 3,
      why: "(0 + 1)/(50 + 2): the feature has 2 possible values." },
    { id: "s6t02-L5-7", level: 5, type: "nat", marks: 2, q: "A logistic coefficient is w = 1.2 for a binary feature. The odds ratio between feature = 1 and feature = 0 is ______. (2 decimal places)", answer: 3.32, tol: 0.03,
      why: "The odds ratio for a one-unit change is e^w = e^1.2 ≈ 3.32." },
    { id: "s6t02-L5-8", level: 5, type: "mcq", marks: 2, q: "Leave-one-out error is used to select k for kNN on 200 points. Which k would a naive reading of TRAINING error pick, and why is that wrong?", options: ["k = 1, because training error is 0 there but it overfits", "k = √200, because training error is minimised there", "k = 200, because training error is 0 there", "any k, since training error is constant"], answer: 0,
      why: "Each training point is its own nearest neighbour at k = 1; LOO removes that self-match." },
    { id: "s6t02-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["The logit transform maps probabilities (0, 1) to the whole real line", "kNN with k = 1 partitions the plane into Voronoi cells", "Naive Bayes requires numerical optimisation to train", "Softmax regression with two classes is equivalent to binary logistic regression"], answer: [0, 1, 3],
      why: "NB is trained by counting; no iterative optimisation." }
  ]
};

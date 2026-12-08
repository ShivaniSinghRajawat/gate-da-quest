// Topic pack: s6t05 Bias–variance trade-off and cross-validation (LOO, k-fold)  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s6t05"] = {
  id: "s6t05",
  title: "Bias–variance trade-off and cross-validation",
  whyItMatters: "This is the glue between every model in the ML section: why a flexible model can be worse, how to measure generalisation honestly, and how to pick hyper-parameters. GATE DA asks for the bias–variance decomposition, which direction a change pushes bias and variance, how many models k-fold CV trains, the LOO error of kNN on a tiny set, and how to read a learning curve.",

  surveyQuestions: [
    "What is the bias–variance decomposition of expected squared error, and what is the irreducible term?",
    "How do model complexity, training-set size and regularisation move bias and variance?",
    "How do training error, validation error and test error differ in role, and why must the test set be touched once?",
    "What exactly happens in k-fold and leave-one-out CV, and how many fits does each need?",
    "What are the bias and variance properties of LOO versus 5/10-fold estimates?",
    "What are stratified CV, nested CV and the bootstrap, and when are they needed?"
  ],

  mindmap: {
    label: "Generalisation",
    children: [
      { label: "Bias–variance", children: [
        { label: "E[(y − f̂)²] = Bias² + Var + σ² (irreducible)" },
        { label: "bias = E[f̂] − f: systematic error" },
        { label: "variance = E[(f̂ − E[f̂])²]: sensitivity to the sample" },
        { label: "complexity ↑: bias ↓, variance ↑" },
        { label: "more data: variance ↓, bias same" },
        { label: "regularisation / averaging: variance ↓" }
      ]},
      { label: "Under/overfitting", children: [
        { label: "underfit: high train error, high test error, high bias" },
        { label: "overfit: low train error, high test error, high variance" },
        { label: "U-shaped test error vs complexity" },
        { label: "learning curves: gap = variance; plateau = bias" }
      ]},
      { label: "Data splits", children: [
        { label: "train / validation / test" },
        { label: "validation: choose hyper-parameters" },
        { label: "test: one final, unbiased estimate" },
        { label: "no leakage: scaler fitted on train only" }
      ]},
      { label: "k-fold CV", children: [
        { label: "k folds; train on k−1, validate on 1; average" },
        { label: "k fits of size (k−1)n/k" },
        { label: "k = 5 or 10 typical" },
        { label: "stratified: class ratios preserved per fold" },
        { label: "repeated / shuffled CV" }
      ]},
      { label: "LOO", children: [
        { label: "k = n: n fits on n − 1 points" },
        { label: "nearly unbiased, high variance, expensive" },
        { label: "deterministic (no randomness)" },
        { label: "closed form for OLS via leverage" }
      ]},
      { label: "Other", children: [
        { label: "nested CV for selection + estimation" },
        { label: "bootstrap: 63.2% in-bag, OOB error" },
        { label: "hold-out: fast, high variance" },
        { label: "time series: forward chaining" }
      ]}
    ]
  },

  notes: [
    { cue: "Bias–variance decomposition", items: [
      { t: "formula", x: "For y = f(x) + ε with E[ε] = 0, Var(ε) = σ², and a learner producing f̂ from a random training set, the expected squared prediction error at x is E[(y − f̂(x))²] = (E[f̂(x)] − f(x))² + E[(f̂(x) − E[f̂(x)])²] + σ² = Bias² + Variance + irreducible noise. Bias: systematic error of the average model; variance: how much the fitted model wobbles across training sets; σ²: noise no model can remove." },
      { t: "example", x: "At a point, the true f(x) = 10, noise σ² = 4. Over many training sets a learner's predictions average 8 with variance 3. Bias² = (8 − 10)² = 4; expected squared error = 4 + 3 + 4 = 11. A second learner averages 9.5 with variance 6: error = 0.25 + 6 + 4 = 10.25 — slightly better despite much higher variance." },
      { t: "trap", x: "The decomposition is for squared loss; for 0–1 loss there is no clean additive split. 'Bias' here is about the learner's average over datasets, not the error on one dataset. Even a perfect learner has expected error σ². Bias and variance are properties of the learning procedure, so 'the variance of kNN' means variance of the predictions across training sets, not of the data." }
    ]},
    { cue: "What moves bias and variance", items: [
      { t: "formula", x: "Model complexity (polynomial degree, tree depth, number of hidden units, small k in kNN, large C or γ in SVM, small λ in ridge) decreases bias and increases variance; test error is U-shaped in complexity while training error keeps falling. More training data reduces variance (and leaves bias essentially unchanged); regularisation, pruning, early stopping and averaging (bagging) reduce variance at the cost of some bias; boosting mainly reduces bias. Feature selection can reduce variance but may add bias." },
      { t: "example", x: "Linear model on a quadratic truth: high bias, low variance (underfits — training and test error both high, close together). Degree-15 polynomial on 20 points: low bias, huge variance (training error ≈ 0, test error large — the gap is the signature of overfitting). 1-NN: training error 0, high variance; 50-NN on 100 points: smooth, higher bias." },
      { t: "formula", x: "Learning curves plot error against training-set size. High variance: a large gap between training (low) and validation (high) error that narrows as n grows — more data helps. High bias: both curves plateau close together at a high error — more data will not help; a richer model or better features will. Validation curves plot error against a hyper-parameter and show the U shape." }
    ]},
    { cue: "Train / validation / test and k-fold CV", items: [
      { t: "def", x: "Split the data into a training set (fit parameters), a validation set (choose hyper-parameters / models) and a test set (one final estimate of generalisation error — never used for any choice, or its estimate is optimistically biased). Cross-validation replaces the single validation split: in k-fold CV the training data is divided into k roughly equal folds; for each fold, train on the other k − 1 folds and evaluate on the held-out fold; the CV estimate is the average of the k fold errors (weighted by fold size if unequal). Each example is validated exactly once and used for training k − 1 times." },
      { t: "formula", x: "Cost: k model fits, each on (k − 1)n/k examples. To tune a hyper-parameter over m candidate values with k-fold CV: m·k fits (plus one final refit on all data with the chosen value). Typical k = 5 or 10. Stratified k-fold keeps each fold's class proportions equal to the overall ones — essential for imbalanced classes and small data. Shuffle before splitting unless the order carries information (time series: use forward-chaining splits)." },
      { t: "example", x: "n = 120 examples, 6-fold CV: each fold has 20 examples; each fit uses 100. Fold error rates 0.10, 0.15, 0.05, 0.20, 0.10, 0.12 → CV error 0.72/6 = 0.12. Tuning 4 values of k for kNN by 5-fold CV = 20 fits; with LOO on n = 120 it would be 480." },
      { t: "trap", x: "Any preprocessing that looks at labels or at the whole dataset (feature selection by correlation with y, scaling with global mean/sd, oversampling) must be done INSIDE each fold, on the training folds only; otherwise the CV estimate leaks information and is optimistic. Selecting the best of many models by CV and then reporting that same CV score is also optimistic — nested CV (an inner loop for selection, an outer loop for estimation) fixes it." }
    ]},
    { cue: "Leave-one-out and the bootstrap", items: [
      { t: "def", x: "LOO is k-fold with k = n: n fits, each on n − 1 examples, each validated on the single left-out point. Its estimate is nearly unbiased for the error of a model trained on n − 1 points (almost the full data), but has HIGH variance because the n training sets overlap almost completely and the per-point 0/1 outcomes are noisy; it is also the most expensive (except for OLS, where LOO residuals eᵢ/(1 − hᵢᵢ) give it in closed form). LOO is deterministic: no random fold assignment, so it cannot be 'repeated'. 5- or 10-fold CV trades a little pessimistic bias (smaller training sets) for lower variance and cost." },
      { t: "example", x: "1-NN LOO on the 1-D points (class): 1(A), 2(A), 3(B), 4(A), 5(B), 6(B). Leaving out each point and looking at its nearest neighbour among the rest (ties to both sides count as both labels): 1 → 2(A) ✓; 2 → 1(A)/3(B) tie; 3 → 2(A)/4(A) → A ✗; 4 → 3(B)/5(B) → B ✗; 5 → 4(A)/6(B) tie; 6 → 5(B) ✓. Ignoring the two ties, 2 of 4 decided points are wrong — LOO error 0.5; the training error of 1-NN is 0, which shows why training error is useless here." },
      { t: "formula", x: "Bootstrap: draw n examples WITH replacement; each original example is left out with probability (1 − 1/n)ⁿ → e⁻¹ ≈ 0.368, so about 63.2% of distinct examples are 'in the bag'. The out-of-bag (OOB) examples serve as a validation set for that bootstrap model — random forests get their error estimate this way without a separate CV. Hold-out (a single split, e.g. 70/30) is fastest but its estimate varies a lot with the particular split." }
    ]}
  ],

  summary: "Expected squared error = Bias² + Variance + σ²; bias = systematic (average model) error, variance = sensitivity to the training sample, σ² irreducible. Complexity ↑ ⇒ bias ↓ variance ↑ (U-shaped test error); more data ⇒ variance ↓; regularisation/pruning/bagging ⇒ variance ↓; boosting ⇒ bias ↓. Overfit: low train, high test (gap); underfit: both high. Learning curves: gap = variance, plateau = bias. Train/validation/test; test touched once; preprocessing inside folds; nested CV for selection + estimation. k-fold: k fits on (k−1)n/k, each point validated once; tuning m values costs m·k fits; stratify for imbalance. LOO: k = n, nearly unbiased, high variance, expensive, deterministic; closed form for OLS. Bootstrap: 63.2% in-bag, OOB error; hold-out is high-variance.",

  examples: [
    { q: "At an input x the true value is 20 with noise variance 9. Learner A's predictions across training sets have mean 17 and variance 2; learner B's have mean 19 and variance 8. Which has the lower expected squared error?",
      a: "A: 9 + 2 + 9 = 20. B: 1 + 8 + 9 = 18. B wins — its extra variance is more than paid for by the bias reduction. Both are bounded below by σ² = 9." },
    { q: "n = 200. Compare the number of model fits and the training-set size per fit for 10-fold CV and LOO; then for tuning 6 candidate values of a hyper-parameter with each.",
      a: "10-fold: 10 fits on 180 examples; LOO: 200 fits on 199. Tuning 6 values: 60 fits (10-fold) versus 1,200 (LOO)." },
    { q: "5-fold CV on 100 examples gives fold errors 8/20, 6/20, 10/20, 5/20, 11/20. Report the CV error. The model is then selected among 30 candidates by this CV score; is 40% a fair estimate of its test error?",
      a: "CV error = (8 + 6 + 10 + 5 + 11)/100 = 0.40. No — the best of 30 noisy estimates is optimistically biased (winner's curse); use nested CV or a separate test set for the final number." }
  ],

  videos: [
    { title: "StatQuest — Machine Learning Fundamentals: Bias and Variance; Cross Validation", url: "https://www.youtube.com/c/joshstarmer", note: "Two short videos that fix the vocabulary." },
    { title: "NPTEL — Introduction to Machine Learning (Ravindran): evaluation and model selection weeks (bias–variance, cross-validation, bootstrap)", url: "https://onlinecourses.nptel.ac.in/noc23_cs18/preview", note: "The decomposition derived properly." },
    { title: "Stanford CS229 — Lecture notes: bias/variance, regularisation and model selection (cross-validation)", url: "https://cs229.stanford.edu/", note: "Hold-out, k-fold, LOO with the trade-offs spelt out." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'bias-variance trade-off, cross-validation methods such as leave-one-out (LOO) and k-folds'." }
  ],

  flashcards: [
    { f: "Bias–variance decomposition (squared loss)", b: "E[(y − f̂)²] = Bias² + Variance + σ²" },
    { f: "Bias of a learner", b: "E[f̂(x)] − f(x): error of the average model" },
    { f: "Variance of a learner", b: "E[(f̂(x) − E[f̂(x)])²]: spread across training sets" },
    { f: "Irreducible error", b: "noise variance σ²; floor for every model" },
    { f: "Effect of increasing model complexity", b: "bias ↓, variance ↑; training error ↓; test error U-shaped" },
    { f: "Effect of more training data", b: "variance ↓; bias unchanged" },
    { f: "Signature of overfitting", b: "low training error, much higher validation/test error" },
    { f: "Signature of underfitting", b: "high training error ≈ high test error" },
    { f: "Learning curve: large train–validation gap", b: "high variance — more data or regularisation helps" },
    { f: "Learning curve: both errors plateau high", b: "high bias — need a richer model / better features" },
    { f: "Role of validation vs test set", b: "validation: choose hyper-parameters; test: one final unbiased estimate" },
    { f: "k-fold CV cost and training size", b: "k fits, each on (k − 1)n/k examples; each point validated once" },
    { f: "Tuning m hyper-parameter values with k-fold", b: "m × k fits (then refit on all data)" },
    { f: "LOO: bias and variance of the estimate", b: "nearly unbiased, high variance, n fits, deterministic" },
    { f: "Stratified k-fold", b: "each fold keeps the overall class proportions" },
    { f: "Data leakage in CV", b: "scaling / feature selection must be fitted inside each fold on training folds only" },
    { f: "Nested CV", b: "inner loop selects the model, outer loop estimates its error" },
    { f: "Bootstrap in-bag fraction / OOB", b: "≈ 63.2% distinct examples per sample; out-of-bag points give a free validation set" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s6t05-L1-1", level: 1, type: "mcq", marks: 1, q: "In the decomposition E[(y − f̂)²] = Bias² + Variance + σ², the term σ² is", options: ["the bias squared", "the irreducible noise, which no model can remove", "the model's variance", "the training error"], answer: 1,
      why: "Noise in y itself." },
    { id: "s6t05-L1-2", level: 1, type: "nat", marks: 1, q: "10-fold cross-validation on 500 examples trains ______ models (before any final refit).", answer: 10, tol: 0.001,
      why: "One model per fold." },
    { id: "s6t05-L1-3", level: 1, type: "mcq", marks: 1, q: "Leave-one-out cross-validation on n examples is k-fold CV with", options: ["k = 1", "k = 10", "k = n/2", "k = n"], answer: 3,
      why: "Each fold is a single example." },
    { id: "s6t05-L1-4", level: 1, type: "mcq", marks: 1, q: "A model has training error 1% and test error 25%. It is most likely", options: ["overfitting (high variance)", "well-calibrated", "limited by irreducible noise", "underfitting (high bias)"], answer: 0,
      why: "A large train–test gap is the overfitting signature." },
    { id: "s6t05-L1-5", level: 1, type: "nat", marks: 1, q: "In 5-fold CV on 300 examples, each model is trained on ______ examples.", answer: 240, tol: 0.001,
      why: "(k − 1)/k of the data: 4/5 × 300." },
    { id: "s6t05-L1-6", level: 1, type: "mcq", marks: 1, q: "The test set should be used", options: ["to fit the scaler", "to choose the number of trees", "once, for the final error estimate", "to choose the learning rate"], answer: 2,
      why: "Any choice made on it biases its estimate." },
    { id: "s6t05-L1-7", level: 1, type: "nat", marks: 1, q: "At a point, a learner's predictions average 7 across training sets while the true value is 10. The squared bias is ______.", answer: 9, tol: 0.001,
      why: "Bias = E[f̂] − f = 7 − 10 = −3; squared bias = 9." },

    // ---------- Level 2 (8) ----------
    { id: "s6t05-L2-1", level: 2, type: "nat", marks: 1, q: "True value 12, noise variance 2; a learner's predictions have mean 10 and variance 5 across training sets. The expected squared error is ______.", answer: 11, tol: 0.001,
      why: "Bias² 4 + variance 5 + noise 2." },
    { id: "s6t05-L2-2", level: 2, type: "mcq", marks: 1, q: "Increasing k in k-nearest neighbours generally", options: ["increases variance and decreases bias", "increases both", "decreases both", "decreases variance and increases bias"], answer: 3,
      why: "Averaging more neighbours smooths the prediction." },
    { id: "s6t05-L2-3", level: 2, type: "nat", marks: 1, q: "Tuning a hyper-parameter over 8 candidate values with 5-fold CV requires ______ model fits (excluding the final refit).", answer: 40, tol: 0.001,
      why: "Each candidate value is evaluated on every fold: 8 values × 5 folds = 40 fits." },
    { id: "s6t05-L2-4", level: 2, type: "mcq", marks: 1, q: "Which change reduces variance WITHOUT changing the model class?", options: ["adding more training data", "increasing polynomial degree", "using a smaller k in kNN", "removing regularisation"], answer: 0,
      why: "Variance shrinks with n; the other three add flexibility." },
    { id: "s6t05-L2-5", level: 2, type: "nat", marks: 1, q: "4-fold CV fold error rates are 0.12, 0.08, 0.16, 0.04 (equal fold sizes). The CV error estimate is ______.", answer: 0.1, tol: 0.001,
      why: "Average of the four." },
    { id: "s6t05-L2-6", level: 2, type: "mcq", marks: 1, q: "Stratified k-fold CV ensures that", options: ["the folds have different sizes", "folds are chosen in time order", "every fold has the same class proportions as the whole dataset", "each example appears in every fold"], answer: 2,
      why: "Important for imbalanced classes." },
    { id: "s6t05-L2-7", level: 2, type: "mcq", marks: 1, q: "A learning curve shows training and validation error both high and close together, flat as n grows. The remedy is", options: ["more data", "a more flexible model or better features", "stronger regularisation", "a larger test set"], answer: 1,
      why: "That pattern is high bias; data will not help." },
    { id: "s6t05-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements about LOO cross-validation are TRUE?", options: ["It requires n model fits", "Its error estimate has low variance", "It is deterministic (no random fold assignment)", "Each model is trained on n − 1 examples"], answer: [0, 2, 3],
      why: "LOO's estimate has high variance because the training sets nearly coincide." },

    // ---------- Level 3 (8) ----------
    { id: "s6t05-L3-1", level: 3, type: "nat", marks: 2, q: "Learner A: predictions mean 14, variance 3; learner B: mean 17, variance 10; true value 18, noise variance 4. The expected squared error of the BETTER learner is ______.", answer: 15, tol: 0.001,
      why: "A: 16 + 3 + 4 = 23; B: 1 + 10 + 4 = 15." },
    { id: "s6t05-L3-2", level: 3, type: "mcq", marks: 2, q: "Compared with 10-fold CV, the LOO estimate of generalisation error typically has", options: ["lower bias and lower variance", "identical bias and variance", "higher bias and lower variance", "lower bias and higher variance"], answer: 3,
      why: "Training sets of size n − 1 ⇒ almost no pessimistic bias; near-identical training sets ⇒ high variance." },
    { id: "s6t05-L3-3", level: 3, type: "nat", marks: 2, q: "1-NN with leave-one-out on the 1-D labelled points 1(A), 2(A), 3(A), 4(B), 5(B), 6(B): the LOO error rate is ______. (3 decimal places; a left-out point whose two equidistant neighbours disagree counts as half an error)", answer: 0.167, tol: 0.003,
      why: "1 → 2(A) ✓; 2 → 1/3 both A ✓; 3 → 2(A)/4(B) tie ½; 4 → 3(A)/5(B) tie ½; 5 → 4/6 both B ✓; 6 → 5(B) ✓. Errors 1 of 6 = 0.167." },
    { id: "s6t05-L3-4", level: 3, type: "mcq", marks: 2, q: "Feature scaling is fitted on the whole dataset before running 10-fold CV. The resulting CV error estimate is", options: ["unaffected because scaling is label-free", "optimistically biased (information leaked from validation folds)", "pessimistically biased", "unbiased"], answer: 1,
      why: "The validation folds influenced the preprocessing applied to training folds." },
    { id: "s6t05-L3-5", level: 3, type: "nat", marks: 2, q: "Leave-one-out CV is compared with 20-fold CV on 400 examples. The difference in the number of model fits (LOO minus 20-fold) is ______.", answer: 380, tol: 2,
      why: "LOO fits 400 models; 20-fold fits 20: 380 more fits for LOO." },
    { id: "s6t05-L3-6", level: 3, type: "mcq", marks: 1, q: "Bagging (averaging many bootstrap-trained deep trees) primarily reduces", options: ["variance", "training time", "irreducible error", "bias"], answer: 0,
      why: "Averaging independent-ish predictors shrinks their variance." },
    { id: "s6t05-L3-7", level: 3, type: "nat", marks: 2, q: "6-fold CV on 150 examples: fold sizes 25 each. The validation folds record 3, 5, 2, 4, 6, 4 errors. The CV error rate is ______. (3 decimal places)", answer: 0.16, tol: 0.002,
      why: "24 errors / 150." },
    { id: "s6t05-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Regularisation increases bias and decreases variance", "Training error is a reliable estimate of generalisation error for flexible models", "More training data reduces variance", "Boosting mainly reduces bias"], answer: [0, 2, 3],
      why: "Training error of a flexible model is optimistically biased, often near zero." },

    // ---------- Level 4 (8) ----------
    { id: "s6t05-L4-1", level: 4, type: "nat", marks: 2, q: "A learner is evaluated over many training sets at a point where f(x) = 5 and σ² = 1. Its predictions are 4, 6, 4, 6 (equally likely). The expected squared error (bias² + variance + σ²) is ______.", answer: 2, tol: 0.001,
      why: "Mean 5 ⇒ bias 0; variance 1; plus σ² 1 = 2." },
    { id: "s6t05-L4-2", level: 4, type: "mcq", marks: 2, q: "Nested cross-validation is needed when", options: ["the classes are balanced", "the model has no hyper-parameters", "hyper-parameters are selected by CV and an unbiased error estimate of the selected model is also required", "the dataset is very large"], answer: 2,
      why: "Reusing the selection CV score as the final estimate is optimistic." },
    { id: "s6t05-L4-3", level: 4, type: "nat", marks: 2, q: "Nested CV with a 5-fold outer loop and a 4-fold inner loop over 10 hyper-parameter values. The number of model fits in the inner loops (excluding outer refits) is ______.", answer: 200, tol: 0.001,
      why: "5 outer folds × (10 values × 4 inner folds) = 200." },
    { id: "s6t05-L4-4", level: 4, type: "mcq", marks: 2, q: "Validation error as a function of ridge λ is: λ = 0.01 → 0.30, λ = 0.1 → 0.22, λ = 1 → 0.18, λ = 10 → 0.25, λ = 100 → 0.40. The model at λ = 100 is", options: ["underfitting (high bias)", "overfitting", "optimal", "leaking data"], answer: 0,
      why: "Heavy shrinkage underfits; the U-shape bottoms out near λ = 1." },
    { id: "s6t05-L4-5", level: 4, type: "nat", marks: 2, q: "Learning curves at n = 1000: training error 0.02, validation error 0.20; at n = 4000: training 0.05, validation 0.12. The gap at n = 4000 is ______.", answer: 0.07, tol: 0.001,
      why: "0.12 − 0.05; the shrinking gap confirms variance was the problem and more data helped." },
    { id: "s6t05-L4-6", level: 4, type: "mcq", marks: 2, q: "For OLS regression, the LOO residual for observation i can be computed without refitting as eᵢ/(1 − hᵢᵢ), where hᵢᵢ is the leverage. A point with hᵢᵢ = 0.5 and residual 2 has LOO residual", options: ["2", "4", "2.5", "1"], answer: 1,
      why: "2/(1 − 0.5) = 4: high-leverage points are fitted too well in-sample." },
    { id: "s6t05-L4-7", level: 4, type: "nat", marks: 2, q: "A time-series dataset of 8 periods is evaluated by forward-chaining: train on periods 1..t, validate on t + 1, for t = 3, …, 7. The number of models fitted is ______.", answer: 5, tol: 0.001,
      why: "t = 3, 4, 5, 6, 7." },
    { id: "s6t05-L4-8", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Bias and variance are properties of the learning algorithm over random training sets, not of one fitted model", "A model can have both high bias and high variance", "Reducing bias always reduces test error", "Increasing tree depth lowers bias"], answer: [0, 1, 3],
      why: "Lower bias can be outweighed by higher variance." },

    // ---------- Level 5 boss (9) ----------
    { id: "s6t05-L5-1", level: 5, type: "nat", marks: 1, q: "LOO cross-validation on 350 examples trains ______ models.", answer: 350, tol: 0.001,
      why: "One per left-out example." },
    { id: "s6t05-L5-2", level: 5, type: "mcq", marks: 1, q: "Which pairing is correct?", options: ["Both — high bias", "Both — high variance", "Underfitting — high bias; overfitting — high variance", "Underfitting — high variance; overfitting — high bias"], answer: 2,
      why: "Standard vocabulary." },
    { id: "s6t05-L5-3", level: 5, type: "nat", marks: 2, q: "True value 50, noise variance 16. A learner's predictions have mean 56 and standard deviation 3. Its expected squared error is ______.", answer: 61, tol: 0.001,
      why: "Bias² = (56 − 50)² = 36; variance = 3² = 9; plus noise 16: total 61." },
    { id: "s6t05-L5-4", level: 5, type: "mcq", marks: 2, q: "Two models are compared by 10-fold CV: model P (CV error 0.21) and model Q (0.23). The analyst reports 0.21 as P's test error. This figure is", options: ["pessimistically biased", "exact", "an unbiased estimate, since CV never sees the test data", "optimistically biased, because P was selected as the better of two noisy estimates"], answer: 3,
      why: "Selection on the same estimate induces optimism; mild with two models, severe with many." },
    { id: "s6t05-L5-5", level: 5, type: "nat", marks: 2, q: "3-fold CV on 90 examples. The fold validation accuracies are 0.80, 0.90, 0.70. The number of validation examples misclassified in total is ______.", answer: 18, tol: 0.001,
      why: "Each fold has 30 examples: 6 + 3 + 9 = 18 (CV accuracy 0.80)." },
    { id: "s6t05-L5-6", level: 5, type: "mcq", marks: 2, q: "A decision tree is pruned more aggressively. Which pair describes the expected effect?", options: ["bias ↑, variance ↓", "bias ↓, variance ↓", "bias ↓, variance ↑", "bias ↑, variance ↑"], answer: 0,
      why: "Pruning is regularisation." },
    { id: "s6t05-L5-7", level: 5, type: "nat", marks: 2, q: "Training error 0.01, validation error 0.30, irreducible error believed ≈ 0.05. The validation error is dominated by ______ (enter 1 for bias, 2 for variance).", answer: 2, tol: 0.001,
      why: "The 0.29 gap between train and validation is variance; bias would show as high training error." },
    { id: "s6t05-L5-8", level: 5, type: "mcq", marks: 2, q: "Which cross-validation design is appropriate for a dataset where each patient contributes several rows?", options: ["Plain shuffled k-fold", "Group k-fold: all rows of a patient stay in the same fold", "Hold-out on rows", "LOO on rows"], answer: 1,
      why: "Rows of the same patient are correlated; splitting them across folds leaks information." },
    { id: "s6t05-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["In k-fold CV every example is in the validation fold exactly once", "The bootstrap leaves out about 36.8% of distinct examples per sample", "Hold-out validation gives a lower-variance estimate than 10-fold CV", "Random forests need a separate cross-validation to estimate test error"], answer: [0, 1],
      why: "A single split is the highest-variance estimate; random forests use out-of-bag examples instead of a separate CV." }
  ]
};

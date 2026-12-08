// Topic pack: s6t03 Linear discriminant analysis and support vector machines  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s6t03"] = {
  id: "s6t03",
  title: "Linear discriminant analysis and support vector machines",
  whyItMatters: "Two linear classifiers with very different logic: LDA is generative (Gaussian classes, shared covariance, Bayes-optimal boundary), the SVM is geometric (maximise the margin, only support vectors matter). GATE DA asks: compute the margin from w, find the support vectors of a tiny dataset, apply a kernel, state what C does, or locate the LDA threshold between two Gaussians.",

  surveyQuestions: [
    "What assumptions does LDA make, and why do they produce a linear boundary (QDA: quadratic)?",
    "How does Fisher's criterion choose the projection direction w ∝ S_w⁻¹(μ₁ − μ₂)?",
    "What is the margin of a hyperplane wᵀx + b = 0, and why is maximising it equivalent to minimising ‖w‖²?",
    "What are support vectors, and what happens to the SVM if a non-support point is removed?",
    "What do the slack variables and C do in the soft-margin SVM, and what is the hinge loss?",
    "What is the kernel trick, and what do the polynomial and RBF kernels compute?"
  ],

  mindmap: {
    label: "LDA & SVM",
    children: [
      { label: "LDA (generative)", children: [
        { label: "x | C ~ N(μ_C, Σ), shared Σ ⇒ linear boundary" },
        { label: "QDA: class-specific Σ ⇒ quadratic boundary" },
        { label: "discriminant δ_C(x) = xᵀΣ⁻¹μ_C − ½μ_CᵀΣ⁻¹μ_C + log π_C" },
        { label: "1-D equal priors: threshold at midpoint of means" },
        { label: "priors shift the threshold towards the rarer class" },
        { label: "Fisher: maximise (wᵀ(μ₁−μ₂))² / wᵀS_w w ⇒ w ∝ S_w⁻¹(μ₁−μ₂)" },
        { label: "dimensionality reduction to ≤ K − 1 dims" }
      ]},
      { label: "Hard-margin SVM", children: [
        { label: "wᵀx + b = 0; constraints yᵢ(wᵀxᵢ + b) ≥ 1" },
        { label: "margin width 2/‖w‖; minimise ½‖w‖²" },
        { label: "support vectors: yᵢ(wᵀxᵢ + b) = 1" },
        { label: "w = Σ αᵢyᵢxᵢ; αᵢ > 0 only for SVs; Σαᵢyᵢ = 0" },
        { label: "removing a non-SV point leaves the solution unchanged" },
        { label: "distance of x to hyperplane |wᵀx + b|/‖w‖" }
      ]},
      { label: "Soft-margin SVM", children: [
        { label: "min ½‖w‖² + CΣξᵢ, yᵢ(wᵀxᵢ+b) ≥ 1 − ξᵢ" },
        { label: "ξ = 0 correct & outside margin; 0<ξ<1 inside margin; ξ>1 misclassified" },
        { label: "hinge loss max(0, 1 − y f(x))" },
        { label: "large C: narrow margin, fewer errors, overfit; small C: wide margin" },
        { label: "0 ≤ αᵢ ≤ C in the dual" }
      ]},
      { label: "Kernels", children: [
        { label: "K(x, z) = φ(x)ᵀφ(z); only dot products needed" },
        { label: "linear, polynomial (xᵀz + c)^d, RBF exp(−γ‖x−z‖²)" },
        { label: "Mercer: K positive semi-definite" },
        { label: "RBF: infinite-dimensional; γ large ⇒ overfit" },
        { label: "f(x) = Σ αᵢyᵢK(xᵢ, x) + b" }
      ]},
      { label: "Comparison", children: [
        { label: "LDA uses all points; SVM only SVs" },
        { label: "LDA gives probabilities; SVM a score" },
        { label: "multiclass SVM: one-vs-one / one-vs-rest" }
      ]}
    ]
  },

  notes: [
    { cue: "Linear discriminant analysis", items: [
      { t: "def", x: "LDA models each class as a Gaussian with its own mean μ_C and a SHARED covariance Σ, with prior π_C. Bayes' rule then gives the linear discriminant δ_C(x) = xᵀΣ⁻¹μ_C − ½μ_CᵀΣ⁻¹μ_C + log π_C; predict the class with the largest δ. Because the quadratic term xᵀΣ⁻¹x is the same for all classes it cancels, so the boundary between any two classes is a hyperplane. QDA allows class-specific Σ_C, keeps the quadratic terms and gives a quadratic boundary (more parameters, more variance)." },
      { t: "example", x: "One feature, two classes: μ₁ = 2, μ₂ = 6, shared σ² = 4. Equal priors: the boundary is the midpoint x = 4. With π₁ = 0.75, π₂ = 0.25: set δ₁ = δ₂: (μ₂ − μ₁)x/σ² − (μ₂² − μ₁²)/(2σ²) + log(π₂/π₁) = 0 ⇒ x − 4 = −log(1/3) ⇒ x = 4 + 1.0986 = 5.10. The threshold moves towards the rarer class (class 2 needs stronger evidence)." },
      { t: "formula", x: "Fisher's linear discriminant picks the projection direction w maximising the ratio of between-class to within-class scatter J(w) = (wᵀ(μ₁ − μ₂))² / (wᵀS_w w), with S_w = Σ₁ + Σ₂ (pooled within-class scatter). Solution: w ∝ S_w⁻¹(μ₁ − μ₂). With isotropic S_w = σ²I the direction is simply μ₁ − μ₂; anisotropic scatter tilts it. For K classes LDA projects to at most K − 1 dimensions." },
      { t: "example", x: "Means μ₁ = (1, 1), μ₂ = (3, 2), within-class scatter S_w = diag(2, 1). μ₂ − μ₁ = (2, 1); S_w⁻¹(2, 1) = (1, 1), so the Fisher direction is (1, 1)/√2 — not (2, 1), because the first feature is noisier and gets down-weighted." },
      { t: "trap", x: "LDA assumes equal covariances; if they differ markedly, QDA or logistic regression fits better. LDA uses every training point (means and covariance), so outliers move the boundary; the SVM boundary depends only on support vectors. LDA outputs posterior probabilities; logistic regression estimates the same linear boundary without the Gaussian assumption and is more robust, but LDA is more efficient when the assumption holds." }
    ]},
    { cue: "Hard-margin SVM", items: [
      { t: "formula", x: "For linearly separable data with labels yᵢ ∈ {−1, +1}, the SVM finds the hyperplane wᵀx + b = 0 that maximises the margin: minimise ½‖w‖² subject to yᵢ(wᵀxᵢ + b) ≥ 1 for all i. The margin (distance between the two supporting hyperplanes wᵀx + b = ±1) is 2/‖w‖; the distance of any point to the boundary is |wᵀx + b|/‖w‖. Support vectors are the points with yᵢ(wᵀxᵢ + b) = 1 — they lie on the margin and are the only points that determine w and b." },
      { t: "formula", x: "Dual: maximise Σαᵢ − ½ΣΣ αᵢαⱼyᵢyⱼxᵢᵀxⱼ subject to αᵢ ≥ 0, Σαᵢyᵢ = 0. Then w = Σαᵢyᵢxᵢ (only support vectors have αᵢ > 0), b from any support vector via yₛ(wᵀxₛ + b) = 1, and the decision function f(x) = Σαᵢyᵢxᵢᵀx + b — data enter only through dot products, which is what makes kernels possible. Removing a non-support point does not change the solution; removing a support vector generally does." },
      { t: "example", x: "w = (2, −1), b = −3. Margin = 2/√5 = 0.894. Point (4, 1): wᵀx + b = 8 − 1 − 3 = 4 > 1, on the positive side at distance 4/√5 = 1.79, not a support vector. Point (1, 1): 2 − 1 − 3 = −2 → negative side. Supporting hyperplanes: 2x₁ − x₂ − 3 = ±1." },
      { t: "example", x: "1-D data: negatives at 0 and 1, positives at 4 and 6. The closest pair is 1 and 4, so the max-margin boundary is their midpoint 2.5 with margin 3 (half-width 1.5); w·4 + b = 1 and w·1 + b = −1 give w = 2/3, b = −5/3. Support vectors: 1 and 4; the points 0 and 6 are irrelevant." }
    ]},
    { cue: "Soft-margin SVM", items: [
      { t: "formula", x: "Soft margin: minimise ½‖w‖² + CΣξᵢ subject to yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ, ξᵢ ≥ 0. Slack ξᵢ = max(0, 1 − yᵢ(wᵀxᵢ + b)): ξᵢ = 0 for points correctly classified outside the margin, 0 < ξᵢ < 1 for points inside the margin but on the correct side, ξᵢ > 1 for misclassified points (ξᵢ = 1 exactly on the boundary). The sum Σξᵢ bounds the number of training errors. Equivalent unconstrained form: hinge loss Σ max(0, 1 − yᵢf(xᵢ)) + ‖w‖²/(2C)." },
      { t: "trap", x: "Large C punishes slack heavily: narrow margin, fewer training errors, higher variance (overfitting); C → ∞ recovers the hard margin. Small C: wide margin, more violations tolerated, higher bias. In the dual the box constraint becomes 0 ≤ αᵢ ≤ C; points with αᵢ = C are margin violators, 0 < αᵢ < C sit exactly on the margin. C is chosen by cross-validation, as is the kernel parameter γ." },
      { t: "example", x: "f(x) = wᵀx + b. Points with (y, f): (+1, 2.5) → ξ = 0; (+1, 0.4) → ξ = 0.6 (inside margin, correct); (−1, 0.3) → ξ = 1.3 (misclassified); (−1, −1) → ξ = 0 (on the margin). Hinge losses: 0, 0.6, 1.3, 0; total 1.9." }
    ]},
    { cue: "Kernels", items: [
      { t: "def", x: "A kernel K(x, z) = φ(x)ᵀφ(z) computes the dot product in a feature space without forming φ explicitly; replacing xᵢᵀxⱼ by K(xᵢ, xⱼ) in the dual gives a non-linear classifier in input space that is linear in feature space (the kernel trick). Mercer's condition: K must be symmetric positive semi-definite. Common kernels: linear xᵀz; polynomial (xᵀz + c)^d; RBF/Gaussian exp(−γ‖x − z‖²) = exp(−‖x − z‖²/(2σ²)); sigmoid tanh(κxᵀz + c) (not always PSD)." },
      { t: "example", x: "Polynomial kernel (1 + xᵀz)² in 1-D: for x = 2, z = 3 it is 49; it corresponds to φ(x) = (1, √2x, x²). RBF with γ = 0.5 at x = 1, z = 3: exp(−0.5·4) = e⁻² = 0.135; at x = z it is always 1. The 2-D polynomial kernel (xᵀz)² equals φ(x)ᵀφ(z) for φ(x) = (x₁², √2x₁x₂, x₂²)." },
      { t: "trap", x: "RBF γ large (σ small): each support vector influences only its neighbourhood — wiggly boundary, overfitting, training error → 0; γ small: nearly linear. The RBF feature space is infinite-dimensional, yet the model is stored as the support vectors and their αᵢ. An XOR pattern is not linearly separable but is separable with a polynomial (degree 2) or RBF kernel. Sums and products of kernels are kernels; K(x, z) = −xᵀz is not." }
    ]}
  ],

  summary: "LDA: Gaussian classes, shared Σ ⇒ linear boundary (QDA: own Σ ⇒ quadratic); δ_C(x) = xᵀΣ⁻¹μ_C − ½μ_CᵀΣ⁻¹μ_C + log π_C; 1-D equal priors ⇒ midpoint threshold, priors shift it towards the rarer class; Fisher w ∝ S_w⁻¹(μ₁ − μ₂); ≤ K − 1 dims. Hard SVM: min ½‖w‖² s.t. yᵢ(wᵀxᵢ + b) ≥ 1; margin 2/‖w‖; distance |wᵀx + b|/‖w‖; support vectors satisfy equality and alone determine the solution; w = Σαᵢyᵢxᵢ, Σαᵢyᵢ = 0. Soft: + CΣξᵢ, ξ = max(0, 1 − y f(x)) (hinge), ξ > 1 ⇒ misclassified; large C ⇒ narrow margin/overfit; 0 ≤ αᵢ ≤ C. Kernels: K = φᵀφ, PSD; polynomial (xᵀz + c)^d, RBF exp(−γ‖x − z‖²); large γ ⇒ overfit; f(x) = Σαᵢyᵢ K(xᵢ, x) + b.",

  examples: [
    { q: "Negative points (0, 0), (1, 0), (0, 1); positive points (3, 3), (4, 3), (3, 4). Find the max-margin hyperplane, its margin and the support vectors.",
      a: "By symmetry the boundary is x₁ + x₂ = c. Closest negatives (1, 0), (0, 1) have x₁ + x₂ = 1; closest positive (3, 3) has 6. Midpoint: x₁ + x₂ = 3.5. Scaling so the supporting planes are ±1: w = (0.4, 0.4), b = −1.4 (check: (3,3) → 2.4 − 1.4 = 1; (1,0) → 0.4 − 1.4 = −1). Margin 2/‖w‖ = 2/0.5657 = 3.54. Support vectors: (1, 0), (0, 1), (3, 3)." },
    { q: "A soft-margin SVM gives f(x) = wᵀx + b. For five training points, y·f(x) = 1.8, 1.0, 0.3, −0.5, 2.2. Compute each slack, the total hinge loss, and how many points are misclassified.",
      a: "ξ = max(0, 1 − y f): 0, 0, 0.7, 1.5, 0. Total hinge loss 2.2. Misclassified: only the point with y·f = −0.5 (ξ > 1) — one point." },
    { q: "Two classes in 1-D with means 10 and 16 and shared variance 9, priors 0.5 each. Where is the LDA threshold? Where does it move if π₁ = 0.9?",
      a: "Equal priors: midpoint 13. General: x = (μ₁ + μ₂)/2 − σ² log(π₂/π₁)/(μ₂ − μ₁) = 13 − 9·log(1/9)/6 = 13 + 9·2.197/6 = 13 + 3.30 = 16.30. The rarer class 2 is predicted only for x > 16.3." }
  ],

  videos: [
    { title: "StatQuest — Support Vector Machines (parts 1–3: main ideas, polynomial kernel, RBF kernel) and Linear Discriminant Analysis", url: "https://www.youtube.com/c/joshstarmer", note: "Visual margin and kernel intuition." },
    { title: "MIT OCW 6.034 Artificial Intelligence — Lecture 16: Learning: Support Vector Machines (Patrick Winston)", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/", note: "The cleanest derivation of the margin 2/‖w‖ and the dual." },
    { title: "NPTEL — Introduction to Machine Learning (Ravindran): LDA, SVM and kernel weeks", url: "https://onlinecourses.nptel.ac.in/noc23_cs18/preview", note: "Fisher's criterion and the soft margin as GATE frames them." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'linear discriminant analysis, support vector machine'." }
  ],

  flashcards: [
    { f: "LDA assumptions", b: "Gaussian classes with a SHARED covariance; priors π_C" },
    { f: "Why is the LDA boundary linear?", b: "the quadratic term xᵀΣ⁻¹x is common to all classes and cancels" },
    { f: "QDA vs LDA", b: "class-specific covariances ⇒ quadratic boundary, more parameters" },
    { f: "LDA 1-D threshold with equal priors", b: "midpoint of the two class means" },
    { f: "Effect of unequal priors on the LDA threshold", b: "shifts towards the rarer class (it needs stronger evidence)" },
    { f: "Fisher's discriminant direction", b: "w ∝ S_w⁻¹(μ₁ − μ₂)" },
    { f: "Max LDA projection dimensions for K classes", b: "K − 1" },
    { f: "SVM margin width", b: "2/‖w‖ (supporting hyperplanes wᵀx + b = ±1)" },
    { f: "Distance of a point to the SVM hyperplane", b: "|wᵀx + b|/‖w‖" },
    { f: "Hard-margin primal", b: "min ½‖w‖² s.t. yᵢ(wᵀxᵢ + b) ≥ 1" },
    { f: "Support vectors", b: "points with yᵢ(wᵀxᵢ + b) = 1 (αᵢ > 0); the only points that determine the hyperplane" },
    { f: "Dual weight vector", b: "w = Σαᵢyᵢxᵢ with Σαᵢyᵢ = 0" },
    { f: "Slack variable meaning", b: "ξ = 0 outside margin; 0 < ξ < 1 inside, correct; ξ > 1 misclassified" },
    { f: "Hinge loss", b: "max(0, 1 − y·f(x))" },
    { f: "Effect of C", b: "large C: narrow margin, fewer errors, overfit; small C: wide margin, more bias" },
    { f: "Kernel trick", b: "replace xᵢᵀxⱼ by K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ); never compute φ" },
    { f: "RBF kernel and γ", b: "exp(−γ‖x − z‖²); large γ ⇒ local, wiggly, overfit" },
    { f: "Polynomial kernel", b: "(xᵀz + c)^d; degree 2 separates XOR" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s6t03-L1-1", level: 1, type: "nat", marks: 1, q: "An SVM hyperplane has w = (3, 4). Its margin 2/‖w‖ is ______.", answer: 0.4, tol: 0.001,
      why: "‖w‖ = 5; 2/5 = 0.4." },
    { id: "s6t03-L1-2", level: 1, type: "mcq", marks: 1, q: "Support vectors are the training points that", options: ["have the largest norm", "are misclassified", "are farthest from the hyperplane", "lie on the margin boundaries (y(wᵀx + b) = 1)"], answer: 3,
      why: "They touch the supporting hyperplanes and alone determine the solution." },
    { id: "s6t03-L1-3", level: 1, type: "mcq", marks: 1, q: "LDA assumes that the classes share", options: ["the same number of samples", "the same prior", "the same covariance matrix", "the same mean"], answer: 2,
      why: "Shared Σ is what makes the discriminant linear." },
    { id: "s6t03-L1-4", level: 1, type: "nat", marks: 1, q: "Two classes in one dimension have means 4 and 10, shared variance, equal priors. The LDA decision threshold is at x = ______.", answer: 7, tol: 0.001,
      why: "Midpoint of the means." },
    { id: "s6t03-L1-5", level: 1, type: "mcq", marks: 1, q: "The hinge loss for a point with label y and score f(x) is", options: ["max(0, 1 − y·f(x))", "(y − f(x))²", "−log σ(y·f(x))", "|y − f(x)|"], answer: 0,
      why: "Zero once the point is beyond the margin on the correct side." },
    { id: "s6t03-L1-6", level: 1, type: "mcq", marks: 1, q: "The RBF kernel K(x, z) = exp(−γ‖x − z‖²) evaluated at x = z equals", options: ["e", "1", "0", "γ"], answer: 1,
      why: "The squared distance is zero, so exp(0) = 1 — a point is maximally similar to itself." },
    { id: "s6t03-L1-7", level: 1, type: "nat", marks: 1, q: "A point has y = +1 and f(x) = wᵀx + b = 0.3. Its slack variable ξ = max(0, 1 − y f(x)) is ______.", answer: 0.7, tol: 0.001,
      why: "1 − 0.3 = 0.7: inside the margin but correctly classified." },

    // ---------- Level 2 (8) ----------
    { id: "s6t03-L2-1", level: 2, type: "nat", marks: 1, q: "An SVM has w = (1, 2), b = −4. The distance of the point (3, 3) from the hyperplane is ______. (3 decimal places)", answer: 2.236, tol: 0.003,
      why: "|3 + 6 − 4|/√5 = 5/2.236 = 2.236." },
    { id: "s6t03-L2-2", level: 2, type: "mcq", marks: 1, q: "A non-support-vector training point is removed and the hard-margin SVM is retrained. The hyperplane", options: ["moves away from the removed point", "is unchanged", "becomes undefined", "moves towards the removed point"], answer: 1,
      why: "Only support vectors have non-zero αᵢ." },
    { id: "s6t03-L2-3", level: 2, type: "nat", marks: 1, q: "Polynomial kernel K(x, z) = (1 + xᵀz)² for 1-D inputs x = 3, z = 1 equals ______.", answer: 16, tol: 0.001,
      why: "xᵀz = 3, so (1 + 3)² = 16." },
    { id: "s6t03-L2-4", level: 2, type: "mcq", marks: 1, q: "Increasing C in a soft-margin SVM", options: ["has no effect on the margin", "turns the SVM into LDA", "widens the margin and tolerates more violations", "narrows the margin and penalises violations more"], answer: 3,
      why: "C is the price of slack." },
    { id: "s6t03-L2-5", level: 2, type: "mcq", marks: 1, q: "The quadratic term in the Gaussian log-density cancels between classes in LDA because", options: ["the covariance matrix is shared", "the means are equal", "the features are standardised", "the priors are equal"], answer: 0,
      why: "xᵀΣ⁻¹x does not depend on the class when Σ is common." },
    { id: "s6t03-L2-6", level: 2, type: "nat", marks: 1, q: "1-D data: negatives at −2 and 0, positives at 5 and 8. The hard-margin SVM boundary is at x = ______.", answer: 2.5, tol: 0.001,
      why: "Midpoint of the closest pair 0 and 5." },
    { id: "s6t03-L2-7", level: 2, type: "mcq", marks: 1, q: "In the SVM dual, w = Σαᵢyᵢxᵢ. The constraint Σαᵢyᵢ = 0 comes from", options: ["maximising the margin", "Mercer's condition", "the derivative with respect to b", "the kernel trick"], answer: 2,
      why: "∂L/∂b = −Σαᵢyᵢ = 0." },
    { id: "s6t03-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements about slack variables are TRUE?", options: ["ξᵢ = 0 for a point correctly classified outside the margin", "0 < ξᵢ < 1 means the point is inside the margin but correctly classified", "ξᵢ > 1 means the point is misclassified", "ξᵢ can be negative for very well-classified points"], answer: [0, 1, 2],
      why: "Slack is max(0, ·), never negative." },

    // ---------- Level 3 (8) ----------
    { id: "s6t03-L3-1", level: 3, type: "nat", marks: 2, q: "1-D data: negatives at −2 and 0, positives at 5 and 8. The hard-margin SVM weight w (with w·x + b = +1 at the positive support vector and −1 at the negative one) is ______. (1 decimal place)", answer: 0.4, tol: 0.01,
      why: "5w + b = 1 and 0·w + b = −1 ⇒ b = −1, w = 0.4 (margin 2/0.4 = 5 = distance between 0 and 5)." },
    { id: "s6t03-L3-2", level: 3, type: "mcq", marks: 2, q: "Negative points (0, 0), (2, 0), (0, 2); positive points (5, 5), (6, 5), (5, 6). The support vectors of the max-margin classifier are", options: ["(2, 0), (0, 2), (5, 5)", "(0, 0), (5, 5)", "(0, 0), (6, 5), (5, 6)", "all six points"], answer: 0,
      why: "By symmetry the boundary is x₁ + x₂ = const; the negatives closest to it are (2, 0) and (0, 2) and the closest positive is (5, 5). The other points lie strictly farther away." },
    { id: "s6t03-L3-3", level: 3, type: "nat", marks: 2, q: "Same data (negatives (0, 0), (2, 0), (0, 2); positives (5, 5), (6, 5), (5, 6)). The margin of the max-margin classifier is ______. (2 decimal places)", answer: 5.66, tol: 0.03,
      why: "The supporting lines are x₁ + x₂ = 2 and x₁ + x₂ = 10; their distance is 8/√2 = 5.66." },
    { id: "s6t03-L3-4", level: 3, type: "nat", marks: 2, q: "Five training points have y·f(x) = 1.4, 0.8, −0.2, 1.0, 2.0. The total hinge loss Σ max(0, 1 − y f(x)) is ______. (1 decimal place)", answer: 1.4, tol: 0.01,
      why: "0 + 0.2 + 1.2 + 0 + 0 = 1.4." },
    { id: "s6t03-L3-5", level: 3, type: "mcq", marks: 1, q: "Which kernel can separate the XOR pattern {(0,0): −, (1,1): −, (0,1): +, (1,0): +}?", options: ["linear", "neither", "polynomial of degree 2", "only a degree ≥ 3 polynomial"], answer: 2,
      why: "The feature x₁x₂ (available in degree 2) separates XOR." },
    { id: "s6t03-L3-6", level: 3, type: "nat", marks: 2, q: "RBF kernel with γ = 0.25 between x = (0, 0) and z = (2, 2): K = exp(−γ‖x − z‖²) = ______. (3 decimal places)", answer: 0.135, tol: 0.002,
      why: "‖x − z‖² = 8; exp(−2) = 0.135." },
    { id: "s6t03-L3-7", level: 3, type: "mcq", marks: 2, q: "Fisher's discriminant direction for means μ₁ = (0, 0), μ₂ = (4, 2) with within-class scatter S_w = diag(4, 1) is proportional to", options: ["(1, 1)", "(1, 2)", "(4, 2)", "(2, 1)"], answer: 1,
      why: "S_w⁻¹(μ₂ − μ₁) = (4/4, 2/1) = (1, 2): the noisier first feature is down-weighted." },
    { id: "s6t03-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["LDA can be used to reduce K-class data to K − 1 dimensions", "The SVM solution depends on every training point", "QDA has more parameters than LDA", "LDA outputs class posterior probabilities"], answer: [0, 2, 3],
      why: "Only support vectors affect the SVM hyperplane." },

    // ---------- Level 4 (8) ----------
    { id: "s6t03-L4-1", level: 4, type: "nat", marks: 2, q: "1-D LDA: μ₁ = 3, μ₂ = 9, shared σ² = 6, priors π₁ = 0.8, π₂ = 0.2. The decision threshold is at x = ______. (2 decimal places)", answer: 7.39, tol: 0.03,
      why: "x = (μ₁ + μ₂)/2 − σ² log(π₂/π₁)/(μ₂ − μ₁) = 6 − 6·log(0.25)/6 = 6 + 1.386 = 7.39 (equal priors would give 6)." },
    { id: "s6t03-L4-2", level: 4, type: "mcq", marks: 2, q: "A hard-margin SVM is trained on separable data; a new training point is added that lies well inside the positive region, far from the boundary. The retrained hyperplane", options: ["shifts away from the new point", "becomes non-linear", "shifts towards the new point", "is unchanged"], answer: 3,
      why: "The point satisfies the constraint with slack to spare and gets α = 0." },
    { id: "s6t03-L4-3", level: 4, type: "nat", marks: 2, q: "Dual solution: support vectors x₁ = (1, 1) with y = +1, α = 1 and x₂ = (0, 0) with y = −1, α = 1. The weight vector w = Σαᵢyᵢxᵢ has first component ______.", answer: 1, tol: 0.001,
      why: "1·(1, 1) − 1·(0, 0) = (1, 1)." },
    { id: "s6t03-L4-4", level: 4, type: "mcq", marks: 2, q: "For the dual solution above (w = (1, 1), support vectors (1, 1) with y = +1 and (0, 0) with y = −1), the bias b is", options: ["1", "−0.5", "−1", "0"], answer: 2,
      why: "Each support vector satisfies y(wᵀx + b) = 1: from (1, 1): 2 + b = 1 ⇒ b = −1; from (0, 0): −(0 + b) = 1 ⇒ b = −1. Consistent." },
    { id: "s6t03-L4-5", level: 4, type: "mcq", marks: 2, q: "An RBF-kernel SVM has training error 0 and poor test error. The most likely remedy among the following is", options: ["increase C", "increase γ", "use a higher-degree polynomial kernel", "decrease γ or decrease C"], answer: 3,
      why: "Both changes smooth the boundary and reduce variance." },
    { id: "s6t03-L4-6", level: 4, type: "nat", marks: 2, q: "A soft-margin SVM with C = 2 has slacks ξ = 0, 0.5, 1.5, 0, 0.2 and ‖w‖² = 1.6. The primal objective ½‖w‖² + CΣξᵢ equals ______. (1 decimal place)", answer: 5.2, tol: 0.02,
      why: "0.8 + 2 × 2.2 = 5.2." },
    { id: "s6t03-L4-7", level: 4, type: "mcq", marks: 2, q: "Which of the following is NOT a valid (Mercer) kernel?", options: ["K(x, z) = xᵀz + exp(−‖x − z‖²)", "K(x, z) = −xᵀz", "K(x, z) = (xᵀz + 1)³", "K(x, z) = exp(−‖x − z‖²)"], answer: 1,
      why: "−xᵀz is not positive semi-definite (K(x, x) < 0); sums and powers of kernels are kernels." },
    { id: "s6t03-L4-8", level: 4, type: "msq", marks: 2, q: "In the soft-margin dual, 0 ≤ αᵢ ≤ C. Which statements are TRUE?", options: ["αᵢ = 0 for points outside the margin on the correct side", "0 < αᵢ < C for points exactly on the margin", "αᵢ = C for points that violate the margin", "αᵢ = C for every support vector"], answer: [0, 1, 2],
      why: "Margin support vectors have α strictly between 0 and C." },

    // ---------- Level 5 boss (9) ----------
    { id: "s6t03-L5-1", level: 5, type: "nat", marks: 1, q: "w = (6, 8), b = 2. The margin of the SVM is ______.", answer: 0.2, tol: 0.001,
      why: "‖w‖ = √(36 + 64) = 10, so the margin 2/‖w‖ = 0.2." },
    { id: "s6t03-L5-2", level: 5, type: "mcq", marks: 1, q: "The decision boundary produced by QDA is", options: ["quadratic (a conic section)", "always linear", "piecewise linear", "a sigmoid"], answer: 0,
      why: "Class-specific covariances leave the quadratic terms in the discriminant." },
    { id: "s6t03-L5-3", level: 5, type: "nat", marks: 2, q: "An SVM with w = (2, −2), b = 1 classifies the point (0.5, 2). The value y·f(x) for its true label y = −1 is ______.", answer: 2, tol: 0.001,
      why: "f = 1 − 4 + 1 = −2; y·f = 2 > 1, so the point is correctly classified outside the margin." },
    { id: "s6t03-L5-4", level: 5, type: "mcq", marks: 2, q: "Two classes in 1-D with means 10 and 16, shared variance 9, equal priors: LDA threshold 13. If instead the variances are different (class 1: 9, class 2: 1), the QDA boundary", options: ["is at 16", "does not exist", "consists of two points (a quadratic has two roots)", "is still exactly 13"], answer: 2,
      why: "With unequal variances the discriminant difference is quadratic in x, giving two crossing points." },
    { id: "s6t03-L5-5", level: 5, type: "nat", marks: 2, q: "RBF kernel K(x, z) = exp(−‖x − z‖²/(2σ²)) with σ = 1. For x = (1, 0) and z = (0, 1), K = ______. (3 decimal places)", answer: 0.368, tol: 0.002,
      why: "‖x − z‖² = 2; exp(−1) = 0.368." },
    { id: "s6t03-L5-6", level: 5, type: "mcq", marks: 2, q: "The 2-D polynomial kernel K(x, z) = (xᵀz)² equals φ(x)ᵀφ(z) for the feature map", options: ["φ(x) = (x₁, x₂, x₁x₂)", "φ(x) = (x₁², x₂²)", "φ(x) = (1, x₁, x₂)", "φ(x) = (x₁², √2·x₁x₂, x₂²)"], answer: 3,
      why: "(x₁z₁ + x₂z₂)² = x₁²z₁² + 2x₁x₂z₁z₂ + x₂²z₂²." },
    { id: "s6t03-L5-7", level: 5, type: "nat", marks: 2, q: "Fisher's criterion: means μ₁ = (2, 0), μ₂ = (6, 2), S_w = diag(2, 2). The Fisher direction, scaled to have first component 1, has second component ______.", answer: 0.5, tol: 0.001,
      why: "S_w⁻¹(4, 2) = (2, 1) ∝ (1, 0.5)." },
    { id: "s6t03-L5-8", level: 5, type: "mcq", marks: 2, q: "A linear SVM and LDA are trained on the same separable data containing one extreme outlier far from the boundary on the correct side. Which statement is TRUE?", options: ["Both ignore the outlier", "The SVM hyperplane ignores the outlier; LDA's boundary moves because the outlier shifts a class mean and covariance", "Both are equally affected", "The SVM is affected but LDA is not"], answer: 1,
      why: "LDA uses all points; a correctly-placed far point is not a support vector." },
    { id: "s6t03-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Maximising the margin 2/‖w‖ is equivalent to minimising ½‖w‖²", "The kernel trick requires computing φ(x) explicitly", "Hard-margin SVM always has a solution, even for non-separable data", "The RBF kernel's feature space is finite-dimensional"], answer: [0],
      why: "The kernel trick avoids φ; hard margin needs separable data; the RBF feature space is infinite-dimensional." }
  ]
};

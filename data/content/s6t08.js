// Topic pack: s6t08 Dimensionality reduction and PCA  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s6t08"] = {
  id: "s6t08",
  title: "Dimensionality reduction and PCA",
  whyItMatters: "PCA ties the linear-algebra section to ML: eigenvectors of the covariance matrix are the principal components, eigenvalues are the variances along them, and 'variance explained' is a ratio of eigenvalues. GATE DA asks for the first component of a 2 × 2 covariance, the fraction of variance kept by k components, a projection, or a conceptual contrast with LDA and feature selection.",

  surveyQuestions: [
    "What does PCA optimise (maximum variance / minimum reconstruction error), and why do both give the covariance eigenvectors?",
    "What are the exact steps: centre, covariance, eigendecompose, sort, project?",
    "How is the proportion of variance explained computed, and how is k chosen (scree, 90–95% rule)?",
    "Why standardise before PCA, and what changes if the covariance is replaced by the correlation matrix?",
    "How does PCA relate to the SVD of the centred data matrix?",
    "How does PCA differ from LDA, feature selection and non-linear methods (kernel PCA, t-SNE)?"
  ],

  mindmap: {
    label: "PCA",
    children: [
      { label: "Goal", children: [
        { label: "find orthogonal directions of maximum variance" },
        { label: "= minimum squared reconstruction error" },
        { label: "unsupervised; linear" },
        { label: "decorrelates features" }
      ]},
      { label: "Algorithm", children: [
        { label: "centre data (subtract mean); standardise if scales differ" },
        { label: "covariance S = XᵀX/(n−1)" },
        { label: "eigen-decompose S = VΛVᵀ" },
        { label: "sort eigenvalues λ₁ ≥ λ₂ ≥ …" },
        { label: "project: Z = X_c V_k (scores)" },
        { label: "reconstruct: X̂ = Z V_kᵀ + mean" }
      ]},
      { label: "Interpretation", children: [
        { label: "λᵢ = variance along PCᵢ; Σλᵢ = total variance = trace(S)" },
        { label: "fraction explained by k PCs = Σᵢ≤k λᵢ / Σλ" },
        { label: "scree plot; keep 90–95 %" },
        { label: "loadings = eigenvector entries" },
        { label: "PC scores are uncorrelated" }
      ]},
      { label: "Facts & traps", children: [
        { label: "rank ≤ min(n−1, d): at most that many non-zero λ" },
        { label: "sign of a PC is arbitrary" },
        { label: "scale-dependent ⇒ standardise" },
        { label: "fails for non-linear manifolds" },
        { label: "SVD: X_c = UΣVᵀ, λᵢ = σᵢ²/(n−1)" }
      ]},
      { label: "Related methods", children: [
        { label: "LDA: supervised, ≤ K−1 dims, maximises class separation" },
        { label: "feature selection keeps original features; PCA makes new ones" },
        { label: "kernel PCA, t-SNE/UMAP (non-linear, visualisation)" },
        { label: "autoencoders; random projections" }
      ]}
    ]
  },

  notes: [
    { cue: "What PCA does", items: [
      { t: "def", x: "Principal component analysis finds an orthonormal set of directions (principal components) such that the first captures the maximum variance of the centred data, the second the maximum variance orthogonal to the first, and so on. Equivalently it finds the k-dimensional linear subspace that minimises the total squared reconstruction error. Both formulations lead to the eigenvectors of the sample covariance matrix S, ordered by eigenvalue. PCA is unsupervised (uses no labels) and linear." },
      { t: "formula", x: "Steps: (1) centre each feature (subtract the mean; standardise to unit variance if features have different units); (2) S = X_cᵀX_c/(n − 1) (d × d); (3) eigen-decompose S = VΛVᵀ with eigenvalues λ₁ ≥ λ₂ ≥ … ≥ λ_d ≥ 0 and orthonormal eigenvectors v₁..v_d; (4) scores Z = X_c V_k (n × k) for the top-k components; (5) reconstruction X̂ = Z V_kᵀ + mean, with error Σᵢ>k λᵢ (times n − 1). The variance of the data along vᵢ is exactly λᵢ, Σλᵢ = trace(S) = total variance, and the scores on different components are uncorrelated." },
      { t: "example", x: "Six centred points (2,0), (0,2), (−2,0), (0,−2), (1,1), (−1,−1): S = [[2, 0.4], [0.4, 2]]. Eigenvalues 2.4 and 1.6 with eigenvectors (1,1)/√2 and (1,−1)/√2. PC1 = (1,1)/√2 explains 2.4/4 = 60 % of the variance. The score of (1,1) on PC1 is (1 + 1)/√2 = 1.414; of (2,0): 1.414; of (0,−2): −1.414." },
      { t: "trap", x: "PCA directions depend on the units: a feature measured in millimetres has a huge variance and dominates PC1 — standardise first (then S is the correlation matrix). The sign of an eigenvector is arbitrary (v and −v are both valid). With n < d, at most n − 1 eigenvalues are non-zero. PCA finds variance, not class separation: the direction that separates two classes can be a low-variance component." }
    ]},
    { cue: "Variance explained and choosing k", items: [
      { t: "formula", x: "Proportion of variance explained by the first k components = (λ₁ + … + λ_k)/(λ₁ + … + λ_d). Choose k by a scree plot (elbow in the eigenvalue curve), by keeping enough components to explain a target such as 90 or 95 %, or by the Kaiser rule (keep components with λ > 1 after standardisation, i.e. above the average). The reconstruction error of using k components is the sum of the discarded eigenvalues." },
      { t: "example", x: "Eigenvalues 9, 4, 1, 0.5 (total 14.5). PC1 explains 9/14.5 = 62.1 %; PC1 + PC2 explain 13/14.5 = 89.7 %; three components reach 96.6 %. To exceed 90 % you need k = 3. For a 2 × 2 covariance [[4, 2], [2, 4]]: eigenvalues 6 and 2 (trace 8 ✓), PC1 = (1,1)/√2 with 75 % of the variance." },
      { t: "trap", x: "'Variance explained' is about reconstructing X, not about predicting y — a supervised task may need components beyond the top few. Equal eigenvalues (isotropic data) make the components arbitrary. The total variance is preserved by rotation, so PCA with all d components loses nothing (lossless); dropping components is lossy compression." }
    ]},
    { cue: "Computing the components", items: [
      { t: "formula", x: "2 × 2 covariance [[a, b], [b, c]]: eigenvalues λ = (a + c)/2 ± √(((a − c)/2)² + b²); for a = c the eigenvectors are (1,1)/√2 (λ = a + b) and (1,−1)/√2 (λ = a − b) — the larger eigenvalue goes with (1,1) when b > 0. Check: trace = λ₁ + λ₂ and det = λ₁λ₂. For a diagonal covariance the components are the coordinate axes, ordered by variance." },
      { t: "example", x: "S = [[6, 2], [2, 3]]: λ = 4.5 ± √(2.25 + 4) = 4.5 ± 2.5 ⇒ 7 and 2; PC1 solves (6 − 7)v₁ + 2v₂ = 0 ⇒ v ∝ (2, 1), normalised (0.894, 0.447); variance explained 7/9 = 77.8 %. S = diag(2, 8): PC1 = (0, 1) with 80 %." },
      { t: "formula", x: "SVD route: X_c = UΣVᵀ. The right singular vectors V are the principal components, the singular values satisfy λᵢ = σᵢ²/(n − 1), and the scores are UΣ = X_c V. The SVD is numerically preferable and avoids forming S. Low-rank approximation: keeping k singular triplets gives the best rank-k approximation of X_c in the Frobenius norm (Eckart–Young)." },
      { t: "example", x: "Points (1,2), (3,4), (5,6) lie on a line: centred covariance [[4, 4], [4, 4]] has eigenvalues 8 and 0 — a single component captures 100 % of the variance, as expected for perfectly collinear data; PC1 = (1,1)/√2." }
    ]},
    { cue: "PCA versus other methods", items: [
      { t: "def", x: "LDA (Fisher) is supervised: it finds directions maximising between-class relative to within-class scatter, at most K − 1 of them for K classes; PCA ignores labels. Feature SELECTION keeps a subset of the original, interpretable features; PCA builds new features that are linear combinations of all the old ones (less interpretable, but decorrelated). Kernel PCA applies PCA in a kernel feature space to capture non-linear structure; t-SNE and UMAP are non-linear embeddings for visualisation that preserve neighbourhoods, not variance, and are not used for downstream reconstruction. Autoencoders with linear activations and squared loss learn the PCA subspace." },
      { t: "trap", x: "PCA before a classifier is applied to the training set and the SAME mean and components are used on test data (no refitting). PCA reduces the curse of dimensionality and noise and removes multicollinearity (useful before regression — principal component regression), but it can discard the discriminative direction. For sparse, high-dimensional data (text) truncated SVD on the uncentred matrix is used (LSA)." }
    ]}
  ],

  summary: "PCA: orthonormal directions of maximum variance = minimum reconstruction error = eigenvectors of the covariance S = X_cᵀX_c/(n − 1), ordered by eigenvalue; λᵢ = variance along PCᵢ, Σλ = trace(S); fraction explained by k = Σᵢ≤k λᵢ/Σλ; reconstruction error = discarded eigenvalues. Steps: centre (standardise if units differ), covariance, eigendecompose, sort, project Z = X_c V_k. 2 × 2 with equal diagonal: PCs (1,1)/√2 (λ = a + b) and (1,−1)/√2 (λ = a − b). Rank ≤ min(n − 1, d); signs arbitrary; scale-dependent; unsupervised & linear; SVD: V = components, λ = σ²/(n − 1). Versus LDA (supervised, ≤ K − 1 dims), feature selection (keeps original features), kernel PCA/t-SNE (non-linear). Fit on train, apply to test.",

  examples: [
    { q: "Covariance matrix S = [[5, 3], [3, 5]]. Find the principal components, their variances and the fraction of variance captured by PC1.",
      a: "Equal diagonal: eigenvalues 5 + 3 = 8 with (1,1)/√2 and 5 − 3 = 2 with (1,−1)/√2. PC1 = (1,1)/√2 captures 8/10 = 80 %." },
    { q: "A dataset has eigenvalues 12, 6, 3, 2, 1, 1 (total 25). How many components are needed to explain at least 90 % of the variance, and what is the reconstruction error (sum of discarded eigenvalues) at that k?",
      a: "Cumulative: 48 %, 72 %, 84 %, 92 % → k = 4. Discarded: 1 + 1 = 2 (8 % of the variance)." },
    { q: "Centred points (2, 1), (−2, −1), (1, −2), (−1, 2). Compute S (divide by n − 1 = 3), its eigenvalues and PC1.",
      a: "Σx² = 4 + 4 + 1 + 1 = 10, Σy² = 10, Σxy = 2 + 2 − 2 − 2 = 0: S = diag(10/3, 10/3). Both eigenvalues equal 3.333 — isotropic data, so every direction is a principal component and PC1 is not uniquely defined; each explains 50 %." }
  ],

  videos: [
    { title: "StatQuest — PCA main ideas; PCA step-by-step", url: "https://www.youtube.com/c/joshstarmer", note: "Variance-maximising intuition and the scree plot." },
    { title: "3Blue1Brown — Essence of Linear Algebra, chapter 14: eigenvectors and eigenvalues", url: "https://www.3blue1brown.com/topics/linear-algebra", note: "Why covariance eigenvectors are the natural axes." },
    { title: "NPTEL — Introduction to Machine Learning (Ravindran): dimensionality reduction / PCA week", url: "https://onlinecourses.nptel.ac.in/noc23_cs18/preview", note: "Derivation of PCA as maximum variance and as minimum reconstruction error." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'dimensionality reduction, principal component analysis'." }
  ],

  flashcards: [
    { f: "PCA finds", b: "orthonormal directions of maximum variance = eigenvectors of the covariance matrix, sorted by eigenvalue" },
    { f: "Equivalent formulation of PCA", b: "the k-dim subspace minimising total squared reconstruction error" },
    { f: "Meaning of eigenvalue λᵢ", b: "variance of the data along PCᵢ; Σλᵢ = trace(S) = total variance" },
    { f: "Fraction of variance explained by k PCs", b: "(λ₁ + … + λ_k)/Σλ" },
    { f: "Reconstruction error with k components", b: "sum of the discarded eigenvalues λ_{k+1} + … + λ_d" },
    { f: "First PCA step", b: "centre the data (subtract the mean of each feature)" },
    { f: "Why standardise before PCA?", b: "PCA is scale-dependent; a large-variance feature dominates PC1" },
    { f: "2 × 2 covariance [[a, b], [b, a]] with b > 0", b: "PC1 = (1,1)/√2 with λ = a + b; PC2 = (1,−1)/√2 with λ = a − b" },
    { f: "Max number of non-zero eigenvalues", b: "min(n − 1, d)" },
    { f: "Sign of a principal component", b: "arbitrary (v and −v both valid)" },
    { f: "PCA and SVD", b: "X_c = UΣVᵀ; components = columns of V; λᵢ = σᵢ²/(n − 1); scores = UΣ" },
    { f: "Are PC scores correlated?", b: "no — the components are orthogonal and decorrelate the data" },
    { f: "Scree plot", b: "eigenvalues vs component index; choose k at the elbow" },
    { f: "PCA vs LDA", b: "unsupervised max-variance vs supervised class separation (≤ K − 1 dims)" },
    { f: "PCA vs feature selection", b: "PCA builds new combined features; selection keeps original ones" },
    { f: "Is PCA with all d components lossy?", b: "no — it is a rotation; dropping components makes it lossy" },
    { f: "Applying PCA to test data", b: "use the training mean and components; never refit" },
    { f: "Non-linear alternatives", b: "kernel PCA, t-SNE, UMAP, autoencoders" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s6t08-L1-1", level: 1, type: "mcq", marks: 1, q: "The principal components of a dataset are the", options: ["eigenvalues of the covariance matrix", "eigenvectors of the covariance matrix", "rows of the data matrix", "columns with the largest means"], answer: 1,
      why: "Directions of maximum variance." },
    { id: "s6t08-L1-2", level: 1, type: "nat", marks: 1, q: "Covariance eigenvalues are 8, 2. The fraction of variance explained by the first component is ______.", answer: 0.8, tol: 0.001,
      why: "The fraction of total variance along PC1 is λ₁/Σλ = 8/(8 + 2) = 0.8." },
    { id: "s6t08-L1-3", level: 1, type: "mcq", marks: 1, q: "Before computing the covariance matrix for PCA, the data must be", options: ["centred (mean subtracted)", "sorted", "labelled", "made positive"], answer: 0,
      why: "Covariance is defined about the mean." },
    { id: "s6t08-L1-4", level: 1, type: "mcq", marks: 1, q: "PCA is", options: ["supervised and non-linear", "supervised and linear", "unsupervised and non-linear", "unsupervised and linear"], answer: 3,
      why: "No labels; linear projections." },
    { id: "s6t08-L1-5", level: 1, type: "nat", marks: 1, q: "A covariance matrix has eigenvalues 5, 3, 2. Its trace is ______.", answer: 10, tol: 0.001,
      why: "Trace = sum of eigenvalues = total variance." },
    { id: "s6t08-L1-6", level: 1, type: "mcq", marks: 1, q: "The variance of the projected data along the first principal component equals", options: ["the trace", "the smallest eigenvalue", "the largest eigenvalue", "1"], answer: 2,
      why: "λ₁ is the variance along v₁." },
    { id: "s6t08-L1-7", level: 1, type: "mcq", marks: 1, q: "Covariance matrix diag(9, 4). The first principal component is", options: ["(1, 1)/√2", "(1, 0)", "(1, −1)/√2", "(0, 1)"], answer: 1,
      why: "The axis with the larger variance, 9, is the first coordinate." },

    // ---------- Level 2 (8) ----------
    { id: "s6t08-L2-1", level: 2, type: "mcq", marks: 1, q: "Covariance matrix [[3, 1], [1, 3]]. The first principal component is", options: ["(1, −1)/√2", "(1, 0)", "(1, 1)/√2", "(0, 1)"], answer: 2,
      why: "Equal diagonal with positive covariance: (1,1)/√2 has eigenvalue 4, (1,−1)/√2 has 2." },
    { id: "s6t08-L2-2", level: 2, type: "nat", marks: 1, q: "For the covariance [[3, 1], [1, 3]], the fraction of variance explained by PC1 is ______. (3 decimal places)", answer: 0.667, tol: 0.002,
      why: "PC1 has eigenvalue 4 and PC2 has 2: 4/(4 + 2) = 0.667." },
    { id: "s6t08-L2-3", level: 2, type: "nat", marks: 1, q: "Eigenvalues 10, 5, 3, 2. The fraction of variance explained by the first TWO components is ______. (2 decimal places)", answer: 0.75, tol: 0.002,
      why: "(10 + 5)/(10 + 5 + 3 + 2) = 15/20." },
    { id: "s6t08-L2-4", level: 2, type: "mcq", marks: 1, q: "Feature A is in kilometres (variance 10⁻⁴) and feature B in millimetres (variance 10⁶). Unstandardised PCA will", options: ["give PC1 ≈ the B axis regardless of the data's structure", "fail to converge", "give PC1 ≈ the A axis", "weight both equally"], answer: 0,
      why: "The large-variance feature dominates; standardise first." },
    { id: "s6t08-L2-5", level: 2, type: "nat", marks: 1, q: "A dataset has 4 observations in 10 dimensions. The maximum number of non-zero covariance eigenvalues is ______.", answer: 3, tol: 0.001,
      why: "min(n − 1, d) = 3." },
    { id: "s6t08-L2-6", level: 2, type: "mcq", marks: 1, q: "The score of the centred point (3, 1) on the component (1, 1)/√2 is", options: ["√2", "2", "4", "2√2 ≈ 2.83"], answer: 3,
      why: "The score is the dot product with the unit vector: (3·1 + 1·1)/√2 = 4/√2 = 2√2 ≈ 2.83." },
    { id: "s6t08-L2-7", level: 2, type: "mcq", marks: 1, q: "Which method is SUPERVISED?", options: ["PCA", "k-means", "t-SNE", "LDA"], answer: 3,
      why: "LDA uses class labels to find discriminating directions." },
    { id: "s6t08-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements about PCA are TRUE?", options: ["Principal components are mutually orthogonal", "The scores on different components are uncorrelated", "PCA uses class labels", "The sign of a component is arbitrary"], answer: [0, 1, 3],
      why: "PCA is unsupervised." },

    // ---------- Level 3 (8) ----------
    { id: "s6t08-L3-1", level: 3, type: "nat", marks: 2, q: "Covariance matrix [[5, 2], [2, 8]]. The largest eigenvalue is ______.", answer: 9, tol: 0.001,
      why: "6.5 ± √(2.25 + 4) = 6.5 ± 2.5 ⇒ 9 and 4." },
    { id: "s6t08-L3-2", level: 3, type: "mcq", marks: 2, q: "For the covariance [[5, 2], [2, 8]], the first principal component is proportional to", options: ["(2, 1)", "(1, 2)", "(2, −1)", "(1, 1)"], answer: 1,
      why: "(S − 9I)v = 0 ⇒ −4v₁ + 2v₂ = 0 ⇒ v₂ = 2v₁." },
    { id: "s6t08-L3-3", level: 3, type: "nat", marks: 2, q: "Eigenvalues 10, 8, 4, 3, 3, 2. The smallest k such that the first k components explain at least 90 % of the variance is ______.", answer: 5, tol: 0.001,
      why: "Cumulative fractions of 30: 33, 60, 73, 83, 93 % — k = 5." },
    { id: "s6t08-L3-4", level: 3, type: "nat", marks: 2, q: "Points (2, 1), (4, 3), (6, 5), (8, 7). The number of NON-ZERO eigenvalues of their covariance matrix is ______.", answer: 1, tol: 0.001,
      why: "The points lie exactly on the line y = x − 1: rank 1." },
    { id: "s6t08-L3-5", level: 3, type: "mcq", marks: 1, q: "The reconstruction error (total, in units of variance) when keeping the top k components equals", options: ["the sum of the discarded eigenvalues", "the largest eigenvalue", "the sum of the kept eigenvalues", "zero for any k"], answer: 0,
      why: "What is dropped is what is lost." },
    { id: "s6t08-L3-6", level: 3, type: "nat", marks: 2, q: "Centred data matrix X_c (n = 5) has singular values 4, 2, 1. The largest covariance eigenvalue (covariance = X_cᵀX_c/(n − 1)) is ______.", answer: 4, tol: 0.001,
      why: "σ₁²/(n − 1) = 16/4." },
    { id: "s6t08-L3-7", level: 3, type: "mcq", marks: 2, q: "Covariance [[3, 2], [2, 3]]: a point with centred coordinates (2, −2) has score on PC1 = (1,1)/√2 equal to", options: ["2", "−2√2", "0", "2√2"], answer: 2,
      why: "(2 − 2)/√2 = 0: the point lies entirely along PC2 = (1,−1)/√2." },
    { id: "s6t08-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["PCA with all components retained is a lossless rotation", "Standardising features makes PCA operate on the correlation matrix", "PCA always improves classification accuracy", "The first PC is always the best direction for separating classes"], answer: [0, 1],
      why: "Variance and class separation are different objectives; PCA can discard the discriminative direction." },

    // ---------- Level 4 (8) ----------
    { id: "s6t08-L4-1", level: 4, type: "nat", marks: 2, q: "Centred points (1, 1), (−1, −1), (2, −2), (−2, 2). With S = X_cᵀX_c/(n − 1), the LARGER eigenvalue of S is ______. (3 decimal places)", answer: 5.333, tol: 0.005,
      why: "Σx² = 10, Σy² = 10, Σxy = 1 + 1 − 4 − 4 = −6: S = [[10/3, −2], [−2, 10/3]]; eigenvalues 10/3 ± 2 = 5.333 and 1.333." },
    { id: "s6t08-L4-2", level: 4, type: "mcq", marks: 2, q: "For the data above (S = [[10/3, −2], [−2, 10/3]]), the first principal component is", options: ["(1, 1)/√2", "(1, 0)", "(0, 1)", "(1, −1)/√2"], answer: 3,
      why: "Negative covariance: (1,−1)/√2 gets the larger eigenvalue 10/3 + 2." },
    { id: "s6t08-L4-3", level: 4, type: "nat", marks: 2, q: "Eigenvalues of a standardised 6-feature dataset are 2.4, 1.5, 0.9, 0.6, 0.4, 0.2. Using the Kaiser rule (keep λ > 1), the number of components kept is ______.", answer: 2, tol: 0.001,
      why: "Only 2.4 and 1.5 exceed 1 (the average eigenvalue of standardised data)." },
    { id: "s6t08-L4-4", level: 4, type: "mcq", marks: 2, q: "PCA is fitted on the training set, then applied to a test set. The correct procedure is to", options: ["skip centring for the test set", "recompute mean and components on the test set", "subtract the TRAINING mean and project onto the TRAINING components", "project test points onto new components fitted on train + test"], answer: 2,
      why: "The transformation is part of the model and must not see test data." },
    { id: "s6t08-L4-5", level: 4, type: "nat", marks: 2, q: "A 3-class problem in 20 dimensions. The maximum number of discriminant directions LDA can produce is ______.", answer: 2, tol: 0.001,
      why: "LDA yields at most K − 1 discriminant directions for K classes: 3 − 1 = 2." },
    { id: "s6t08-L4-6", level: 4, type: "mcq", marks: 2, q: "Two features have correlation 0.95. After PCA on the standardised data, the two components have eigenvalues", options: ["0.95 and 0.05", "1.95 and 0.05", "0.95 and 0.95", "1 and 1"], answer: 1,
      why: "Correlation matrix [[1, 0.95], [0.95, 1]]: eigenvalues 1 ± 0.95." },
    { id: "s6t08-L4-7", level: 4, type: "nat", marks: 2, q: "Eigenvalues 7, 5, 4, 3, 1. Keeping the top 3 components, the fraction of variance LOST is ______.", answer: 0.2, tol: 0.001,
      why: "Discarded eigenvalues 3 + 1 = 4 out of a total of 20: 20 % of the variance is lost." },
    { id: "s6t08-L4-8", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["PCA components are orthogonal unit vectors", "PCA can be computed from the SVD of the centred data matrix", "Kernel PCA can capture non-linear structure", "PCA requires class labels to choose the components"], answer: [0, 1, 2],
      why: "PCA is unsupervised; labels play no role." },

    // ---------- Level 5 boss (9) ----------
    { id: "s6t08-L5-1", level: 5, type: "nat", marks: 1, q: "Covariance eigenvalues 6, 3, 1. The fraction of variance explained by the first two components is ______.", answer: 0.9, tol: 0.001,
      why: "(6 + 3)/(6 + 3 + 1) = 9/10 = 0.9." },
    { id: "s6t08-L5-2", level: 5, type: "mcq", marks: 1, q: "Which quantity is preserved when all principal components are retained?", options: ["the total variance", "the sparsity of the data", "the feature names", "the class labels"], answer: 0,
      why: "A rotation does not change the trace of the covariance." },
    { id: "s6t08-L5-3", level: 5, type: "mcq", marks: 2, q: "Covariance matrix [[2, 1], [1, 2]]. The second principal component and its variance are", options: ["(1, −1)/√2 with variance 3", "(1, −1)/√2 with variance 1", "(1, 0) with variance 2", "(1, 1)/√2 with variance 3"], answer: 1,
      why: "Eigenvalues 3 (for (1,1)) and 1 (for (1,−1))." },
    { id: "s6t08-L5-4", level: 5, type: "nat", marks: 2, q: "Centred data matrix with n = 11 rows has singular values 10, 5, 2. The fraction of variance explained by the first component is ______. (3 decimal places)", answer: 0.775, tol: 0.003,
      why: "Eigenvalues ∝ σ²: 100/(100 + 25 + 4) = 100/129." },
    { id: "s6t08-L5-5", level: 5, type: "mcq", marks: 2, q: "A dataset's covariance matrix is 4I (isotropic). PCA", options: ["fails because the matrix is singular", "returns (1,1,…)/√d as PC1", "returns the coordinate axes as the unique components", "cannot single out a first component — every direction has equal variance"], answer: 3,
      why: "All eigenvalues are equal; the eigenvectors are not unique." },
    { id: "s6t08-L5-6", level: 5, type: "nat", marks: 2, q: "Centred point (4, 2) is projected onto PC1 = (0.8, 0.6) and reconstructed along it only. The reconstruction (x̂₁, x̂₂) has x̂₁ = ______.", answer: 3.52, tol: 0.005,
      why: "Score = 4·0.8 + 2·0.6 = 4.4; x̂ = 4.4·(0.8, 0.6) = (3.52, 2.64)." },
    { id: "s6t08-L5-7", level: 5, type: "mcq", marks: 2, q: "Compared with selecting the 2 most informative ORIGINAL features, projecting onto the top 2 principal components", options: ["uses all original features in each new feature, losing direct interpretability", "keeps the original features unchanged", "guarantees better class separation", "requires class labels"], answer: 0,
      why: "PCs are linear combinations of every feature." },
    { id: "s6t08-L5-8", level: 5, type: "nat", marks: 2, q: "A 300 × 50 centred data matrix (300 samples, 50 features). The maximum number of principal components with non-zero variance is ______.", answer: 50, tol: 0.001,
      why: "min(n − 1, d) = min(299, 50)." },
    { id: "s6t08-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["The eigenvalues of a covariance matrix are non-negative", "PC1 minimises the sum of squared perpendicular distances of the points to a line through the mean", "The covariance of PC scores is diagonal", "PCA requires the data to be normally distributed to run"], answer: [0, 1, 2],
      why: "PCA is a purely algebraic decomposition; normality is not required (though it motivates the probabilistic interpretation)." }
  ]
};

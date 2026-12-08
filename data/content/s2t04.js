// Topic pack: s2t04 Eigenvalues, eigenvectors, quadratic forms  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s2t04"] = {
  id: "s2t04",
  title: "Eigenvalues, eigenvectors, quadratic forms",
  whyItMatters: "Eigenvalues are the highest-weight Linear Algebra item in GATE DA: 2 × 2 and triangular eigenvalue questions are near-certain, and PCA, covariance matrices, positive-definite Hessians in optimisation and Markov chains in AI all come back to them. Quadratic forms are how 'positive definite' is tested.",

  surveyQuestions: [
    "What do trace and determinant tell me about the eigenvalues without solving anything?",
    "How do eigenvalues of A², A⁻¹, A + kI and Aᵀ relate to those of A?",
    "What is special about symmetric matrices' eigenvalues and eigenvectors?",
    "When is a matrix diagonalizable, and what goes wrong for [[1,1],[0,1]]?",
    "How do I classify a quadratic form as positive definite, semidefinite or indefinite?"
  ],

  mindmap: {
    label: "Eigenvalues & quadratic forms",
    children: [
      { label: "Definition", children: [
        { label: "Av = λv, v ≠ 0" },
        { label: "det(A − λI) = 0 (characteristic polynomial)" },
        { label: "eigenvectors for λ: N(A − λI)" },
        { label: "2×2: λ² − (trace)λ + det = 0" }
      ]},
      { label: "Invariants", children: [
        { label: "Σλ = trace;  Πλ = det" },
        { label: "triangular/diagonal: eigenvalues on the diagonal" },
        { label: "Aᵀ has the same eigenvalues" },
        { label: "similar matrices (P⁻¹AP): same eigenvalues" }
      ]},
      { label: "Transforms", children: [
        { label: "Aᵏ → λᵏ;  A⁻¹ → 1/λ;  A + cI → λ + c" },
        { label: "p(A) → p(λ) (Cayley–Hamilton: p_A(A) = 0)" },
        { label: "same eigenvectors throughout" }
      ]},
      { label: "Special classes", children: [
        { label: "symmetric: real λ, orthogonal eigenvectors, A = QΛQᵀ" },
        { label: "orthogonal: |λ| = 1" },
        { label: "idempotent: 0/1;  nilpotent: 0" },
        { label: "rank-1 uvᵀ: λ = vᵀu and 0's" },
        { label: "all-ones n×n: n, 0, …, 0" }
      ]},
      { label: "Diagonalization", children: [
        { label: "A = PDP⁻¹ iff n independent eigenvectors" },
        { label: "distinct eigenvalues ⇒ diagonalizable" },
        { label: "repeated λ: need geometric = algebraic multiplicity" },
        { label: "[[1,1],[0,1]] not diagonalizable" },
        { label: "Aᵏ = PDᵏP⁻¹" }
      ]},
      { label: "Quadratic forms xᵀAx", children: [
        { label: "symmetric A: coefficient of x_ix_j split in half" },
        { label: "PD ⇔ all λ > 0 ⇔ all leading minors > 0" },
        { label: "PSD ⇔ all λ ≥ 0;  indefinite ⇔ mixed signs" },
        { label: "Rayleigh: λ_min ≤ xᵀAx/xᵀx ≤ λ_max" },
        { label: "PD ⇔ A = BᵀB with B invertible" }
      ]}
    ]
  },

  notes: [
    { cue: "Finding eigenvalues", items: [
      { t: "def", x: "λ is an eigenvalue of A with eigenvector v ≠ 0 if Av = λv. Eigenvalues are the roots of det(A − λI) = 0; the eigenvectors for λ form the null space of A − λI (plus 0)." },
      { t: "formula", x: "2 × 2 shortcut: λ² − (trace)λ + det = 0. In general Σλ_i = trace A and Πλ_i = det A, counting multiplicity. Triangular (hence diagonal) matrices show their eigenvalues on the diagonal." },
      { t: "example", x: "[[3, 1],[1, 3]]: trace 6, det 8 ⇒ λ² − 6λ + 8 = 0 ⇒ λ = 2, 4; eigenvectors (1,−1) and (1,1). [[2, 7],[0, 5]]: eigenvalues 2 and 5 (triangular)." },
      { t: "trap", x: "A real matrix can have complex eigenvalues: the rotation [[0, −1],[1, 0]] has λ = ±i. Symmetric matrices are guaranteed real eigenvalues (so, trivially, are triangular ones); a general real matrix is not." }
    ]},
    { cue: "Transforms and invariants", items: [
      { t: "formula", x: "If Av = λv then A²v = λ²v, A⁻¹v = (1/λ)v (λ ≠ 0), (A + cI)v = (λ + c)v, and p(A)v = p(λ)v for any polynomial p — same eigenvectors. Aᵀ has the same eigenvalues as A (same characteristic polynomial) but generally different eigenvectors." },
      { t: "formula", x: "Similar matrices B = P⁻¹AP share eigenvalues, trace, determinant and rank, but not eigenvectors (they are Pv). Cayley–Hamilton: a matrix satisfies its own characteristic polynomial, so A² = (trace)A − (det)I for 2 × 2 A; this gives powers and inverses cheaply." },
      { t: "example", x: "A has eigenvalues 1, −1, 2. Then det(A + I) = 2 · 0 · 3 = 0, trace(A²) = 1 + 1 + 4 = 6, det(A³) = (1)(−1)(8) = −8. A singular ⇔ 0 is an eigenvalue ⇔ det A = 0." }
    ]},
    { cue: "Special matrices", items: [
      { t: "formula", x: "Symmetric real A: all eigenvalues real, eigenvectors for distinct eigenvalues orthogonal, and A = QΛQᵀ with orthogonal Q (spectral theorem). Orthogonal: |λ| = 1. Idempotent: λ ∈ {0,1}. Nilpotent: all λ = 0. Projection onto a k-dim subspace: k ones and n − k zeros." },
      { t: "formula", x: "Rank-1 matrix uvᵀ has eigenvalues vᵀu (eigenvector u) and 0 with multiplicity n − 1. The n × n all-ones matrix has eigenvalues n (eigenvector of all 1's) and 0 (multiplicity n − 1)." },
      { t: "example", x: "[[2, 2],[2, 2]] = 2·(all-ones): eigenvalues 4 and 0. [[1, 2],[2, 4]] = (1,2)(1,2)ᵀ: eigenvalues 5 and 0, with eigenvector (1, 2) for 5 and (2, −1) for 0." }
    ]},
    { cue: "Diagonalization", items: [
      { t: "def", x: "A is diagonalizable if A = PDP⁻¹ with D diagonal, i.e. iff A has n linearly independent eigenvectors (the columns of P). n distinct eigenvalues ⇒ diagonalizable; every symmetric matrix is diagonalizable (orthogonally)." },
      { t: "trap", x: "A repeated eigenvalue is not automatically a problem: the identity has λ = 1 repeated and is diagonal. The problem is a 'defective' eigenvalue whose eigenspace is too small: [[2, 1],[0, 2]] has λ = 2 twice but only one independent eigenvector (1, 0), so it is NOT diagonalizable. [[3, 1, 0],[0, 3, 1],[0, 0, 3]] likewise has only one." },
      { t: "formula", x: "Powers: Aᵏ = PDᵏP⁻¹. For [[0, 1],[1, 0]] (eigenvalues ±1), A² = I, so A¹⁰⁰ = I and trace(A¹⁰⁰) = 2. For a symmetric A = QΛQᵀ, det(Aᵏ) = Π λ_iᵏ." }
    ]},
    { cue: "Quadratic forms", items: [
      { t: "def", x: "A quadratic form is q(x) = xᵀAx with A symmetric; the coefficient of x_ix_j (i ≠ j) is split evenly: 3x² + 4xy + 5y² ↔ [[3, 2],[2, 5]]. Positive definite (PD): q(x) > 0 for all x ≠ 0; positive semidefinite (PSD): q ≥ 0; negative definite / semidefinite similarly; indefinite: both signs occur." },
      { t: "formula", x: "Tests for symmetric A. PD ⇔ all eigenvalues > 0 ⇔ all leading principal minors > 0 (Sylvester) ⇔ A = BᵀB with B invertible. PSD ⇔ all eigenvalues ≥ 0. Indefinite ⇔ eigenvalues of both signs (for 2 × 2: det < 0). A PD matrix is invertible; a PSD matrix with a zero eigenvalue is singular." },
      { t: "example", x: "[[3, 2],[2, 5]]: minors 3 > 0 and 15 − 4 = 11 > 0 ⇒ PD. [[1, 3],[3, 1]]: det = −8 < 0 ⇒ indefinite (eigenvalues 4, −2). x² + 6xy + 9y² = (x + 3y)² ⇒ [[1, 3],[3, 9]] is PSD, not PD (det 0). [[1, k],[k, 9]] is PD iff 9 − k² > 0 iff |k| < 3." },
      { t: "formula", x: "Rayleigh quotient: for symmetric A, λ_min ≤ xᵀAx/(xᵀx) ≤ λ_max, with equality at the corresponding eigenvectors; the maximum of xᵀAx on the unit sphere is λ_max. For a unit vector that is an equal mix of two unit eigenvectors v₁, v₂ (x = (v₁ + v₂)/√2), xᵀAx = (λ₁ + λ₂)/2." }
    ]}
  ],

  summary: "Eigenvalues solve det(A − λI) = 0; for 2 × 2 use λ² − (trace)λ + det; trace = Σλ, det = Πλ; triangular matrices show them on the diagonal. Aᵏ, A⁻¹, A + cI, p(A) have eigenvalues λᵏ, 1/λ, λ + c, p(λ) with the same eigenvectors; Aᵀ and similar matrices share eigenvalues. Symmetric ⇒ real eigenvalues, orthogonal eigenvectors, A = QΛQᵀ; orthogonal ⇒ |λ| = 1; idempotent ⇒ 0/1; nilpotent ⇒ 0; uvᵀ ⇒ vᵀu and zeros. Diagonalizable iff n independent eigenvectors; distinct eigenvalues suffice; [[2,1],[0,2]] is the standard non-diagonalizable example. xᵀAx with symmetric A is PD iff all λ > 0 iff all leading minors > 0; PSD iff λ ≥ 0; indefinite iff mixed signs (2 × 2: det < 0); Rayleigh quotient lies between λ_min and λ_max.",

  examples: [
    { q: "Find the eigenvalues and eigenvectors of A = [[5, 2], [2, 2]].",
      a: "trace 7, det 6 ⇒ λ² − 7λ + 6 = 0 ⇒ λ = 1, 6. For λ = 6: (A − 6I)v = 0 ⇒ −v₁ + 2v₂ = 0 ⇒ v = (2, 1). For λ = 1: 4v₁ + 2v₂ = 0 ⇒ v = (1, −2). The eigenvectors are orthogonal, as they must be for a symmetric matrix." },
    { q: "Classify the quadratic form q(x, y) = 2x² + 8xy + 2y².",
      a: "Matrix [[2, 4],[4, 2]]: trace 4, det 4 − 16 = −12 < 0 ⇒ eigenvalues of opposite sign (6 and −2) ⇒ indefinite. Check: q(1, 1) = 12 > 0 but q(1, −1) = −4 < 0." },
    { q: "Is B = [[4, 1], [0, 4]] diagonalizable? What about C = [[4, 0], [0, 4]]?",
      a: "Both have λ = 4 with algebraic multiplicity 2. For B, B − 4I = [[0, 1],[0, 0]] has rank 1, so the eigenspace is 1-dimensional: not diagonalizable. For C, C − 4I = 0 has a 2-dimensional null space: C is already diagonal." }
  ],

  videos: [
    { title: "3Blue1Brown, Essence of Linear Algebra — Chapter 14 (eigenvectors and eigenvalues) and the 'quick way to compute 2×2 eigenvalues' chapter", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", note: "The mean–product trick for 2 × 2 eigenvalues saves a minute per question." },
    { title: "MIT 18.06 (Strang) — Lectures 21–22 and 27–28: eigenvalues and eigenvectors, diagonalization and powers, positive definite matrices, similar matrices", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures", note: "Lecture 27 (positive definite matrices and minima) is the quadratic-forms material." },
    { title: "GO Classes free Linear Algebra for GATE DA (playlist index)", url: "https://www.goclasses.in/blog/list-of-free-cse-da-playlists-on-go-classes-youtube-channel", note: "PYQ-style eigenvalue problems." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'eigenvalues and eigenvectors, quadratic forms'." }
  ],

  flashcards: [
    { f: "Eigenvalue equation and characteristic polynomial", b: "Av = λv (v ≠ 0); det(A − λI) = 0" },
    { f: "2×2 eigenvalues shortcut", b: "λ² − (trace)λ + det = 0" },
    { f: "Σλ and Πλ", b: "trace A and det A" },
    { f: "Eigenvalues of a triangular matrix", b: "its diagonal entries" },
    { f: "Eigenvalues of Aᵏ, A⁻¹, A + cI", b: "λᵏ, 1/λ, λ + c (same eigenvectors)" },
    { f: "Do A and Aᵀ share eigenvalues? eigenvectors?", b: "eigenvalues yes; eigenvectors not in general" },
    { f: "Similar matrices P⁻¹AP share…", b: "eigenvalues, trace, det, rank (not eigenvectors)" },
    { f: "Cayley–Hamilton for 2×2", b: "A² = (trace A)·A − (det A)·I" },
    { f: "Symmetric real matrix: eigen facts", b: "real λ; orthogonal eigenvectors; A = QΛQᵀ; always diagonalizable" },
    { f: "Eigenvalues of orthogonal / idempotent / nilpotent", b: "|λ| = 1 / {0,1} / all 0" },
    { f: "Eigenvalues of uvᵀ and of the all-ones n×n matrix", b: "vᵀu with zeros; n with n−1 zeros" },
    { f: "Diagonalizable ⇔", b: "n linearly independent eigenvectors (distinct λ's suffice)" },
    { f: "Standard non-diagonalizable matrix", b: "[[2,1],[0,2]]: λ = 2 twice, one eigenvector" },
    { f: "Aᵏ via diagonalization", b: "P Dᵏ P⁻¹" },
    { f: "Positive definite tests (symmetric A)", b: "all λ > 0 ⇔ all leading minors > 0 ⇔ xᵀAx > 0 ∀x ≠ 0" },
    { f: "Indefinite 2×2 symmetric ⇔", b: "det < 0 (eigenvalues of opposite sign)" },
    { f: "Quadratic form matrix for ax² + bxy + cy²", b: "[[a, b/2],[b/2, c]]" },
    { f: "Rayleigh quotient bounds", b: "λ_min ≤ xᵀAx/xᵀx ≤ λ_max (symmetric A)" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s2t04-L1-1", level: 1, type: "nat", marks: 1, q: "The sum of the eigenvalues of [[2, 0], [0, 3]] is ______.", answer: 5, tol: 0.001,
      why: "Diagonal matrix: eigenvalues 2 and 3; sum = trace = 5." },
    { id: "s2t04-L1-2", level: 1, type: "mcq", marks: 1, q: "The eigenvalues of [[1, 5], [0, 4]] are", options: ["1 and 4", "5 and 0", "1 and 5", "4 and 5"], answer: 0,
      why: "Triangular matrix: the diagonal entries." },
    { id: "s2t04-L1-3", level: 1, type: "nat", marks: 1, q: "The product of the eigenvalues of [[3, 2], [1, 4]] is ______.", answer: 10, tol: 0.001,
      why: "Product = det = 12 − 2 = 10." },
    { id: "s2t04-L1-4", level: 1, type: "mcq", marks: 1, q: "If λ is an eigenvalue of A, then an eigenvalue of A² is", options: ["λ²", "2λ", "λ", "√λ"], answer: 0,
      why: "A²v = A(λv) = λ²v." },
    { id: "s2t04-L1-5", level: 1, type: "nat", marks: 1, q: "A 3 × 3 matrix has eigenvalues 1, 2 and 3. Its trace is ______.", answer: 6, tol: 0.001,
      why: "trace = sum of eigenvalues." },
    { id: "s2t04-L1-6", level: 1, type: "mcq", marks: 1, q: "A real symmetric matrix always has", options: ["real eigenvalues", "distinct eigenvalues", "positive eigenvalues", "eigenvalues of modulus 1"], answer: 0,
      why: "Spectral theorem; the eigenvalues can repeat or be negative." },
    { id: "s2t04-L1-7", level: 1, type: "mcq", marks: 1, q: "A symmetric matrix A with xᵀAx > 0 for every x ≠ 0 is called", options: ["positive definite", "positive semidefinite", "orthogonal", "indefinite"], answer: 0,
      why: "Strict positivity for all non-zero x is the definition of positive definite." },

    // ---------- Level 2 (8) ----------
    { id: "s2t04-L2-1", level: 2, type: "nat", marks: 1, q: "The larger eigenvalue of [[2, 1], [1, 2]] is ______.", answer: 3, tol: 0.001,
      why: "λ² − 4λ + 3 = 0 ⇒ λ = 1, 3." },
    { id: "s2t04-L2-2", level: 2, type: "mcq", marks: 1, q: "An eigenvector of [[2, 1], [1, 2]] for the eigenvalue 3 is", options: ["(1, 1)", "(1, −1)", "(1, 0)", "(2, 1)"], answer: 0,
      why: "[[2,1],[1,2]](1,1)ᵀ = (3,3)ᵀ = 3·(1,1)ᵀ. (1,−1) belongs to λ = 1." },
    { id: "s2t04-L2-3", level: 2, type: "nat", marks: 1, q: "The smaller eigenvalue of [[4, 1], [2, 3]] is ______.", answer: 2, tol: 0.001,
      why: "trace 7, det 10 ⇒ λ² − 7λ + 10 = 0 ⇒ λ = 2, 5." },
    { id: "s2t04-L2-4", level: 2, type: "mcq", marks: 1, q: "If 2 is an eigenvalue of an invertible matrix A, then an eigenvalue of A⁻¹ is", options: ["1/2", "−2", "2", "4"], answer: 0,
      why: "Av = 2v ⇒ A⁻¹v = (1/2)v." },
    { id: "s2t04-L2-5", level: 2, type: "nat", marks: 1, q: "A has eigenvalues 2, −3 and 1. det(A + 2I) = ______.", answer: -12, tol: 0.001,
      why: "A + 2I has eigenvalues 4, −1, 3; product −12." },
    { id: "s2t04-L2-6", level: 2, type: "mcq", marks: 1, q: "The quadratic form q(x, y) = 2x² + 3y² is", options: ["positive definite", "positive semidefinite but not definite", "indefinite", "negative definite"], answer: 0,
      why: "Diagonal matrix with eigenvalues 2, 3 > 0." },
    { id: "s2t04-L2-7", level: 2, type: "nat", marks: 1, q: "A 3 × 3 matrix has eigenvalues 2, 3 and 4. det A = ______.", answer: 24, tol: 0.001,
      why: "det = product of eigenvalues." },
    { id: "s2t04-L2-8", level: 2, type: "msq", marks: 2, q: "A = [[1, 2], [2, 1]]. Which statements are TRUE?", options: ["3 is an eigenvalue of A", "−1 is an eigenvalue of A", "A is positive definite", "trace(A) = 2"], answer: [0, 1, 3],
      why: "λ² − 2λ − 3 = 0 ⇒ λ = 3, −1. A negative eigenvalue means A is indefinite, not PD." },

    // ---------- Level 3 (8) ----------
    { id: "s2t04-L3-1", level: 3, type: "nat", marks: 2, q: "The larger eigenvalue of [[3, 6], [2, 4]] is ______.", answer: 7, tol: 0.001,
      why: "Rank 1 (row 2 = (2/3)·row 1, det 0): eigenvalues are trace = 7 and 0." },
    { id: "s2t04-L3-2", level: 3, type: "mcq", marks: 2, q: "The quadratic form 2x² + 6xy + 2y² is", options: ["indefinite", "positive definite", "positive semidefinite", "negative definite"], answer: 0,
      why: "Matrix [[2, 3],[3, 2]] has det 4 − 9 = −5 < 0 ⇒ eigenvalues 5 and −1 of opposite sign (q(1,1) = 10 > 0, q(1,−1) = −2 < 0)." },
    { id: "s2t04-L3-3", level: 3, type: "nat", marks: 2, q: "The number of linearly independent eigenvectors of [[2, 1, 0], [0, 2, 0], [0, 0, 2]] is ______.", answer: 2, tol: 0.001,
      why: "A − 2I = [[0,1,0],[0,0,0],[0,0,0]] has rank 1, so the eigenspace has dimension 3 − 1 = 2 (spanned by (1,0,0) and (0,0,1)); the matrix is still not diagonalizable (it would need 3)." },
    { id: "s2t04-L3-4", level: 3, type: "mcq", marks: 2, q: "A = [[1, 2], [0, 3]]. By the Cayley–Hamilton theorem, A² equals", options: ["4A − 3I", "3A − 4I", "4A + 3I", "A + 3I"], answer: 0,
      why: "Characteristic polynomial λ² − 4λ + 3, so A² − 4A + 3I = 0." },
    { id: "s2t04-L3-5", level: 3, type: "nat", marks: 2, q: "The smallest eigenvalue of [[6, 2], [2, 3]] is ______.", answer: 2, tol: 0.001,
      why: "trace 9, det 14 ⇒ λ² − 9λ + 14 = (λ − 2)(λ − 7); smallest 2 (both positive: the matrix is positive definite)." },
    { id: "s2t04-L3-6", level: 3, type: "mcq", marks: 1, q: "A 2 × 2 matrix has trace 5 and determinant 6. Its eigenvalues are", options: ["2 and 3", "1 and 6", "5 and 6", "−2 and −3"], answer: 0,
      why: "λ² − 5λ + 6 = (λ − 2)(λ − 3)." },
    { id: "s2t04-L3-7", level: 3, type: "nat", marks: 2, q: "A has eigenvalues 1, 2 and 3. trace(A²) = ______.", answer: 14, tol: 0.001,
      why: "A² has eigenvalues 1, 4, 9; trace = 14." },
    { id: "s2t04-L3-8", level: 3, type: "msq", marks: 2, q: "A is symmetric 3 × 3 with eigenvalues 0, 2 and 5. Which statements are TRUE?", options: ["A is positive semidefinite but not positive definite", "A is singular", "rank(A) = 3", "xᵀAx is negative for some x"], answer: [0, 1],
      why: "No negative eigenvalue ⇒ xᵀAx ≥ 0 always; the zero eigenvalue makes A singular with rank 2 (not 3) and rules out PD." },

    // ---------- Level 4 (8) ----------
    { id: "s2t04-L4-1", level: 4, type: "nat", marks: 2, q: "A = [[0, 2], [2, 0]]. trace(A¹⁰) = ______.", answer: 2048, tol: 0.001,
      why: "Eigenvalues ±2, so A¹⁰ has eigenvalues 2¹⁰ and (−2)¹⁰ = 1024 each; trace 2048. (A² = 4I, so A¹⁰ = 4⁵ I.)" },
    { id: "s2t04-L4-2", level: 4, type: "mcq", marks: 2, q: "Which matrix is NOT diagonalizable?", options: ["[[3, 1], [0, 3]]", "[[3, 0], [0, 3]]", "[[1, 2], [2, 1]]", "[[0, 1], [1, 0]]"], answer: 0,
      why: "λ = 3 repeated with eigenspace spanned only by (1, 0). The others are diagonal or symmetric." },
    { id: "s2t04-L4-3", level: 4, type: "nat", marks: 2, q: "The matrix [[1, k], [k, 4]] is positive definite for |k| < c. The value of c is ______.", answer: 2, tol: 0.001,
      why: "Leading minors 1 > 0 and 4 − k² > 0 ⇒ |k| < 2." },
    { id: "s2t04-L4-4", level: 4, type: "mcq", marks: 1, q: "A real 3 × 3 matrix has eigenvalues 2, 2, 5 and three linearly independent eigenvectors. Then", options: ["A is diagonalizable", "A is not diagonalizable because 2 is repeated", "A must be symmetric", "A must be the identity times a scalar"], answer: 0,
      why: "Three independent eigenvectors is exactly the diagonalizability condition; symmetry is sufficient but not necessary." },
    { id: "s2t04-L4-5", level: 4, type: "nat", marks: 2, q: "A is symmetric with eigenvalues 1 and 4. The maximum value of xᵀAx / xᵀx over x ≠ 0 is ______.", answer: 4, tol: 0.001,
      why: "Rayleigh quotient is bounded by λ_max, attained at its eigenvector." },
    { id: "s2t04-L4-6", level: 4, type: "mcq", marks: 1, q: "Every eigenvalue λ of an orthogonal matrix satisfies", options: ["|λ| = 1", "λ = 1", "λ = ±1 and real", "λ > 0"], answer: 0,
      why: "‖Qv‖ = ‖v‖ forces |λ| = 1; complex pairs like e^(±iθ) occur for rotations." },
    { id: "s2t04-L4-7", level: 4, type: "nat", marks: 2, q: "A = [[3, 1], [1, 1]]. det(A³) = ______.", answer: 8, tol: 0.001,
      why: "det A = 3 − 1 = 2, so det(A³) = 2³ = 8 (the eigenvalues of A³ are the cubes of those of A, product 8)." },
    { id: "s2t04-L4-8", level: 4, type: "msq", marks: 2, q: "A is n × n with det A = 0. Which statements MUST hold?", options: ["0 is an eigenvalue of A", "A is not invertible", "rank(A) = n", "A is not diagonalizable"], answer: [0, 1],
      why: "det 0 ⇒ rank < n, not n. Singular matrices can still be diagonalizable (any diagonal matrix with a 0 on the diagonal)." },

    // ---------- Level 5 boss (9) ----------
    { id: "s2t04-L5-1", level: 5, type: "mcq", marks: 1, q: "The eigenvectors of [[5, 0], [0, 5]] are", options: ["every non-zero vector in R²", "only (1, 0) and (0, 1)", "only (1, 1)", "there are none"], answer: 0,
      why: "5I·v = 5v for every v." },
    { id: "s2t04-L5-2", level: 5, type: "nat", marks: 1, q: "A 2 × 2 matrix has eigenvalues 4 and −1. det A = ______.", answer: -4, tol: 0.001,
      why: "Product of eigenvalues." },
    { id: "s2t04-L5-3", level: 5, type: "nat", marks: 2, q: "The larger eigenvalue of [[2, 2], [2, −1]] is ______.", answer: 3, tol: 0.001,
      why: "trace 1, det −6 ⇒ λ² − λ − 6 = 0 ⇒ λ = 3, −2." },
    { id: "s2t04-L5-4", level: 5, type: "mcq", marks: 2, q: "The quadratic form x² + 2xy + y² is", options: ["positive semidefinite but not positive definite", "positive definite", "indefinite", "negative semidefinite"], answer: 0,
      why: "(x + y)² ≥ 0 with equality on the line y = −x; the matrix [[1,1],[1,1]] has eigenvalues 2 and 0." },
    { id: "s2t04-L5-5", level: 5, type: "nat", marks: 2, q: "For A = [[4, 2], [2, 1]], the unit eigenvector for the eigenvalue 5 with positive entries has first component ______. (3 decimal places)", answer: 0.894, tol: 0.003,
      why: "(A − 5I)v = 0 ⇒ −v₁ + 2v₂ = 0 ⇒ v = (2, 1); normalised (2, 1)/√5, first component 2/√5 ≈ 0.894." },
    { id: "s2t04-L5-6", level: 5, type: "mcq", marks: 1, q: "If B = P⁻¹AP, then A and B always share", options: ["eigenvalues", "eigenvectors", "both eigenvalues and eigenvectors", "neither"], answer: 0,
      why: "Similar matrices have the same characteristic polynomial; eigenvectors transform by P." },
    { id: "s2t04-L5-7", level: 5, type: "nat", marks: 2, q: "A is symmetric 2 × 2 with eigenvalues 2 and 8 and corresponding unit eigenvectors v₁, v₂. For the unit vector x = (v₁ + 2v₂)/√5, xᵀAx = ______. (1 decimal place)", answer: 6.8, tol: 0.01,
      why: "Cross terms vanish by orthogonality: xᵀAx = (1²·2 + 2²·8)/5 = (2 + 32)/5 = 6.8." },
    { id: "s2t04-L5-8", level: 5, type: "msq", marks: 2, q: "A = [[0, −1], [1, 0]] (rotation by 90°). Which statements are TRUE?", options: ["Its eigenvalues are ±i", "A is orthogonal", "A has real eigenvalues", "A⁴ = −I"], answer: [0, 1],
      why: "λ² + 1 = 0; AᵀA = I; A² = −I so A⁴ = +I (four quarter-turns make a full turn)." },
    { id: "s2t04-L5-9", level: 5, type: "nat", marks: 2, q: "The largest eigenvalue of the 3 × 3 matrix with every entry equal to 2 is ______.", answer: 6, tol: 0.001,
      why: "Rank 1 with trace 6: eigenvalues 6, 0, 0 (eigenvector (1,1,1) for 6)." }
  ]
};

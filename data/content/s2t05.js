// Topic pack: s2t05 Projections, least squares and singular value decomposition  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s2t05"] = {
  id: "s2t05",
  title: "Projections and singular value decomposition",
  whyItMatters: "Projection is least squares, which is linear regression, which is a quarter of the ML section. SVD is PCA, low-rank approximation and the matrix norm. GATE DA asks projections as small numeric 2-markers and SVD as 'what are the singular values / rank / best rank-k approximation'.",

  surveyQuestions: [
    "How do I project a vector onto a line, and onto a column space, and what is the error vector orthogonal to?",
    "What are the normal equations, and why do they give the least-squares solution?",
    "How are singular values related to AᵀA, and what do rank, 2-norm and Frobenius norm have to do with them?",
    "What do the columns of U and V in A = UΣVᵀ represent?",
    "What does the Eckart–Young theorem say about truncating an SVD?"
  ],

  mindmap: {
    label: "Projections & SVD",
    children: [
      { label: "Projection onto a line", children: [
        { label: "p = (aᵀb / aᵀa) a" },
        { label: "P = aaᵀ/(aᵀa), rank 1" },
        { label: "error e = b − p ⊥ a" },
        { label: "‖e‖² = ‖b‖² − ‖p‖²" }
      ]},
      { label: "Projection onto C(A)", children: [
        { label: "P = A(AᵀA)⁻¹Aᵀ (independent columns)" },
        { label: "symmetric, idempotent, trace = rank = #columns" },
        { label: "Pb = b if b ∈ C(A); Pb = 0 if b ⊥ C(A)" },
        { label: "I − P projects onto the orthogonal complement" }
      ]},
      { label: "Least squares", children: [
        { label: "normal equations AᵀA x̂ = Aᵀb" },
        { label: "x̂ = (AᵀA)⁻¹Aᵀb; fitted values Ax̂ = Pb" },
        { label: "residual b − Ax̂ ⊥ every column of A" },
        { label: "line fit: slope = Σ(x−x̄)(y−ȳ)/Σ(x−x̄)², intercept ȳ − slope·x̄" },
        { label: "constant fit = mean; through-origin slope = Σxy/Σx²" }
      ]},
      { label: "Orthonormal bases", children: [
        { label: "Gram–Schmidt: subtract projections, normalise" },
        { label: "A = QR; least squares via Rx̂ = Qᵀb" },
        { label: "orthogonal complement of a line in R³ is a plane" }
      ]},
      { label: "SVD A = UΣVᵀ", children: [
        { label: "σ_i = √(eigenvalues of AᵀA) ≥ 0" },
        { label: "V: eigenvectors of AᵀA; U: of AAᵀ" },
        { label: "U m×m, Σ m×n, V n×n (full form)" },
        { label: "rank = number of non-zero σ" },
        { label: "A = Σ σ_i u_i v_iᵀ" },
        { label: "symmetric PSD: σ = eigenvalues" }
      ]},
      { label: "Norms & approximation", children: [
        { label: "‖A‖₂ = σ₁;  ‖A‖_F = √Σσ_i² = √Σ a_ij²" },
        { label: "Eckart–Young: best rank-k = keep k largest σ" },
        { label: "error of rank-k approx: σ_{k+1} (2-norm), √(σ_{k+1}²+…) (Frobenius)" }
      ]}
    ]
  },

  notes: [
    { cue: "Projection onto a line", items: [
      { t: "formula", x: "The projection of b onto the line through a is p = (aᵀb / aᵀa) a; the projection matrix is P = aaᵀ/(aᵀa) (symmetric, idempotent, rank 1, trace 1). The error e = b − p is orthogonal to a, and ‖b‖² = ‖p‖² + ‖e‖² (Pythagoras)." },
      { t: "example", x: "b = (2, 4, 1), a = (1, 1, 1): aᵀb = 7, aᵀa = 3, p = (7/3)(1, 1, 1). b = (5, 0), a = (1, 1): p = (2.5, 2.5), e = (2.5, −2.5), ‖e‖² = 12.5. Projection of (1, 4) onto (0, 1) is (0, 4)." },
      { t: "example", x: "Projection onto a = (1, 2, 2): P = aaᵀ/9, so P₁₁ = 1/9, P₂₂ = 4/9, P₃₃ = 4/9, trace 1. Distance from b to the line = ‖e‖." }
    ]},
    { cue: "Projection onto a column space", items: [
      { t: "formula", x: "If A has independent columns, P = A(AᵀA)⁻¹Aᵀ projects onto C(A); it is symmetric and idempotent with trace = rank = number of columns of A. Pb = b when b ∈ C(A); Pb = 0 when b ⊥ C(A); I − P projects onto the orthogonal complement." },
      { t: "example", x: "The orthogonal complement of span{(1, 1, 0)} in R³ is the plane x + y = 0, dimension 2, containing (1, −1, 0) and (0, 0, 1). The projection of the normal vector (1, 1, 1) onto the plane x + y + z = 0 is 0." },
      { t: "trap", x: "A projection matrix onto a proper subspace is singular (eigenvalues 0 and 1), so (AᵀA)⁻¹ exists but P⁻¹ does not. If the columns of A are dependent, AᵀA is singular and the formula fails; the projection still exists." }
    ]},
    { cue: "Least squares", items: [
      { t: "formula", x: "Ax = b usually has no solution when A is tall. The least-squares x̂ minimises ‖b − Ax‖² and solves the normal equations AᵀA x̂ = Aᵀb, so x̂ = (AᵀA)⁻¹Aᵀb; the fitted vector Ax̂ = Pb is the projection of b onto C(A) and the residual b − Ax̂ is orthogonal to every column of A (it is not zero unless b ∈ C(A))." },
      { t: "formula", x: "Fitting a constant c to data: c = mean. Fitting y = mx through the origin: m = Σxy/Σx². Fitting y = a + bx: b = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)², a = ȳ − b·x̄. For A = [1 x] (columns of ones and x-values), AᵀA = [[n, Σx],[Σx, Σx²]]." },
      { t: "example", x: "Points (0, 2), (1, 3), (2, 7): x̄ = 1, ȳ = 4, b = [(−1)(−2) + 0 + (1)(3)]/2 = 2.5, a = 4 − 2.5 = 1.5. Through-origin fit of (1, 2), (2, 3), (3, 7): m = (2 + 6 + 21)/(1 + 4 + 9) = 29/14 ≈ 2.07. Constant fit to 4, 5, 9: c = 6." }
    ]},
    { cue: "Orthonormal bases", items: [
      { t: "def", x: "Gram–Schmidt turns independent vectors into orthonormal ones: subtract from each vector its projections onto the previous orthonormal vectors, then normalise. Collecting the results gives A = QR with Q orthonormal columns and R upper triangular; least squares then reduces to Rx̂ = Qᵀb." },
      { t: "example", x: "(1, 1) then (1, 0): q₁ = (1, 1)/√2; (1, 0) − ((1, 0)·q₁)q₁ = (1, 0) − (1/2)(1, 1) = (1/2, −1/2), so q₂ = (1, −1)/√2." }
    ]},
    { cue: "Singular value decomposition", items: [
      { t: "def", x: "Any m × n matrix factors as A = UΣVᵀ with U (m × m) and V (n × n) orthogonal and Σ (m × n) diagonal with σ₁ ≥ σ₂ ≥ … ≥ 0. The σ_i are the square roots of the eigenvalues of AᵀA (equivalently of AAᵀ); the columns of V are eigenvectors of AᵀA and the columns of U are eigenvectors of AAᵀ; Av_i = σ_i u_i." },
      { t: "formula", x: "rank(A) = number of non-zero singular values; A = Σ σ_i u_i v_iᵀ (sum of r rank-1 pieces). For a symmetric positive semidefinite matrix the singular values are the eigenvalues; for a general symmetric matrix they are the absolute values of the eigenvalues; for diag(d₁, …) they are |d_i|." },
      { t: "example", x: "diag(3, −2): singular values 3 and 2. [[1, 1],[1, 1]]: AᵀA = [[2, 2],[2, 2]] with eigenvalues 4 and 0, so σ = 2 and 0, rank 1. [[1, 2],[2, 4]]: AᵀA = [[5, 10],[10, 20]], eigenvalues 25 and 0, σ₁ = 5. [[0, 2],[3, 0]]: AᵀA = diag(9, 4), σ = 3, 2." },
      { t: "example", x: "[[1, 1],[0, 1]]: AᵀA = [[1, 1],[1, 2]], eigenvalues (3 ± √5)/2 ≈ 2.618 and 0.382, so σ₁ ≈ 1.618 and σ₂ ≈ 0.618 (product 1 = |det|)." }
    ]},
    { cue: "Norms and low-rank approximation", items: [
      { t: "formula", x: "‖A‖₂ (spectral norm) = σ₁ = max ‖Ax‖/‖x‖. ‖A‖_F = √(Σ a_ij²) = √(Σ σ_i²). |det A| = Π σ_i for square A." },
      { t: "formula", x: "Eckart–Young: the best rank-k approximation (in 2-norm or Frobenius norm) is A_k = Σ_{i≤k} σ_i u_i v_iᵀ, keeping the k largest singular values. The 2-norm error is σ_{k+1}; the Frobenius error is √(σ_{k+1}² + … + σ_r²). PCA keeps the top-k right singular vectors of the centred data matrix." },
      { t: "example", x: "diag(3, 1): best rank-1 approximation is diag(3, 0) with Frobenius error 1. A matrix with singular values 3 and 4 has ‖A‖₂ = 4 and ‖A‖_F = 5." }
    ]}
  ],

  summary: "Projection onto a line: p = (aᵀb/aᵀa)a, P = aaᵀ/(aᵀa); onto C(A): P = A(AᵀA)⁻¹Aᵀ, symmetric idempotent with trace = rank = number of columns; the error is orthogonal to the subspace, and I − P projects onto the complement. Least squares solves AᵀAx̂ = Aᵀb; Ax̂ = Pb; residual ⊥ C(A); constant fit = mean, through-origin slope Σxy/Σx², line slope Σ(x−x̄)(y−ȳ)/Σ(x−x̄)² with intercept ȳ − b·x̄. Gram–Schmidt gives orthonormal bases and A = QR. SVD A = UΣVᵀ: σ_i = √λ_i(AᵀA), V from AᵀA, U from AAᵀ, rank = number of non-zero σ, A = Σσ_i u_i v_iᵀ; symmetric PSD ⇒ σ = λ. ‖A‖₂ = σ₁, ‖A‖_F = √Σσ_i² = √Σa_ij². Eckart–Young: keep the k largest σ for the best rank-k approximation; error σ_{k+1} in 2-norm.",

  examples: [
    { q: "Project b = (3, 1, 2) onto the line through a = (1, 1, 1) and find the distance from b to the line.",
      a: "aᵀb = 6, aᵀa = 3 ⇒ p = 2(1, 1, 1) = (2, 2, 2). e = b − p = (1, −1, 0), distance = ‖e‖ = √2 ≈ 1.414. Check e·a = 0." },
    { q: "Fit the least-squares line y = a + bx to the points (1, 1), (2, 2), (3, 4).",
      a: "x̄ = 2, ȳ = 7/3. b = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)² = [(−1)(1 − 7/3) + 0 + (1)(4 − 7/3)]/2 = [(4/3) + (5/3)]/2 = 1.5. a = ȳ − b x̄ = 7/3 − 3 = −2/3 ≈ −0.667. Equivalently solve AᵀAx̂ = Aᵀb with AᵀA = [[3, 6],[6, 14]], Aᵀb = (7, 17)." },
    { q: "A = [[2, 0], [0, 0], [0, 1]]. Find the singular values, ‖A‖₂, ‖A‖_F and the best rank-1 approximation.",
      a: "AᵀA = diag(4, 1) ⇒ σ₁ = 2, σ₂ = 1. ‖A‖₂ = 2, ‖A‖_F = √5 ≈ 2.236. Best rank-1 approximation keeps σ₁: [[2, 0],[0, 0],[0, 0]], with 2-norm error σ₂ = 1." }
  ],

  videos: [
    { title: "MIT 18.06 (Strang) — Lectures 15–16 (projections onto subspaces, projection matrices and least squares), 17 (orthonormal bases, Gram–Schmidt) and 29 (singular value decomposition)", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures", note: "Lecture 16 derives the normal equations; Lecture 29 is the SVD." },
    { title: "3Blue1Brown, Essence of Linear Algebra — Chapters 9 and 13 (dot products and duality, change of basis)", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", note: "Geometric picture behind projections and orthonormal bases." },
    { title: "GO Classes free Linear Algebra for GATE DA (playlist index)", url: "https://www.goclasses.in/blog/list-of-free-cse-da-playlists-on-go-classes-youtube-channel", note: "SVD and projection problems in GATE format." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'projections, LU decomposition, singular value decomposition'." }
  ],

  flashcards: [
    { f: "Projection of b onto the line through a", b: "p = (aᵀb / aᵀa) a" },
    { f: "Projection matrix onto a line / onto C(A)", b: "aaᵀ/(aᵀa)  /  A(AᵀA)⁻¹Aᵀ" },
    { f: "Error vector e = b − p is…", b: "orthogonal to the subspace; ‖b‖² = ‖p‖² + ‖e‖²" },
    { f: "trace of the projection onto C(A) (k independent columns)", b: "k (= rank)" },
    { f: "Normal equations", b: "AᵀA x̂ = Aᵀb; x̂ = (AᵀA)⁻¹Aᵀb" },
    { f: "Fitted values Ax̂ equal…", b: "Pb, the projection of b onto C(A); residual ⊥ C(A)" },
    { f: "Least-squares line slope and intercept", b: "b = Σ(x−x̄)(y−ȳ)/Σ(x−x̄)²; a = ȳ − b·x̄" },
    { f: "Least-squares constant / through-origin line", b: "c = mean;  m = Σxy/Σx²" },
    { f: "Gram–Schmidt step", b: "subtract projections onto earlier q's, then normalise; gives A = QR" },
    { f: "Singular values are…", b: "square roots of the eigenvalues of AᵀA (= of AAᵀ), σ₁ ≥ σ₂ ≥ … ≥ 0" },
    { f: "Columns of V and U in A = UΣVᵀ", b: "V: eigenvectors of AᵀA; U: eigenvectors of AAᵀ; Av_i = σ_i u_i" },
    { f: "rank(A) from the SVD", b: "number of non-zero singular values" },
    { f: "Singular values of a symmetric matrix", b: "|eigenvalues|; equal to the eigenvalues if PSD" },
    { f: "‖A‖₂ and ‖A‖_F in terms of σ", b: "σ₁ and √(Σσ_i²) (= √Σa_ij²)" },
    { f: "Eckart–Young theorem", b: "best rank-k approximation keeps the k largest σ; 2-norm error σ_{k+1}" },
    { f: "Orthogonal complement of a line in R³", b: "the plane through 0 perpendicular to it (dimension 2)" },
    { f: "|det A| for square A via SVD", b: "product of the singular values" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s2t05-L1-1", level: 1, type: "nat", marks: 1, q: "The projection of b = (3, 4) onto the line through a = (1, 0) has length ______.", answer: 3, tol: 0.001,
      why: "p = (aᵀb/aᵀa)a = 3(1, 0) = (3, 0)." },
    { id: "s2t05-L1-2", level: 1, type: "mcq", marks: 1, q: "The projection matrix onto the line through a non-zero vector a is", options: ["aaᵀ/(aᵀa)", "aᵀa/(aaᵀ)", "a/(aᵀa)", "aaᵀ"], answer: 0,
      why: "Pb = a(aᵀb)/(aᵀa) is the projection formula written as a matrix times b." },
    { id: "s2t05-L1-3", level: 1, type: "mcq", marks: 1, q: "The singular values of A are", options: ["the square roots of the eigenvalues of AᵀA", "the eigenvalues of A", "the diagonal entries of A", "the roots of det(A − λI) = 0"], answer: 0,
      why: "AᵀA = VΣᵀΣVᵀ, so its eigenvalues are the σ_i²." },
    { id: "s2t05-L1-4", level: 1, type: "nat", marks: 1, q: "The largest singular value of diag(−4, 1) is ______.", answer: 4, tol: 0.001,
      why: "Singular values of a diagonal matrix are the absolute values of its entries: 4 and 1." },
    { id: "s2t05-L1-5", level: 1, type: "mcq", marks: 1, q: "The least-squares solution x̂ of Ax ≈ b satisfies", options: ["AᵀA x̂ = Aᵀb", "A x̂ = b", "AAᵀ x̂ = b", "x̂ = Aᵀb"], answer: 0,
      why: "The normal equations come from requiring the residual to be orthogonal to the columns of A." },
    { id: "s2t05-L1-6", level: 1, type: "nat", marks: 1, q: "A matrix has singular values 5, 2 and 0. Its rank is ______.", answer: 2, tol: 0.001,
      why: "rank = number of non-zero singular values." },
    { id: "s2t05-L1-7", level: 1, type: "mcq", marks: 1, q: "In the SVD A = UΣVᵀ, the matrices U and V are", options: ["orthogonal", "diagonal", "upper triangular", "projection matrices"], answer: 0,
      why: "Their columns are orthonormal eigenvectors of AAᵀ and AᵀA." },

    // ---------- Level 2 (8) ----------
    { id: "s2t05-L2-1", level: 2, type: "nat", marks: 1, q: "The projection of b = (1, 2, 2) onto the line through a = (1, 1, 1) equals c·(1, 1, 1). c = ______. (3 decimal places)", answer: 1.667, tol: 0.003,
      why: "c = aᵀb/aᵀa = 5/3." },
    { id: "s2t05-L2-2", level: 2, type: "mcq", marks: 1, q: "The projection matrix onto the line through (1, 1) in R² is", options: ["(1/2)[[1, 1], [1, 1]]", "[[1, 1], [1, 1]]", "(1/2)[[1, −1], [−1, 1]]", "[[1, 0], [0, 1]]"], answer: 0,
      why: "aaᵀ/(aᵀa) with aᵀa = 2." },
    { id: "s2t05-L2-3", level: 2, type: "nat", marks: 1, q: "b = (2, 0) is projected onto the line through a = (1, 1). The squared length of the error vector b − p is ______.", answer: 2, tol: 0.001,
      why: "p = (2/2)(1, 1) = (1, 1); e = (1, −1); ‖e‖² = 2." },
    { id: "s2t05-L2-4", level: 2, type: "mcq", marks: 1, q: "A projection matrix P satisfies", options: ["P² = P and Pᵀ = P", "P² = I", "Pᵀ = −P", "P⁻¹ = Pᵀ"], answer: 0,
      why: "Idempotent (projecting twice changes nothing) and symmetric (orthogonal projection)." },
    { id: "s2t05-L2-5", level: 2, type: "nat", marks: 1, q: "A = [[3, 0], [0, 4]]. ‖A‖₂ (the spectral norm) = ______.", answer: 4, tol: 0.001,
      why: "Largest singular value = 4." },
    { id: "s2t05-L2-6", level: 2, type: "nat", marks: 1, q: "The Frobenius norm of [[1, 2], [2, 1]] is ______. (3 decimal places)", answer: 3.162, tol: 0.003,
      why: "√(1 + 4 + 4 + 1) = √10." },
    { id: "s2t05-L2-7", level: 2, type: "mcq", marks: 1, q: "The singular values of [[3, 1], [3, 1]] are", options: ["√20 and 0", "3 and 1", "√10 and √10", "20 and 0"], answer: 0,
      why: "AᵀA = [[18, 6],[6, 2]] has eigenvalues 20 and 0 (rank 1); σ = √20 ≈ 4.47 and 0." },
    { id: "s2t05-L2-8", level: 2, type: "msq", marks: 2, q: "A has independent columns and x̂ is the least-squares solution of Ax ≈ b. Which statements are TRUE?", options: ["x̂ = (AᵀA)⁻¹Aᵀb", "The residual b − Ax̂ is orthogonal to every column of A", "Ax̂ equals b", "The residual b − Ax̂ is always zero"], answer: [0, 1],
      why: "Ax̂ is the projection of b onto C(A); it equals b, and the residual vanishes, only when b already lies in C(A)." },

    // ---------- Level 3 (8) ----------
    { id: "s2t05-L3-1", level: 3, type: "nat", marks: 1, q: "The least-squares constant c fitted to the data 1, 2, 6 is ______.", answer: 3, tol: 0.001,
      why: "Projecting onto the all-ones column gives the mean: 9/3 = 3." },
    { id: "s2t05-L3-2", level: 3, type: "nat", marks: 2, q: "The least-squares line through the origin, y = mx, for the points (1, 1), (2, 3), (3, 5) has m = ______. (3 decimal places)", answer: 1.571, tol: 0.003,
      why: "m = Σxy/Σx² = (1 + 6 + 15)/(1 + 4 + 9) = 22/14 ≈ 1.571." },
    { id: "s2t05-L3-3", level: 3, type: "mcq", marks: 1, q: "The projection of (1, 2, 2) onto the plane x + 2y + 2z = 0 is", options: ["(0, 0, 0)", "(1, 2, 2)", "(1, 1, 1)", "(2, −1, 0)"], answer: 0,
      why: "(1, 2, 2) is a normal vector of the plane, so it is orthogonal to it and projects to 0." },
    { id: "s2t05-L3-4", level: 3, type: "nat", marks: 2, q: "The largest singular value of A = [[3, 6], [1, 2]] is ______. (3 decimal places)", answer: 7.071, tol: 0.005,
      why: "AᵀA = [[10, 20],[20, 40]] has eigenvalues 50 and 0 (rank 1); σ₁ = √50 ≈ 7.071 (= ‖A‖_F since there is only one non-zero singular value)." },
    { id: "s2t05-L3-5", level: 3, type: "mcq", marks: 1, q: "By the Eckart–Young theorem, the best rank-k approximation of A is obtained by", options: ["keeping the k largest singular values and their singular vectors", "keeping the k smallest singular values", "keeping the first k rows of A", "setting the k largest singular values to zero"], answer: 0,
      why: "A_k = Σ_{i≤k} σ_i u_i v_iᵀ minimises the approximation error among rank-k matrices." },
    { id: "s2t05-L3-6", level: 3, type: "nat", marks: 1, q: "A matrix has singular values 6 and 8 (and no others). Its Frobenius norm is ______.", answer: 10, tol: 0.001,
      why: "√(36 + 64) = 10." },
    { id: "s2t05-L3-7", level: 3, type: "mcq", marks: 1, q: "A is n × k with independent columns and P = A(AᵀA)⁻¹Aᵀ. trace(P) equals", options: ["k", "n", "1", "n − k"], answer: 0,
      why: "P projects onto the k-dimensional column space; trace = rank = k." },
    { id: "s2t05-L3-8", level: 3, type: "msq", marks: 2, q: "The orthogonal complement of span{(1, 2, 2)} in R³", options: ["is 2-dimensional", "contains (2, −1, 0)", "contains (0, 1, −1)", "contains (1, 1, 1)"], answer: [0, 1, 2],
      why: "It is the plane x + 2y + 2z = 0: (2,−1,0) and (0,1,−1) satisfy it, while (1,1,1)·(1,2,2) = 5 ≠ 0." },

    // ---------- Level 4 (8) ----------
    { id: "s2t05-L4-1", level: 4, type: "nat", marks: 2, q: "The least-squares line y = a + bx through (0, 1), (1, 2), (2, 6) has slope b = ______. (1 decimal place)", answer: 2.5, tol: 0.01,
      why: "x̄ = 1, ȳ = 3. b = [(−1)(1 − 3) + 0 + (1)(6 − 3)]/2 = (2 + 3)/2 = 2.5." },
    { id: "s2t05-L4-2", level: 4, type: "nat", marks: 2, q: "For the same points (0, 1), (1, 2), (2, 6), the intercept a of the least-squares line is ______. (1 decimal place)", answer: 0.5, tol: 0.01,
      why: "a = ȳ − b x̄ = 3 − 2.5 = 0.5." },
    { id: "s2t05-L4-3", level: 4, type: "mcq", marks: 1, q: "A has singular values 6, 3 and 2. The 2-norm error ‖A − A₁‖₂ of its best rank-1 approximation A₁ is", options: ["3", "2", "√13", "6"], answer: 0,
      why: "Eckart–Young: keeping σ₁ leaves a 2-norm error equal to the next singular value, σ₂ = 3 (the Frobenius error would be √(9 + 4) = √13)." },
    { id: "s2t05-L4-4", level: 4, type: "nat", marks: 2, q: "B = diag(5, 2). The Frobenius-norm error of its best rank-1 approximation is ______.", answer: 2, tol: 0.001,
      why: "Keep σ₁ = 5; the discarded part contributes √(σ₂²) = 2." },
    { id: "s2t05-L4-5", level: 4, type: "mcq", marks: 1, q: "In A = UΣVᵀ, the columns of V are", options: ["eigenvectors of AᵀA", "eigenvectors of AAᵀ", "eigenvectors of A", "the columns of A normalised"], answer: 0,
      why: "AᵀA = V(ΣᵀΣ)Vᵀ is an eigen-decomposition with eigenvectors V." },
    { id: "s2t05-L4-6", level: 4, type: "nat", marks: 2, q: "‖A‖₂ for A = [[2, 1], [0, 1]] is ______. (3 decimal places)", answer: 2.288, tol: 0.005,
      why: "AᵀA = [[4, 2],[2, 2]] has trace 6 and det 4, eigenvalues 3 ± √5; the larger is 5.236, so σ₁ = √5.236 ≈ 2.288." },
    { id: "s2t05-L4-7", level: 4, type: "mcq", marks: 2, q: "Gram–Schmidt is applied to (1, 0) followed by (1, 1). The second orthonormal vector q₂ is", options: ["(0, 1)", "(1, 1)/√2", "(1, −1)/√2", "(1, 0)"], answer: 0,
      why: "q₁ = (1, 0); (1, 1) minus its projection 1·(1, 0) leaves (0, 1), already a unit vector." },
    { id: "s2t05-L4-8", level: 4, type: "msq", marks: 2, q: "P is the projection matrix onto C(A) for a 3 × 2 matrix A with independent columns. Which statements are TRUE?", options: ["Pb = b for every b in C(A)", "Pb = b for every b orthogonal to C(A)", "The eigenvalues of P are 0 and 1", "P is invertible"], answer: [0, 2],
      why: "Vectors orthogonal to C(A) project to 0, not to themselves. P projects onto a 2-dimensional subspace of R³, so one eigenvalue is 0 and P is singular." },

    // ---------- Level 5 boss (9) ----------
    { id: "s2t05-L5-1", level: 5, type: "mcq", marks: 1, q: "The projection of (2, 3) onto the line through (1, 2) is", options: ["(1.6, 3.2)", "(0.8, 1.6)", "(2, 4)", "(1, 2)"], answer: 0,
      why: "aᵀb = 8, aᵀa = 5: p = (8/5)(1, 2) = (1.6, 3.2)." },
    { id: "s2t05-L5-2", level: 5, type: "nat", marks: 1, q: "The sum of the singular values of [[0, 5], [2, 0]] is ______.", answer: 7, tol: 0.001,
      why: "AᵀA = diag(4, 25) ⇒ σ = 5 and 2." },
    { id: "s2t05-L5-3", level: 5, type: "nat", marks: 2, q: "The least-squares line y = a + bx through the four points (0, 1), (1, 3), (2, 2), (3, 6) has slope b = ______. (1 decimal place)", answer: 1.4, tol: 0.01,
      why: "x̄ = 1.5, ȳ = 3. Σ(x−x̄)(y−ȳ) = (−1.5)(−2) + (−0.5)(0) + (0.5)(−1) + (1.5)(3) = 3 − 0.5 + 4.5 = 7; Σ(x−x̄)² = 2.25 + 0.25 + 0.25 + 2.25 = 5; b = 1.4." },
    { id: "s2t05-L5-4", level: 5, type: "mcq", marks: 2, q: "For A = [[1, 0], [1, 1], [1, 2]] (a column of ones and a column of x-values), AᵀA equals", options: ["[[3, 3], [3, 5]]", "[[3, 5], [5, 3]]", "[[1, 1], [1, 5]]", "[[3, 3], [3, 3]]"], answer: 0,
      why: "[[n, Σx],[Σx, Σx²]] with n = 3, Σx = 3, Σx² = 5." },
    { id: "s2t05-L5-5", level: 5, type: "nat", marks: 2, q: "A = [[2, 1], [1, 3]]. σ₁² + σ₂² = ______.", answer: 15, tol: 0.001,
      why: "Sum of squared singular values = squared Frobenius norm = 4 + 1 + 1 + 9 = 15." },
    { id: "s2t05-L5-6", level: 5, type: "mcq", marks: 1, q: "For a symmetric positive semidefinite matrix, the singular values are", options: ["equal to the eigenvalues", "the squares of the eigenvalues", "the reciprocals of the eigenvalues", "unrelated to the eigenvalues"], answer: 0,
      why: "A = QΛQᵀ is already an SVD when all λ ≥ 0." },
    { id: "s2t05-L5-7", level: 5, type: "nat", marks: 2, q: "P is the projection matrix onto the line through (1, 2, 3). The entry P₂₂ = ______. (3 decimal places)", answer: 0.286, tol: 0.003,
      why: "P = aaᵀ/(aᵀa) with aᵀa = 14 and a₂ = 2, so P₂₂ = 4/14 ≈ 0.286." },
    { id: "s2t05-L5-8", level: 5, type: "msq", marks: 2, q: "A is m × n with rank r and SVD A = UΣVᵀ (full form). Which statements are TRUE?", options: ["Σ has exactly r non-zero entries", "‖A‖₂ = σ₁", "A = Σ_{i=1}^{r} σ_i u_i v_iᵀ", "U is n × n"], answer: [0, 1, 2],
      why: "In the full SVD U is m × m and V is n × n." },
    { id: "s2t05-L5-9", level: 5, type: "nat", marks: 2, q: "The distance from b = (1, 1, 1) to the line through a = (1, 0, 0) is ______. (3 decimal places)", answer: 1.414, tol: 0.003,
      why: "p = (1, 0, 0), e = (0, 1, 1), ‖e‖ = √2." }
  ]
};

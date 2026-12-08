// Topic pack: s2t02 Matrices: determinant, orthogonal, idempotent, projection and partitioned matrices  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s2t02"] = {
  id: "s2t02",
  title: "Matrices: determinant, orthogonal, idempotent, projection and partitioned matrices",
  whyItMatters: "Determinant rules and the special matrix families (orthogonal, idempotent, projection, block) are pure 1-mark territory in GATE DA, and they reappear inside eigenvalue, SVD and least-squares questions. Know the properties cold and the computations become bookkeeping.",

  surveyQuestions: [
    "Which determinant rules let me avoid expanding: products, transposes, scalars, row swaps, triangular matrices?",
    "What does QᵀQ = I buy me: inverse, lengths, determinant, eigenvalues?",
    "What is special about the eigenvalues, rank and trace of an idempotent matrix?",
    "How is a projection matrix built from a vector or from a column space, and why is I − P also a projection?",
    "How do block-diagonal and block-triangular matrices simplify determinants and inverses?"
  ],

  mindmap: {
    label: "Special matrices & determinants",
    children: [
      { label: "Determinant rules", children: [
        { label: "det(AB) = det A · det B" },
        { label: "det(Aᵀ) = det A;  det(A⁻¹) = 1/det A" },
        { label: "det(kA) = kⁿ det A" },
        { label: "row swap: sign flips; row scaling by c: ×c; adding multiple of a row: unchanged" },
        { label: "triangular / diagonal: product of diagonal" },
        { label: "det = product of eigenvalues" },
        { label: "det = 0 ⇔ singular ⇔ rank < n" }
      ]},
      { label: "Transpose & inverse", children: [
        { label: "(AB)ᵀ = BᵀAᵀ;  (AB)⁻¹ = B⁻¹A⁻¹" },
        { label: "2×2 inverse: (1/det)[[d,−b],[−c,a]]" },
        { label: "trace(AB) = trace(BA); trace = Σ eigenvalues" }
      ]},
      { label: "Orthogonal Q", children: [
        { label: "QᵀQ = QQᵀ = I;  Q⁻¹ = Qᵀ" },
        { label: "orthonormal columns and rows" },
        { label: "preserves lengths and angles" },
        { label: "det Q = ±1;  |λ| = 1" },
        { label: "rotations (det +1), reflections (det −1), permutations" }
      ]},
      { label: "Idempotent P² = P", children: [
        { label: "eigenvalues ∈ {0, 1}" },
        { label: "rank = trace" },
        { label: "I − P idempotent;  P(I−P) = 0" },
        { label: "invertible idempotent ⇒ P = I" }
      ]},
      { label: "Projection (symmetric idempotent)", children: [
        { label: "onto line: aaᵀ/(aᵀa)" },
        { label: "onto C(A): A(AᵀA)⁻¹Aᵀ" },
        { label: "trace = rank = dim of target" },
        { label: "det = 0 unless P = I" }
      ]},
      { label: "Partitioned matrices", children: [
        { label: "block multiply like scalars (if sizes fit)" },
        { label: "block diagonal: det = Π det(blocks); inverse blockwise" },
        { label: "block triangular: det = Π det(diagonal blocks)" },
        { label: "[[A,0],[C,D]]⁻¹ = [[A⁻¹,0],[−D⁻¹CA⁻¹, D⁻¹]]" }
      ]},
      { label: "Others", children: [
        { label: "nilpotent Aᵏ = 0: all eigenvalues 0, det 0" },
        { label: "permutation matrices are orthogonal" },
        { label: "symmetric: Aᵀ = A; skew: Aᵀ = −A" }
      ]}
    ]
  },

  notes: [
    { cue: "Determinants", items: [
      { t: "formula", x: "2 × 2: ad − bc. 3 × 3: expand along any row or column with alternating signs (cofactors). Triangular or diagonal: product of the diagonal entries." },
      { t: "formula", x: "det(AB) = det A · det B, det(Aᵀ) = det A, det(A⁻¹) = 1/det A, det(kA) = kⁿ det A for an n × n matrix, det(Aᵐ) = (det A)ᵐ. Swapping two rows flips the sign; multiplying a row by c multiplies det by c; adding a multiple of one row to another leaves det unchanged." },
      { t: "example", x: "det [[1,1,1],[2,3,5],[4,9,25]] = 1(75 − 45) − 1(50 − 20) + 1(18 − 12) = 30 − 30 + 6 = 6 (a Vandermonde: (3−2)(5−2)(5−3) = 6). det [[1,2],[3,4]] = −2, and det of [[3,4],[1,2]] (rows swapped) = +2." },
      { t: "trap", x: "det(A + B) ≠ det A + det B in general. det(2A) for a 3 × 3 matrix is 8 det A, not 2 det A. det(−A) = (−1)ⁿ det A: unchanged for even n." },
      { t: "formula", x: "det A = product of eigenvalues; trace A = sum of eigenvalues. det A = 0 ⇔ A singular ⇔ rank < n ⇔ 0 is an eigenvalue ⇔ Ax = 0 has a non-trivial solution." }
    ]},
    { cue: "Transpose, inverse, trace", items: [
      { t: "formula", x: "(AB)ᵀ = BᵀAᵀ and (AB)⁻¹ = B⁻¹A⁻¹ (order reverses). (Aᵀ)⁻¹ = (A⁻¹)ᵀ. 2 × 2 inverse: [[a,b],[c,d]]⁻¹ = (1/(ad − bc))[[d, −b],[−c, a]]." },
      { t: "example", x: "[[3,1],[7,2]]: det = 6 − 7 = −1, inverse = −[[2,−1],[−7,3]] = [[−2,1],[7,−3]]." },
      { t: "formula", x: "trace(A) = sum of diagonal = sum of eigenvalues; trace(AB) = trace(BA) even when AB ≠ BA; trace(A + B) = trace A + trace B." }
    ]},
    { cue: "Orthogonal matrices", items: [
      { t: "def", x: "Q is orthogonal if QᵀQ = I, i.e. its columns are orthonormal (then so are its rows, and Q⁻¹ = Qᵀ). It preserves dot products: (Qx)·(Qy) = x·y, hence lengths ‖Qx‖ = ‖x‖ and angles." },
      { t: "formula", x: "det Q = ±1 (from det(QᵀQ) = (det Q)² = 1). Every eigenvalue has |λ| = 1 (real ones are ±1). Products and inverses of orthogonal matrices are orthogonal." },
      { t: "example", x: "Rotation [[cos θ, −sin θ],[sin θ, cos θ]] has det +1; a reflection such as [[0,1],[1,0]] has det −1; every permutation matrix is orthogonal. (1/3)[[1,2,2],[2,1,−2],[2,−2,1]] is orthogonal: each column has squared length (1+4+4)/9 = 1 and the columns are mutually orthogonal." },
      { t: "trap", x: "'det Q = 1 for every orthogonal Q' is false: reflections have det −1. Orthogonal means orthoNORMAL columns; a matrix with merely orthogonal columns of other lengths is not orthogonal." }
    ]},
    { cue: "Idempotent and projection matrices", items: [
      { t: "def", x: "P is idempotent if P² = P. Then every eigenvalue satisfies λ² = λ, so λ ∈ {0, 1}; rank(P) = trace(P) (the number of eigenvalue-1's); I − P is also idempotent and P(I − P) = 0; the only invertible idempotent is I." },
      { t: "def", x: "A projection matrix is a symmetric idempotent matrix (Pᵀ = P = P²). Onto the line through a: P = aaᵀ/(aᵀa). Onto the column space of A with independent columns: P = A(AᵀA)⁻¹Aᵀ. Its trace equals the dimension of the target subspace; det P = 0 unless P = I." },
      { t: "example", x: "a = (1, 2): P = (1/5)[[1,2],[2,4]], trace 1, rank 1, det 0. Projection onto a 2-dimensional subspace of R⁵: trace 2, rank 2, det 0; I − P projects onto the 3-dimensional complement." },
      { t: "example", x: "[[0.5, 0.5],[0.5, 0.5]] is a projection (onto the line y = x). [[1,0],[0,0]] is a projection onto the x-axis. [[1,1],[0,0]] is idempotent but NOT a projection matrix (not symmetric)." }
    ]},
    { cue: "Partitioned (block) matrices", items: [
      { t: "formula", x: "Multiply blocks as if they were scalars, keeping the order and checking that inner dimensions agree: [[A,B],[C,D]][[E,F],[G,H]] = [[AE+BG, AF+BH],[CE+DG, CF+DH]]." },
      { t: "formula", x: "Block diagonal diag(A, B): det = det A · det B, inverse = diag(A⁻¹, B⁻¹), eigenvalues = union of the blocks' eigenvalues. Block triangular [[A, B],[0, D]]: det = det A · det D (the off-diagonal block does not matter)." },
      { t: "formula", x: "Inverse of a lower block-triangular matrix: [[A, 0],[C, D]]⁻¹ = [[A⁻¹, 0],[−D⁻¹ C A⁻¹, D⁻¹]] (check by multiplying out the (2,1) block: C A⁻¹ + D(−D⁻¹CA⁻¹) = 0)." },
      { t: "example", x: "M = [[A, B],[0, C]] with det A = 4 and det C = −3 has det M = −12 whatever B is." }
    ]},
    { cue: "Nilpotent, symmetric, skew", items: [
      { t: "def", x: "Nilpotent: Aᵏ = 0 for some k. All eigenvalues are 0, det = 0, trace = 0, and I − A is invertible. Symmetric: Aᵀ = A (real eigenvalues, orthogonal eigenvectors). Skew-symmetric: Aᵀ = −A (zero diagonal; odd-size skew matrices are singular)." }
    ]}
  ],

  summary: "Determinants: multiplicative over products, invariant under transpose, 1/det for inverses, kⁿ for scalar multiples, sign flip per row swap, unchanged by adding row multiples, product of diagonal for triangular, product of eigenvalues, zero iff singular. (AB)ᵀ = BᵀAᵀ and (AB)⁻¹ = B⁻¹A⁻¹; trace(AB) = trace(BA). Orthogonal: QᵀQ = I, Q⁻¹ = Qᵀ, preserves lengths, det ±1, |λ| = 1. Idempotent: P² = P, eigenvalues 0/1, rank = trace, I − P idempotent. Projection = symmetric idempotent: aaᵀ/(aᵀa) onto a line, A(AᵀA)⁻¹Aᵀ onto C(A), trace = dimension of the target, det 0 unless I. Block diagonal/triangular determinants are products of the diagonal blocks' determinants; block inverses follow the scalar pattern with order kept.",

  examples: [
    { q: "A is 3 × 3 with det A = 5. Find det(2A), det(A⁻¹), det(Aᵀ A) and det(−A).",
      a: "det(2A) = 2³ · 5 = 40. det(A⁻¹) = 1/5. det(AᵀA) = 5 · 5 = 25. det(−A) = (−1)³ · 5 = −5." },
    { q: "Write the projection matrix onto the line through (3, 4), and find its trace and determinant.",
      a: "aᵀa = 25, so P = (1/25)[[9, 12],[12, 16]]. trace = 25/25 = 1 (rank 1), det = (144 − 144)/625 = 0. Check P² = P: (1/625)[[81+144, 108+192],[108+192, 144+256]] = (1/625)[[225, 300],[300, 400]] = P." },
    { q: "M = [[A, 0],[C, D]] with A = [[2]] (1 × 1), D = [[1, 1],[0, 1]], C = [[1],[1]]. Find det M and the (2,1) block of M⁻¹.",
      a: "Block triangular: det M = det A · det D = 2 · 1 = 2. (2,1) block of M⁻¹ = −D⁻¹ C A⁻¹ = −[[1, −1],[0, 1]][[1],[1]](1/2) = −[[0],[1]](1/2) = [[0],[−0.5]]." }
  ],

  videos: [
    { title: "3Blue1Brown, Essence of Linear Algebra — Chapters 4–7 (matrix multiplication as composition, the determinant, inverse matrices, rank, column space)", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", note: "Chapter 6 is the determinant-as-volume intuition that makes every rule obvious." },
    { title: "MIT 18.06 (Strang) — Lectures 17–20: orthogonal matrices and Gram–Schmidt, properties of determinants, determinant formulas and cofactors, Cramer's rule", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures", note: "Lecture 18 (properties of determinants) is the one to take notes from." },
    { title: "GO Classes free Linear Algebra for GATE DA (playlist index)", url: "https://www.goclasses.in/blog/list-of-free-cse-da-playlists-on-go-classes-youtube-channel", note: "Exam-style determinant and special-matrix problems." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'matrices, projection, orthogonal, idempotent, partition matrix'." }
  ],

  flashcards: [
    { f: "det(AB), det(Aᵀ), det(A⁻¹)", b: "det A·det B;  det A;  1/det A" },
    { f: "det(kA) for n×n A", b: "kⁿ·det A" },
    { f: "Effect of row operations on det", b: "swap: ×(−1); scale row by c: ×c; add multiple of a row: unchanged" },
    { f: "det of a triangular matrix", b: "product of the diagonal entries" },
    { f: "det A and trace A via eigenvalues", b: "det = product of λ's; trace = sum of λ's" },
    { f: "(AB)ᵀ and (AB)⁻¹", b: "BᵀAᵀ and B⁻¹A⁻¹ (order reverses)" },
    { f: "2×2 inverse", b: "(1/(ad−bc))·[[d, −b],[−c, a]]" },
    { f: "Orthogonal matrix definition", b: "QᵀQ = I ⇔ orthonormal columns ⇔ Q⁻¹ = Qᵀ" },
    { f: "Orthogonal Q: det and eigenvalues", b: "det Q = ±1; every |λ| = 1; ‖Qx‖ = ‖x‖" },
    { f: "Idempotent matrix: eigenvalues and rank", b: "λ ∈ {0,1}; rank = trace" },
    { f: "If P is idempotent, is I − P?", b: "Yes; and P(I − P) = 0" },
    { f: "Projection matrix = ?", b: "symmetric AND idempotent" },
    { f: "Projection onto the line through a", b: "aaᵀ/(aᵀa)" },
    { f: "Projection onto C(A) (independent columns)", b: "A(AᵀA)⁻¹Aᵀ" },
    { f: "trace and det of a projection onto a k-dim subspace of Rⁿ (k < n)", b: "trace = k, det = 0" },
    { f: "det of block diagonal / block triangular", b: "product of the determinants of the diagonal blocks" },
    { f: "[[A,0],[C,D]]⁻¹", b: "[[A⁻¹, 0],[−D⁻¹CA⁻¹, D⁻¹]]" },
    { f: "Nilpotent matrix: eigenvalues, det", b: "all 0; det = 0 (and trace 0)" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s2t02-L1-1", level: 1, type: "nat", marks: 1, q: "det [[2, 3], [1, 4]] = ______.", answer: 5, tol: 0.001,
      why: "ad − bc = 2·4 − 3·1 = 8 − 3 = 5." },
    { id: "s2t02-L1-2", level: 1, type: "mcq", marks: 1, q: "For any square matrix A, det(Aᵀ) equals", options: ["det A", "−det A", "1/det A", "(det A)²"], answer: 0,
      why: "Transposing does not change the determinant." },
    { id: "s2t02-L1-3", level: 1, type: "mcq", marks: 1, q: "A square matrix Q is orthogonal if", options: ["QᵀQ = I", "Q² = Q", "Qᵀ = Q", "det Q = 1"], answer: 0,
      why: "Orthonormal columns; the inverse is then the transpose. det Q = 1 is neither necessary (reflections) nor sufficient." },
    { id: "s2t02-L1-4", level: 1, type: "mcq", marks: 1, q: "A matrix P is idempotent if", options: ["P² = P", "Pᵀ = P", "P² = I", "P⁻¹ = P"], answer: 0,
      why: "Applying it twice is the same as applying it once." },
    { id: "s2t02-L1-5", level: 1, type: "nat", marks: 1, q: "The determinant of an upper triangular 3 × 3 matrix with diagonal entries 2, −1, 3 is ______.", answer: -6, tol: 0.001,
      why: "Product of the diagonal: 2 × (−1) × 3 = −6." },
    { id: "s2t02-L1-6", level: 1, type: "mcq", marks: 1, q: "A is 3 × 3 with det A = 3. det(2A) equals", options: ["6", "24", "8", "3"], answer: 1,
      why: "det(kA) = kⁿ det A = 2³ × 3 = 24." },
    { id: "s2t02-L1-7", level: 1, type: "nat", marks: 1, q: "The trace of [[1, 2], [3, 4]] is ______.", answer: 5, tol: 0.001,
      why: "Sum of the diagonal: 1 + 4 = 5." },

    // ---------- Level 2 (8) ----------
    { id: "s2t02-L2-1", level: 2, type: "nat", marks: 1, q: "det [[1, 2, 3], [0, 1, 4], [5, 6, 0]] = ______.", answer: 1, tol: 0.001,
      why: "1(0 − 24) − 2(0 − 20) + 3(0 − 5) = −24 + 40 − 15 = 1." },
    { id: "s2t02-L2-2", level: 2, type: "mcq", marks: 1, q: "The inverse of [[2, 1], [5, 3]] is", options: ["[[3, −1], [−5, 2]]", "[[2, −1], [−5, 3]]", "[[3, 1], [5, 2]]", "[[−3, 1], [5, −2]]"], answer: 0,
      why: "det = 6 − 5 = 1, so the inverse is [[d, −b], [−c, a]] = [[3, −1], [−5, 2]]." },
    { id: "s2t02-L2-3", level: 2, type: "nat", marks: 1, q: "det A = 4. det(A⁻¹) = ______.", answer: 0.25, tol: 0.001,
      why: "det(A⁻¹) = 1/det A." },
    { id: "s2t02-L2-4", level: 2, type: "mcq", marks: 1, q: "(AB)ᵀ equals", options: ["AᵀBᵀ", "BᵀAᵀ", "(BA)ᵀ", "AᵀB"], answer: 1,
      why: "The transpose of a product reverses the order." },
    { id: "s2t02-L2-5", level: 2, type: "nat", marks: 1, q: "The determinant of [[cos θ, sin θ], [sin θ, −cos θ]] is ______.", answer: -1, tol: 0.001,
      why: "−cos²θ − sin²θ = −1 for every θ: this is a reflection matrix (orthogonal with det −1)." },
    { id: "s2t02-L2-6", level: 2, type: "mcq", marks: 1, q: "The eigenvalues of an idempotent matrix can only be", options: ["0 or 1", "±1", "0 or −1", "any real number"], answer: 0,
      why: "P² = P ⇒ λ² = λ ⇒ λ ∈ {0, 1}." },
    { id: "s2t02-L2-7", level: 2, type: "nat", marks: 1, q: "M = diag(A, B) is block diagonal with det A = 3 and det B = −2. det M = ______.", answer: -6, tol: 0.001,
      why: "Block diagonal: product of the blocks' determinants." },
    { id: "s2t02-L2-8", level: 2, type: "msq", marks: 2, q: "Q is an orthogonal matrix. Which statements are TRUE?", options: ["Q⁻¹ = Qᵀ", "‖Qx‖ = 2‖x‖ for every x", "det Q = 1", "The rows of Q need not be orthonormal"], answer: [0],
      why: "Q preserves lengths exactly (‖Qx‖ = ‖x‖); det Q = ±1, and a reflection such as [[0,1],[1,0]] has det −1; QQᵀ = I too, so the rows are orthonormal as well." },

    // ---------- Level 3 (8) ----------
    { id: "s2t02-L3-1", level: 3, type: "nat", marks: 2, q: "det [[1, 1, 1], [1, 2, 3], [1, 4, 9]] = ______.", answer: 2, tol: 0.001,
      why: "1(18 − 12) − 1(9 − 3) + 1(4 − 2) = 6 − 6 + 2 = 2 (Vandermonde: (2−1)(3−1)(3−2) = 2)." },
    { id: "s2t02-L3-2", level: 3, type: "mcq", marks: 2, q: "A 3 × 3 matrix with rows r₁, r₂, r₃ has determinant 6. The matrix with rows r₂, r₁, 3r₃ has determinant", options: ["18", "−18", "6", "−6"], answer: 1,
      why: "The swap gives −6, and scaling one row by 3 multiplies by 3: −18." },
    { id: "s2t02-L3-3", level: 3, type: "nat", marks: 1, q: "P is the projection matrix onto the line through (2, 1) in R². trace(P) = ______.", answer: 1, tol: 0.001,
      why: "P = aaᵀ/(aᵀa) = (1/5)[[4,2],[2,1]]; trace = 5/5 = 1 = rank." },
    { id: "s2t02-L3-4", level: 3, type: "mcq", marks: 1, q: "P is the projection matrix onto a 2-dimensional subspace of R⁴. det(P) equals", options: ["0", "1", "2", "4"], answer: 0,
      why: "P has eigenvalues 1, 1, 0, 0, so det = 0 (and trace = 2)." },
    { id: "s2t02-L3-5", level: 3, type: "nat", marks: 2, q: "P = [[0.9, 0.3], [0.3, 0.1]]. The rank of I − P is ______.", answer: 1, tol: 0.001,
      why: "P = aaᵀ/(aᵀa) for a = (3, 1): a rank-1 projection (trace 1, P² = P), so I − P = [[0.1, −0.3],[−0.3, 0.9]] is the rank-1 projection onto the orthogonal line through (1, −3)." },
    { id: "s2t02-L3-6", level: 3, type: "mcq", marks: 1, q: "A and B are 3 × 3 with det A = 2 and det B = −3. det(A²B) equals", options: ["−12", "−6", "12", "36"], answer: 0,
      why: "(det A)² · det B = 4 × (−3) = −12." },
    { id: "s2t02-L3-7", level: 3, type: "nat", marks: 2, q: "det [[1, 2, 7], [3, 4, 8], [0, 0, 5]] = ______.", answer: -10, tol: 0.001,
      why: "Block upper triangular with blocks [[1,2],[3,4]] (det −2) and [5]: det = (−2)(5) = −10; the entries 7 and 8 play no role." },
    { id: "s2t02-L3-8", level: 3, type: "msq", marks: 2, q: "P is a projection matrix (symmetric and idempotent). Which are TRUE?", options: ["I − P is also a projection matrix", "P(I − P) = P", "rank(P) = trace(P)", "P is invertible whenever P ≠ 0"], answer: [0, 2],
      why: "I − P is symmetric and (I−P)² = I − 2P + P² = I − P. P(I−P) = P − P² = 0, not P. A projection other than I has eigenvalue 0, hence is singular." },

    // ---------- Level 4 (8) ----------
    { id: "s2t02-L4-1", level: 4, type: "nat", marks: 1, q: "A is 2 × 2 with det A = 3. det(AᵀA) = ______.", answer: 9, tol: 0.001,
      why: "det(Aᵀ) det(A) = 3 × 3 = 9." },
    { id: "s2t02-L4-2", level: 4, type: "mcq", marks: 1, q: "A is nilpotent (Aᵏ = 0 for some k). Then det A equals", options: ["0", "1", "−1", "k"], answer: 0,
      why: "(det A)ᵏ = det(Aᵏ) = 0 ⇒ det A = 0. All eigenvalues of a nilpotent matrix are 0." },
    { id: "s2t02-L4-3", level: 4, type: "nat", marks: 1, q: "Q is orthogonal and x is a vector with ‖x‖ = 5. ‖Qx‖ = ______.", answer: 5, tol: 0.001,
      why: "‖Qx‖² = xᵀQᵀQx = xᵀx = ‖x‖²." },
    { id: "s2t02-L4-4", level: 4, type: "mcq", marks: 1, q: "A has linearly independent columns. The projection matrix onto the column space of A is", options: ["A(AᵀA)⁻¹Aᵀ", "AAᵀ", "(AᵀA)⁻¹", "Aᵀ(AAᵀ)⁻¹A"], answer: 0,
      why: "It is symmetric, idempotent, and leaves every column of A fixed: PA = A." },
    { id: "s2t02-L4-5", level: 4, type: "nat", marks: 2, q: "A = [[1, 1], [0, 1]]. det(A¹⁰) = ______.", answer: 1, tol: 0.001,
      why: "det A = 1, so det(A¹⁰) = 1¹⁰ = 1 (A¹⁰ = [[1,10],[0,1]])." },
    { id: "s2t02-L4-6", level: 4, type: "mcq", marks: 2, q: "M = [[A, 0], [C, D]] with A (2 × 2) and D (3 × 3) invertible. The (2,1) block of M⁻¹ is", options: ["−D⁻¹ C A⁻¹", "−A⁻¹ C D⁻¹", "D⁻¹ C A⁻¹", "0"], answer: 0,
      why: "Multiplying M by the candidate inverse gives the (2,1) block C A⁻¹ + D(−D⁻¹CA⁻¹) = 0, as required." },
    { id: "s2t02-L4-7", level: 4, type: "nat", marks: 2, q: "P is the projection matrix onto the orthogonal complement of the vector (1, 1, 1, 1) in R⁴. rank(P) = ______.", answer: 3, tol: 0.001,
      why: "The complement of a line in R⁴ is 3-dimensional; P = I − aaᵀ/4 has trace 4 − 1 = 3." },
    { id: "s2t02-L4-8", level: 4, type: "msq", marks: 2, q: "Which classes of matrices necessarily have determinant +1 or −1?", options: ["Orthogonal matrices", "Idempotent matrices", "Permutation matrices", "Symmetric matrices"], answer: [0, 2],
      why: "Permutation matrices are orthogonal. Idempotent matrices other than I have det 0; symmetric matrices can have any determinant." },

    // ---------- Level 5 boss (9) ----------
    { id: "s2t02-L5-1", level: 5, type: "mcq", marks: 1, q: "det of the 3 × 3 permutation matrix [[0, 0, 1], [0, 1, 0], [1, 0, 0]] equals", options: ["−1", "1", "0", "3"], answer: 0,
      why: "It is the identity with rows 1 and 3 swapped: one transposition, so det = −1 (orthogonal matrix with det −1)." },
    { id: "s2t02-L5-2", level: 5, type: "nat", marks: 1, q: "A is 4 × 4 with det A = 3. det(−A) = ______.", answer: 3, tol: 0.001,
      why: "det(−A) = (−1)⁴ det A = 3; for even n the sign does not change." },
    { id: "s2t02-L5-3", level: 5, type: "nat", marks: 2, q: "det [[2, 0, 1], [1, 3, 2], [1, 1, 1]] = ______.", answer: 0, tol: 0.001,
      why: "2(3 − 2) − 0 + 1(1 − 3) = 2 − 2 = 0. The rows are dependent: r₁ + r₂ = (3, 3, 3) = 3·r₃." },
    { id: "s2t02-L5-4", level: 5, type: "mcq", marks: 2, q: "P is the projection matrix onto the line through u = (4, 3). P·(1, 0)ᵀ equals", options: ["(0.64, 0.48)", "(0.8, 0.6)", "(4, 3)", "(0.16, 0.12)"], answer: 0,
      why: "P = uuᵀ/25 = (1/25)[[16,12],[12,9]]; first column = (16/25, 12/25)." },
    { id: "s2t02-L5-5", level: 5, type: "nat", marks: 2, q: "det [[2, 3, 4], [5, 6, 7], [8, 9, 10]] = ______.", answer: 0, tol: 0.001,
      why: "2(60 − 63) − 3(50 − 56) + 4(45 − 48) = −6 + 18 − 12 = 0 (row 3 = 2·row 2 − row 1)." },
    { id: "s2t02-L5-6", level: 5, type: "mcq", marks: 1, q: "A is idempotent and invertible. Then", options: ["A = I", "A = 0", "A is nilpotent", "A has eigenvalue 0"], answer: 0,
      why: "Multiply A² = A by A⁻¹: A = I." },
    { id: "s2t02-L5-7", level: 5, type: "nat", marks: 2, q: "Q is a 3 × 3 orthogonal matrix with det Q = −1. det(2Q) = ______.", answer: -8, tol: 0.001,
      why: "det(2Q) = 2³ det Q = −8." },
    { id: "s2t02-L5-8", level: 5, type: "msq", marks: 2, q: "A = [[0, 0], [0, 1]]. Which statements are TRUE?", options: ["A is idempotent", "A is a projection matrix", "A is orthogonal", "rank(A) = 2"], answer: [0, 1],
      why: "A² = A and Aᵀ = A, so it projects onto the y-axis; its first column is zero, so it is not orthogonal and its rank is 1." },
    { id: "s2t02-L5-9", level: 5, type: "nat", marks: 2, q: "det A = 6 and det B = 2 (both n × n). det(A B⁻¹) = ______.", answer: 3, tol: 0.001,
      why: "det A · det(B⁻¹) = 6 × (1/2) = 3." }
  ]
};

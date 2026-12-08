// Topic pack: s2t03 Systems of linear equations, Gaussian elimination, rank, nullity, LU decomposition  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s2t03"] = {
  id: "s2t03",
  title: "Systems of equations, Gaussian elimination, rank, nullity, LU decomposition",
  whyItMatters: "'How many solutions?' is the most repeated Linear Algebra question in GATE DA, and it is answered entirely by comparing two ranks. Elimination, LU and the cost of solving also feed numerical questions in regression and optimisation.",

  surveyQuestions: [
    "What single comparison decides whether Ax = b has no, one, or infinitely many solutions?",
    "How do I read the rank and the free variables off an echelon form?",
    "Why is Ax = 0 always consistent, and when does it have non-trivial solutions?",
    "What are L and U in A = LU, how are they produced, and how are they used to solve?",
    "How does the rank of a product or a sum relate to the ranks of the factors?"
  ],

  mindmap: {
    label: "Linear systems",
    children: [
      { label: "Rank", children: [
        { label: "= number of pivots in echelon form" },
        { label: "= dim column space = dim row space" },
        { label: "rank ≤ min(m, n)" },
        { label: "rank(AB) ≤ min(rank A, rank B)" },
        { label: "rank(AᵀA) = rank(A)" }
      ]},
      { label: "Consistency (Rouché–Capelli)", children: [
        { label: "consistent ⇔ rank A = rank [A|b]" },
        { label: "unique ⇔ rank = n (columns)" },
        { label: "infinite ⇔ consistent and rank < n" },
        { label: "none ⇔ rank [A|b] = rank A + 1" }
      ]},
      { label: "Homogeneous Ax = 0", children: [
        { label: "always has x = 0" },
        { label: "non-trivial ⇔ rank < n ⇔ det = 0 (square)" },
        { label: "solution space = N(A), dim n − rank" },
        { label: "m < n ⇒ non-trivial solutions exist" }
      ]},
      { label: "Gaussian elimination", children: [
        { label: "row ops: swap, scale, add multiple" },
        { label: "echelon form → back substitution" },
        { label: "free variables = n − rank" },
        { label: "cost ≈ n³/3 multiplications; back-sub n²/2" },
        { label: "row ops keep row space, rank, null space; NOT column space" }
      ]},
      { label: "LU decomposition", children: [
        { label: "A = LU, L unit lower, U upper" },
        { label: "L stores the multipliers" },
        { label: "solve Ly = b, then Ux = y" },
        { label: "det A = Π u_ii" },
        { label: "needs non-zero pivots (else PA = LU)" }
      ]},
      { label: "Square systems", children: [
        { label: "unique solution ⇔ det ≠ 0 ⇔ invertible" },
        { label: "Cramer: x_i = det(A_i)/det(A)" },
        { label: "two solutions ⇒ infinitely many (x₁ − x₂ ∈ N(A))" }
      ]}
    ]
  },

  notes: [
    { cue: "Rank", items: [
      { t: "def", x: "rank(A) = number of pivots after elimination = dimension of the column space = dimension of the row space. It never exceeds min(m, n). Row operations preserve the row space and the null space, hence the rank, but in general they change the column space." },
      { t: "formula", x: "rank(AB) ≤ min(rank A, rank B); rank(A + B) ≤ rank A + rank B (not equality); rank(AᵀA) = rank(AAᵀ) = rank(A); a non-zero outer product uvᵀ has rank 1." },
      { t: "example", x: "[[2,4,6],[1,2,3],[3,6,9]] has rank 1 (every row is a multiple of (1,2,3)). [[1,0,1],[0,1,1],[1,1,2]] has rank 2 (row 3 = row 1 + row 2)." }
    ]},
    { cue: "How many solutions?", items: [
      { t: "formula", x: "Form the augmented matrix [A | b] and compare ranks. rank A < rank [A|b]: NO solution (an equation 0 = c appears). rank A = rank [A|b] = n: UNIQUE solution. rank A = rank [A|b] < n: INFINITELY many, with n − rank free parameters." },
      { t: "example", x: "x + 3y = 2, 2x + 6y = 4: rank A = rank [A|b] = 1 < 2 ⇒ infinitely many. x + 3y = 2, 2x + 6y = 5: rank A = 1, rank [A|b] = 2 ⇒ none. x + 3y = 2, 2x + ky = 5 has a unique solution iff k ≠ 6." },
      { t: "trap", x: "A square system with det A = 0 has either no solution or infinitely many, never exactly one. If x₁ and x₂ are two different solutions of Ax = b, then x₁ − x₂ ∈ N(A) and every x₁ + t(x₁ − x₂) is also a solution." },
      { t: "formula", x: "If A is m × n with rank m (full row rank), Ax = b is consistent for EVERY b; if rank n (full column rank), any solution is unique." }
    ]},
    { cue: "Homogeneous systems", items: [
      { t: "def", x: "Ax = 0 is always consistent (x = 0). Non-trivial solutions exist iff rank(A) < n, i.e. iff the columns are dependent; for square A, iff det A = 0. The solution set is the null space, a subspace of dimension n − rank. With fewer equations than unknowns (m < n), rank ≤ m < n, so non-trivial solutions always exist." },
      { t: "trap", x: "m > n does NOT force only the trivial solution: a tall matrix can still have dependent columns." }
    ]},
    { cue: "Gaussian elimination", items: [
      { t: "def", x: "Use the three row operations to reach row echelon form (zeros below each pivot), then back-substitute. Reduced row echelon form (RREF) additionally has pivots equal to 1 with zeros above them. The pivot columns are the independent columns; the other columns correspond to free variables." },
      { t: "example", x: "Solve x + y + z = 2, 2x + 3y + z = 5, x − y + 2z = −1. Eliminate: r₂ − 2r₁ → y − z = 1; r₃ − r₁ → −2y + z = −3; then r₃ + 2r₂ → −z = −1 ⇒ z = 1, y = 2, x = −1." },
      { t: "formula", x: "Cost for an n × n system: about n³/3 multiplications for elimination (forward phase), about n²/2 for each back substitution. Solving for many right-hand sides with the same A reuses the factorisation; this is the point of LU." }
    ]},
    { cue: "LU decomposition", items: [
      { t: "def", x: "A = LU with L unit lower triangular (1's on the diagonal, the elimination multipliers below) and U upper triangular (the echelon form). It exists without row exchanges iff every pivot encountered is non-zero; otherwise PA = LU with a permutation P." },
      { t: "formula", x: "To solve Ax = b: forward-substitute Ly = b, then back-substitute Ux = y. det A = det L · det U = product of the pivots u_ii (with a sign flip per row exchange)." },
      { t: "example", x: "A = [[2, 4],[1, 5]]: multiplier l₂₁ = 1/2, U = [[2, 4],[0, 3]], L = [[1, 0],[0.5, 1]], det A = 2 × 3 = 6. A = [[0, 1],[1, 1]] has a zero first pivot: swap rows first." },
      { t: "example", x: "L = [[1,0,0],[1,1,0],[2,1,1]], U = [[2,1,1],[0,1,2],[0,0,4]], b = (2, 3, 9). Ly = b: y₁ = 2, y₂ = 1, y₃ = 9 − 4 − 1 = 4. Ux = y: x₃ = 1, x₂ = 1 − 2 = −1, x₁ = (2 + 1 − 1)/2 = 1." }
    ]},
    { cue: "Square systems and Cramer", items: [
      { t: "formula", x: "For n × n A: unique solution for every b ⇔ det A ≠ 0 ⇔ rank n ⇔ nullity 0 ⇔ A invertible, with x = A⁻¹b. Cramer's rule: x_i = det(A_i)/det(A), where A_i replaces column i of A by b. Practical only for tiny systems." },
      { t: "example", x: "3x + y = 5, x + 2y = 5: det A = 5; det A₁ = det [[5,1],[5,2]] = 5 ⇒ x = 1; det A₂ = det [[3,5],[1,5]] = 10 ⇒ y = 2." }
    ]}
  ],

  summary: "Rank = number of pivots = dim of column (and row) space, at most min(m, n); rank(AB) ≤ min of ranks; rank(AᵀA) = rank A; row operations preserve rank, row space and null space but not column space. Ax = b: compare rank A with rank [A|b]: smaller ⇒ no solution; equal and = n ⇒ unique; equal and < n ⇒ infinitely many with n − rank free variables. Ax = 0 always has 0; non-trivial solutions iff rank < n (det = 0 for square), and always if m < n. Elimination costs ~n³/3; LU stores the multipliers in a unit lower L with U the echelon form, solves Ly = b then Ux = y, and gives det A as the product of pivots; a zero pivot forces a row exchange. Square: unique solution ⇔ det ≠ 0; Cramer x_i = det(A_i)/det A.",

  examples: [
    { q: "For which values of k does the system x + 2y = 4, 3x + ky = 12 have (i) a unique solution, (ii) infinitely many, (iii) none?",
      a: "det A = k − 6. If k ≠ 6: unique. If k = 6 the second equation is 3 × the first (3x + 6y = 12), so rank A = rank [A|b] = 1: infinitely many. 'None' never happens here because the right-hand sides are proportional too." },
    { q: "Find the LU decomposition of A = [[3, 1], [6, 5]] and use it to compute det A.",
      a: "Multiplier l₂₁ = 6/3 = 2. Row 2 − 2·row 1 = (0, 3). So L = [[1, 0],[2, 1]], U = [[3, 1],[0, 3]] and det A = 3 × 3 = 9 (check: 15 − 6 = 9)." },
    { q: "A is 3 × 5 of rank 3. Describe the solution set of Ax = b.",
      a: "rank = m = 3, so rank [A|b] = 3 as well for every b: always consistent. rank < n = 5, so there are 5 − 3 = 2 free variables: the solutions form a 2-dimensional affine set (a translate of the 2-dimensional null space)." }
  ],

  videos: [
    { title: "MIT 18.06 (Strang) — Lectures 1–4 and 7–8: geometry of linear equations, elimination, A = LU, solving Ax = 0 and Ax = b, rank and the number of solutions", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures", note: "Lecture 8 ('Solving Ax = b: row reduced form R') is the complete answer to the how-many-solutions question." },
    { title: "3Blue1Brown, Essence of Linear Algebra — Chapter 7 (inverse matrices, column space and null space)", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", note: "Why rank deficiency means losing solutions or gaining a null space." },
    { title: "GO Classes free Linear Algebra for GATE DA (playlist index)", url: "https://www.goclasses.in/blog/list-of-free-cse-da-playlists-on-go-classes-youtube-channel", note: "PYQ-style rank and consistency problems." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'systems of linear equations, Gaussian elimination, LU decomposition'." }
  ],

  flashcards: [
    { f: "rank(A) = ?", b: "number of pivots = dim C(A) = dim row space ≤ min(m, n)" },
    { f: "Consistency condition for Ax = b", b: "rank A = rank [A | b]" },
    { f: "Unique solution ⇔", b: "consistent and rank = n (number of unknowns)" },
    { f: "Infinitely many solutions ⇔", b: "consistent and rank < n; free variables = n − rank" },
    { f: "No solution ⇔", b: "rank [A | b] = rank A + 1 (a row 0 = c ≠ 0 appears)" },
    { f: "Ax = 0 has non-trivial solutions iff…", b: "rank < n (det = 0 for square A); always when m < n" },
    { f: "Row operations preserve…", b: "rank, row space, null space — not (in general) the column space" },
    { f: "rank(AB) ≤ ?", b: "min(rank A, rank B)" },
    { f: "rank(AᵀA) = ?", b: "rank A" },
    { f: "rank(A + B) vs ranks", b: "≤ rank A + rank B (not equal in general)" },
    { f: "Cost of Gaussian elimination on n × n", b: "≈ n³/3 multiplications; back substitution ≈ n²/2" },
    { f: "A = LU: what are L and U?", b: "L unit lower triangular (multipliers), U upper triangular (echelon form)" },
    { f: "Solve Ax = b with LU", b: "Ly = b (forward), then Ux = y (back)" },
    { f: "det A from LU", b: "product of the pivots u_ii (sign flips per row exchange)" },
    { f: "When does LU need pivoting?", b: "when a zero pivot appears; then PA = LU" },
    { f: "Square A: unique solution for every b ⇔", b: "det A ≠ 0 ⇔ invertible ⇔ nullity 0" },
    { f: "Cramer's rule", b: "x_i = det(A_i)/det(A), A_i = A with column i replaced by b" },
    { f: "Two different solutions of Ax = b ⇒", b: "infinitely many; x₁ − x₂ ∈ N(A)" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s2t03-L1-1", level: 1, type: "mcq", marks: 1, q: "The system Ax = b is consistent if and only if", options: ["rank(A) = rank([A | b])", "det A ≠ 0", "A is square", "b is in the null space of A"], answer: 0,
      why: "b must lie in the column space of A, which is exactly the rank condition." },
    { id: "s2t03-L1-2", level: 1, type: "nat", marks: 1, q: "The rank of [[1, 2], [2, 4]] is ______.", answer: 1, tol: 0.001,
      why: "Row 2 = 2 × row 1." },
    { id: "s2t03-L1-3", level: 1, type: "mcq", marks: 1, q: "The homogeneous system Ax = 0 always has", options: ["the trivial solution x = 0", "exactly one non-zero solution", "no solution", "infinitely many solutions"], answer: 0,
      why: "A·0 = 0 for every A; whether other solutions exist depends on the rank." },
    { id: "s2t03-L1-4", level: 1, type: "nat", marks: 1, q: "A consistent system has 4 equations in 7 unknowns and the coefficient matrix has rank 3. The number of free variables is ______.", answer: 4, tol: 0.001,
      why: "n − rank = 7 − 3 = 4 (one of the four equations is redundant)." },
    { id: "s2t03-L1-5", level: 1, type: "mcq", marks: 1, q: "In the LU decomposition A = LU,", options: ["L is unit lower triangular and U is upper triangular", "L is upper triangular and U is lower triangular", "L and U are both diagonal", "L is orthogonal and U is triangular"], answer: 0,
      why: "L holds the elimination multipliers below a unit diagonal; U is the echelon form." },
    { id: "s2t03-L1-6", level: 1, type: "mcq", marks: 1, q: "A square system Ax = b has a unique solution if and only if", options: ["det A ≠ 0", "b ≠ 0", "A is symmetric", "A has a zero row"], answer: 0,
      why: "Non-zero determinant ⇔ invertible ⇔ x = A⁻¹b is the only solution." },
    { id: "s2t03-L1-7", level: 1, type: "nat", marks: 1, q: "A 4 × 4 matrix has rank 4. Its nullity is ______.", answer: 0, tol: 0.001,
      why: "Rank–nullity: 4 − 4 = 0." },

    // ---------- Level 2 (8) ----------
    { id: "s2t03-L2-1", level: 2, type: "mcq", marks: 1, q: "The system x + y = 3, 2x + 2y = 6 has", options: ["infinitely many solutions", "exactly one solution", "no solution", "exactly two solutions"], answer: 0,
      why: "The second equation is twice the first: rank A = rank [A|b] = 1 < 2." },
    { id: "s2t03-L2-2", level: 2, type: "mcq", marks: 1, q: "The system x + y = 3, 2x + 2y = 7 has", options: ["no solution", "exactly one solution", "infinitely many solutions", "the solution x = y = 1.5"], answer: 0,
      why: "Subtracting twice the first equation from the second gives 0 = 1: rank [A|b] = 2 > rank A = 1." },
    { id: "s2t03-L2-3", level: 2, type: "nat", marks: 1, q: "The rank of [[1, 3, 5], [2, 6, 10], [−1, −3, −5]] is ______.", answer: 1, tol: 0.001,
      why: "Rows 2 and 3 are 2× and −1× row 1." },
    { id: "s2t03-L2-4", level: 2, type: "nat", marks: 1, q: "Solve by back substitution: x + y + z = 6, y + z = 3, z = 1. The value of x is ______.", answer: 3, tol: 0.001,
      why: "z = 1 ⇒ y = 2 ⇒ x = 6 − 3 = 3." },
    { id: "s2t03-L2-5", level: 2, type: "mcq", marks: 1, q: "Elementary row operations on A do NOT change its", options: ["rank", "column space", "eigenvalues", "determinant"], answer: 0,
      why: "Rank (and row space, null space) are invariant; the column space, eigenvalues and determinant can all change." },
    { id: "s2t03-L2-6", level: 2, type: "nat", marks: 1, q: "A = [[2, 1], [4, 3]] = LU with L unit lower triangular. The entry U₂₂ is ______.", answer: 1, tol: 0.001,
      why: "Multiplier 4/2 = 2; row 2 − 2·row 1 = (0, 1)." },
    { id: "s2t03-L2-7", level: 2, type: "mcq", marks: 1, q: "For matrices A and B for which AB is defined, rank(AB) is", options: ["≤ min(rank A, rank B)", "= rank A · rank B", "≥ max(rank A, rank B)", "= rank A + rank B"], answer: 0,
      why: "The columns of AB lie in C(A) and its rows lie in the row space of B." },
    { id: "s2t03-L2-8", level: 2, type: "msq", marks: 2, q: "A is m × n. For the homogeneous system Ax = 0, which statements are TRUE?", options: ["It is always consistent", "It has a non-trivial solution iff rank(A) < n", "If m < n, only the trivial solution exists", "If m > n, only the trivial solution exists"], answer: [0, 1],
      why: "m < n forces rank ≤ m < n, so non-trivial solutions EXIST. A tall matrix (m > n) can still have dependent columns (e.g. [[1,1],[1,1],[1,1]]), so 'm > n ⇒ only the trivial solution' is false too." },

    // ---------- Level 3 (8) ----------
    { id: "s2t03-L3-1", level: 3, type: "nat", marks: 2, q: "The system x + 2y + 3z = 1, 2x + 4y + 6z = 2, x + y + z = 1 is consistent. The number of free variables in its solution set is ______.", answer: 1, tol: 0.001,
      why: "Equation 2 is twice equation 1; equations 1 and 3 are independent: rank 2, so 3 − 2 = 1 free variable." },
    { id: "s2t03-L3-2", level: 3, type: "mcq", marks: 2, q: "The system x + 2y = 3, 2x + ky = 6 has infinitely many solutions for", options: ["k = 4", "k = 2", "k = 6", "every k"], answer: 0,
      why: "With k = 4 the second equation is twice the first (rank 1, consistent). For k ≠ 4 the solution is unique." },
    { id: "s2t03-L3-3", level: 3, type: "nat", marks: 2, q: "The system x + 4y = 3, 3x + ky = 10 has NO solution for k = ______.", answer: 12, tol: 0.001,
      why: "k = 12 makes the left sides proportional (rank A = 1) but 10 ≠ 3 × 3, so rank [A|b] = 2." },
    { id: "s2t03-L3-4", level: 3, type: "nat", marks: 2, q: "A = [[1, 2], [3, 4]] = LU with L unit lower triangular. Using the pivots of U, det A = ______.", answer: -2, tol: 0.001,
      why: "Multiplier 3; row 2 − 3·row 1 = (0, −2). det A = 1 × (−2) = −2." },
    { id: "s2t03-L3-5", level: 3, type: "mcq", marks: 1, q: "Gaussian elimination on an n × n system needs approximately", options: ["n³/3 multiplications", "n² multiplications", "n³ multiplications", "n log n multiplications"], answer: 0,
      why: "Σ (n − k)² over the pivots ≈ n³/3; back substitution is only O(n²)." },
    { id: "s2t03-L3-6", level: 3, type: "nat", marks: 2, q: "The rank of [[1, 2, 1], [2, 5, 3], [3, 7, 4]] is ______.", answer: 2, tol: 0.001,
      why: "Row 3 = row 1 + row 2, and rows 1, 2 are independent." },
    { id: "s2t03-L3-7", level: 3, type: "mcq", marks: 1, q: "A is 3 × 3 with rank 2. For a given b, the system Ax = b has", options: ["either no solution or infinitely many", "exactly one solution", "exactly two solutions", "infinitely many solutions for every b"], answer: 0,
      why: "rank < n rules out uniqueness; consistency depends on whether b ∈ C(A)." },
    { id: "s2t03-L3-8", level: 3, type: "msq", marks: 2, q: "A is a 4 × 4 matrix of rank 4. Which statements are TRUE?", options: ["Ax = b has a unique solution for every b", "det A ≠ 0", "The nullity of A is 4", "A must be symmetric"], answer: [0, 1],
      why: "Full rank ⇔ invertible, nullity 4 − 4 = 0; symmetry is unrelated." },

    // ---------- Level 4 (8) ----------
    { id: "s2t03-L4-1", level: 4, type: "nat", marks: 2, q: "Solve: 2x + y − z = 3, x − y + 2z = 1, x + y + z = 4. The value of y is ______.", answer: 2, tol: 0.001,
      why: "Add equations 1 and 2: 3x + z = 4. Add 2 and 3: 2x + 3z = 5 ⇒ from the first, z = 4 − 3x ⇒ 2x + 12 − 9x = 5 ⇒ x = 1, z = 1, then y = 4 − 1 − 1 = 2." },
    { id: "s2t03-L4-2", level: 4, type: "mcq", marks: 2, q: "A = [[1, 2, 1], [2, 4, 3], [3, 6, 4]]. The nullity of A is", options: ["1", "2", "0", "3"], answer: 0,
      why: "Elimination: r₂ − 2r₁ = (0,0,1), r₃ − 3r₁ = (0,0,1): rank 2, nullity 3 − 2 = 1." },
    { id: "s2t03-L4-3", level: 4, type: "nat", marks: 1, q: "A is a 5 × 3 matrix of rank 3. rank(AᵀA) = ______.", answer: 3, tol: 0.001,
      why: "rank(AᵀA) = rank(A) always (same null space)." },
    { id: "s2t03-L4-4", level: 4, type: "mcq", marks: 1, q: "LU decomposition without row exchanges fails when", options: ["a zero pivot appears during elimination (e.g. a₁₁ = 0)", "the matrix is not symmetric", "the matrix is not square", "det A ≠ 0"], answer: 0,
      why: "A zero pivot cannot be used to eliminate below it; a permutation PA = LU fixes it." },
    { id: "s2t03-L4-5", level: 4, type: "nat", marks: 1, q: "The number of solutions of the system x + y + z = 1, x + y + z = 2 is ______.", answer: 0, tol: 0.001,
      why: "Subtracting gives 0 = 1: inconsistent." },
    { id: "s2t03-L4-6", level: 4, type: "mcq", marks: 2, q: "x₁ and x₂ are two DIFFERENT solutions of Ax = b. Then", options: ["x₁ − x₂ ∈ N(A) and the system has infinitely many solutions", "A must be the zero matrix", "b must be 0", "the system has exactly two solutions"], answer: 0,
      why: "A(x₁ − x₂) = b − b = 0, and x₁ + t(x₁ − x₂) solves the system for every t." },
    { id: "s2t03-L4-7", level: 4, type: "nat", marks: 2, q: "L = [[1, 0, 0], [2, 1, 0], [1, 3, 1]] and U = [[1, 1, 2], [0, 2, 1], [0, 0, 3]]. Solve LUx = b for b = (1, 4, 8). The value of x₁ is ______. (1 decimal place)", answer: -0.5, tol: 0.01,
      why: "Ly = b: y = (1, 2, 1). Ux = y: x₃ = 1/3, x₂ = (2 − 1/3)/2 = 5/6, x₁ = 1 − 5/6 − 2/3 = −1/2." },
    { id: "s2t03-L4-8", level: 4, type: "msq", marks: 2, q: "A is m × n with rank r. Which statements are TRUE?", options: ["r ≤ min(m, n)", "dim N(A) = n − r", "rank(A) = rank(Aᵀ)", "rank(A + B) = rank(A) + rank(B) for every B of the same size"], answer: [0, 1, 2],
      why: "rank(A + B) ≤ rank A + rank B, with equality only in special cases (B = −A gives rank 0)." },

    // ---------- Level 5 boss (9) ----------
    { id: "s2t03-L5-1", level: 5, type: "mcq", marks: 1, q: "A matrix in row echelon form is [[1, 2, 0], [0, 0, 1], [0, 0, 0]]. Its rank is", options: ["2", "3", "1", "0"], answer: 0,
      why: "Two non-zero pivot rows." },
    { id: "s2t03-L5-2", level: 5, type: "nat", marks: 1, q: "A homogeneous system in 5 unknowns has coefficient matrix of rank 2. The dimension of its solution space is ______.", answer: 3, tol: 0.001,
      why: "nullity = 5 − 2 = 3." },
    { id: "s2t03-L5-3", level: 5, type: "nat", marks: 2, q: "For the system x + y + z = 3, x + 2y + 3z = 6, x + 3y + 5z = 9, the rank of the augmented matrix [A | b] is ______.", answer: 2, tol: 0.001,
      why: "Row 3 = 2·row 2 − row 1 (including the right-hand side), so the augmented matrix has rank 2 and the system is consistent with one free variable." },
    { id: "s2t03-L5-4", level: 5, type: "mcq", marks: 2, q: "The system x + y = 1, x + ky = 1 has a unique solution if and only if", options: ["k ≠ 1", "k = 1", "k ≠ 0", "k = 0"], answer: 0,
      why: "det = k − 1. For k = 1 the equations coincide (infinitely many solutions)." },
    { id: "s2t03-L5-5", level: 5, type: "nat", marks: 2, q: "A = [[2, 1, 1], [4, 3, 3], [2, 3, 5]] = LU with L unit lower triangular (no row exchanges). The entry U₃₃ is ______.", answer: 2, tol: 0.001,
      why: "l₂₁ = 2, l₃₁ = 1: row 2 → (0, 1, 1), row 3 → (0, 2, 4). Then l₃₂ = 2: row 3 − 2·(0, 1, 1) = (0, 0, 2). U = [[2,1,1],[0,1,1],[0,0,2]], so U₃₃ = 2 (and det A = 4)." },
    { id: "s2t03-L5-6", level: 5, type: "mcq", marks: 1, q: "For non-zero vectors u ∈ Rᵐ and v ∈ Rⁿ, the rank of the m × n matrix uvᵀ is", options: ["1", "min(m, n)", "m", "mn"], answer: 0,
      why: "Every column is a multiple of u." },
    { id: "s2t03-L5-7", level: 5, type: "nat", marks: 2, q: "The number of pivots in the reduced row echelon form of [[1, 2, 3, 4], [2, 4, 6, 8], [1, 1, 1, 1]] is ______.", answer: 2, tol: 0.001,
      why: "Row 2 = 2·row 1; rows 1 and 3 are independent: rank 2." },
    { id: "s2t03-L5-8", level: 5, type: "msq", marks: 2, q: "A is 4 × 6 with rank 4. For the system Ax = b, which statements are TRUE?", options: ["It is inconsistent for some b ∈ R⁴", "Its solution is unique", "Its solution set is a 2-dimensional affine set", "dim N(A) = 2"], answer: [2, 3],
      why: "rank = m = 4 ⇒ C(A) = R⁴, so it is consistent for EVERY b. rank < n = 6 ⇒ 2 free variables, so no uniqueness." },
    { id: "s2t03-L5-9", level: 5, type: "nat", marks: 2, q: "Using Cramer's rule on 2x + 3y = 8, x − y = −1, the value of y is ______.", answer: 2, tol: 0.001,
      why: "det A = −2 − 3 = −5; det A_y = det [[2, 8], [1, −1]] = −2 − 8 = −10; y = −10/−5 = 2 (and x = 1)." }
  ]
};

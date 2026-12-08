// Topic pack: s2t01 Vector spaces, subspaces, linear independence, basis, dimension  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s2t01"] = {
  id: "s2t01",
  title: "Vector spaces, subspaces, linear independence, basis, dimension",
  whyItMatters: "Rank, null space and dimension counting are the language of the rest of Linear Algebra, of least squares and PCA in ML, and of 'how many solutions' questions. GATE asks these as quick 1-markers (is this a subspace? what is the dimension?) and as 2-mark rank/nullity computations.",

  surveyQuestions: [
    "What two closure tests decide whether a set is a subspace, and why must every subspace contain 0?",
    "What does linear independence mean in one sentence, and how do I test it with a determinant or a rank?",
    "What is a basis, and why do all bases of a space have the same size?",
    "What are the four fundamental subspaces of a matrix and their dimensions?",
    "How does dim(U + W) relate to dim(U ∩ W)?"
  ],

  mindmap: {
    label: "Vector spaces",
    children: [
      { label: "Subspace", children: [
        { label: "contains 0" },
        { label: "closed under + and scalar ×" },
        { label: "R³: {0}, lines, planes through 0, R³" },
        { label: "solutions of Ax = 0 (not Ax = b, b ≠ 0)" }
      ]},
      { label: "Span & independence", children: [
        { label: "span = all linear combinations" },
        { label: "independent ⇔ only trivial combination = 0" },
        { label: "square: independent ⇔ det ≠ 0" },
        { label: "rank of the set = max independent" },
        { label: "any set with 0, or > n vectors in Rⁿ, is dependent" }
      ]},
      { label: "Basis & dimension", children: [
        { label: "basis = independent + spanning" },
        { label: "dim = size of any basis" },
        { label: "Rⁿ: n;  P_n: n+1;  M_{m×n}: mn" },
        { label: "sym n×n: n(n+1)/2; skew: n(n−1)/2" },
        { label: "coordinates = unique coefficients" }
      ]},
      { label: "Four subspaces of A (m×n, rank r)", children: [
        { label: "column space C(A) ⊆ Rᵐ, dim r" },
        { label: "null space N(A) ⊆ Rⁿ, dim n − r" },
        { label: "row space C(Aᵀ) ⊆ Rⁿ, dim r" },
        { label: "left null N(Aᵀ) ⊆ Rᵐ, dim m − r" },
        { label: "row space ⊥ null space" }
      ]},
      { label: "Sums & intersections", children: [
        { label: "dim(U+W) = dim U + dim W − dim(U∩W)" },
        { label: "two planes in R³ meet in ≥ a line" }
      ]},
      { label: "Rank–nullity", children: [
        { label: "rank + nullity = n (columns)" },
        { label: "free variables = n − rank" }
      ]}
    ]
  },

  notes: [
    { cue: "Subspaces", items: [
      { t: "def", x: "A subspace of a vector space is a non-empty subset closed under addition and scalar multiplication. Because 0·v = 0, every subspace contains the zero vector: that is the fastest way to reject a candidate." },
      { t: "example", x: "{(x, y): x + y = 0} is a subspace (a line through the origin). {(x, y): x + y = 1} is not (no zero vector). {(x, y): xy = 0} is not: (1,0) and (0,1) are in it but their sum (1,1) is not. {x ≥ 0} fails scalar multiplication by −1." },
      { t: "formula", x: "The subspaces of R³ are exactly {0}, lines through 0, planes through 0 and R³. A plane like x + y + z = 0 is a subspace; z = 1 is not." },
      { t: "trap", x: "The solution set of Ax = 0 is always a subspace (the null space). The solution set of Ax = b with b ≠ 0 is never a subspace: it is a translate of N(A)." }
    ]},
    { cue: "Span and linear independence", items: [
      { t: "def", x: "span{v₁..v_k} is the set of all linear combinations. The vectors are linearly independent if c₁v₁ + … + c_kv_k = 0 forces every c_i = 0; equivalently no vector is a combination of the others." },
      { t: "formula", x: "Tests: put the vectors as columns (or rows) and compute the rank; independent iff rank = number of vectors. For n vectors in Rⁿ: independent iff det ≠ 0." },
      { t: "example", x: "(1,2) and (2,4) are dependent (one is twice the other). (1,1,0), (0,1,1), (1,0,1) have det 2 ≠ 0, so they are independent and form a basis of R³." },
      { t: "trap", x: "Any set containing the zero vector is dependent. Any n + 1 vectors in Rⁿ are dependent. If {u, v, w} is independent then so is {u, u+v, u+v+w} (triangular change of basis)." },
      { t: "example", x: "Functions: {1, x, x²} independent; {e^x, e^(2x)} independent; {sin²x, cos²x, 1} DEPENDENT because sin²x + cos²x − 1 = 0." }
    ]},
    { cue: "Basis, dimension, coordinates", items: [
      { t: "def", x: "A basis is a linearly independent spanning set; every basis of a space has the same number of vectors, the dimension. Any spanning set contains a basis; any independent set extends to a basis." },
      { t: "formula", x: "dim Rⁿ = n. Polynomials of degree ≤ n: n + 1. m × n matrices: mn. Symmetric n × n: n(n+1)/2. Skew-symmetric n × n: n(n−1)/2. Upper triangular n × n: n(n+1)/2." },
      { t: "formula", x: "Each constraint that is independent of the others removes one dimension: {p ∈ P₃ : p(0) = 0} has dimension 3; {x ∈ R⁴ : x₁ + x₂ + x₃ + x₄ = 0, x₁ = x₂} has dimension 2." },
      { t: "example", x: "Coordinates of a vector in a basis are the unique coefficients. (5, 3) in the basis {(1,1), (1,−1)}: a + b = 5, a − b = 3 ⇒ a = 4, b = 1." }
    ]},
    { cue: "Four fundamental subspaces", items: [
      { t: "formula", x: "For A (m × n) of rank r: column space C(A) ⊆ Rᵐ has dimension r; null space N(A) ⊆ Rⁿ has dimension n − r; row space C(Aᵀ) ⊆ Rⁿ has dimension r; left null space N(Aᵀ) ⊆ Rᵐ has dimension m − r." },
      { t: "formula", x: "Rank–nullity: rank(A) + nullity(A) = n (number of columns). Free variables in Ax = 0: n − r. Row space and null space are orthogonal complements in Rⁿ; column space and left null space in Rᵐ." },
      { t: "example", x: "A 5 × 7 matrix of rank 4: dim N(A) = 3, dim C(A) = 4, dim N(Aᵀ) = 1; its 5 rows cannot all be independent (rank 4 < 5)." },
      { t: "trap", x: "Rank never exceeds the smaller of m and n. 'Independent columns' means nullity 0, which needs m ≥ n; 'independent rows' needs m ≤ n." }
    ]},
    { cue: "Sums and intersections", items: [
      { t: "formula", x: "dim(U + W) = dim U + dim W − dim(U ∩ W). In R³, two distinct planes through the origin (dim 2 each) have dim(U+W) = 3, so dim(U∩W) = 1: they meet in a line." },
      { t: "example", x: "U = span{e₁, e₂}, W = span{e₂, e₃}: U ∩ W = span{e₂} (dim 1), U + W = R³ (dim 3). Two 3-dimensional subspaces of R⁴ intersect in at least a 2-dimensional subspace." },
      { t: "formula", x: "U = {x + y + z = 0} and W = span{(1,1,1)}: U ∩ W = {0} and U + W = R³, so R³ = U ⊕ W (W is the normal line of the plane U)." }
    ]}
  ],

  summary: "A subspace contains 0 and is closed under + and scalar ×; in R³ that means {0}, lines, planes through the origin, or R³. Independence = only the trivial combination gives 0; test with rank (= number of vectors) or det ≠ 0 for square sets; sets with 0, or more than n vectors in Rⁿ, are dependent. A basis is independent and spanning; dimension is its size (Rⁿ: n, P_n: n+1, M_{m×n}: mn, symmetric n×n: n(n+1)/2); each independent constraint removes one dimension. For A (m×n, rank r): C(A) and C(Aᵀ) have dim r, N(A) has n − r, N(Aᵀ) has m − r; rank + nullity = n. dim(U+W) = dim U + dim W − dim(U∩W).",

  examples: [
    { q: "For which k are (1, 2, k), (2, 1, 3), (3, 3, 6) linearly dependent?",
      a: "det [[1,2,k],[2,1,3],[3,3,6]] = 1(6 − 9) − 2(12 − 9) + k(6 − 3) = −3 − 6 + 3k = 3k − 9. Dependent iff det = 0 iff k = 3. (Check: (1,2,3) + (2,1,3) = (3,3,6).)" },
    { q: "A is 5 × 7 with rank 4. Give the dimensions of its four fundamental subspaces, and say whether its rows are independent.",
      a: "C(A): 4 (in R⁵). N(A): 7 − 4 = 3 (in R⁷). Row space: 4 (in R⁷). Left null space: 5 − 4 = 1 (in R⁵). Five rows with rank 4 are dependent." },
    { q: "Find the coordinates of (7, 1) in the basis {(1, 2), (3, 1)}.",
      a: "a(1,2) + b(3,1) = (7,1): a + 3b = 7 and 2a + b = 1. From the second, b = 1 − 2a; substituting: a + 3 − 6a = 7 ⇒ a = −0.8, b = 2.6." }
  ],

  videos: [
    { title: "3Blue1Brown, Essence of Linear Algebra — Chapters 1–3 (vectors, span, basis, linear transformations) and Chapter 16 (abstract vector spaces)", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", note: "Geometric intuition first; ~10 minutes per chapter. Chapter list also at https://3blue1brown.com/topics/linear-algebra" },
    { title: "MIT 18.06 (Gilbert Strang) video lectures — Lectures 5–10: vector spaces, column/null space, independence, basis, dimension, the four fundamental subspaces", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures", note: "Lecture 10 (four subspaces) is the one GATE questions come from." },
    { title: "GO Classes free Linear Algebra for GATE DA (playlist index)", url: "https://www.goclasses.in/blog/list-of-free-cse-da-playlists-on-go-classes-youtube-channel", note: "GATE-style problems on rank, basis and dimension." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'vector space, subspaces, linear dependence'." }
  ],

  flashcards: [
    { f: "Subspace test", b: "contains 0; closed under addition; closed under scalar multiplication" },
    { f: "Subspaces of R³", b: "{0}, lines through 0, planes through 0, R³" },
    { f: "Is the solution set of Ax = b (b ≠ 0) a subspace?", b: "No (no zero vector); Ax = 0's solution set is (the null space)" },
    { f: "Linear independence (definition)", b: "c₁v₁ + … + c_kv_k = 0 only when all c_i = 0" },
    { f: "Independence test for n vectors in Rⁿ", b: "det ≠ 0 (general: rank = number of vectors)" },
    { f: "Sets that are always dependent", b: "any set containing 0; any n+1 vectors in Rⁿ" },
    { f: "Basis = ?", b: "independent AND spanning; all bases have the same size (dimension)" },
    { f: "dim P_n (polynomials of degree ≤ n)", b: "n + 1" },
    { f: "dim of m×n matrices; symmetric n×n; skew-symmetric n×n", b: "mn; n(n+1)/2; n(n−1)/2" },
    { f: "dim C(A), dim N(A) for A m×n of rank r", b: "r and n − r" },
    { f: "dim C(Aᵀ), dim N(Aᵀ)", b: "r and m − r" },
    { f: "Rank–nullity", b: "rank + nullity = n (number of columns)" },
    { f: "Row space ⊥ ?", b: "null space (in Rⁿ); column space ⊥ left null space (in Rᵐ)" },
    { f: "dim(U + W) = ?", b: "dim U + dim W − dim(U ∩ W)" },
    { f: "Two planes through 0 in R³ meet in…", b: "at least a line (dim ≥ 1)" },
    { f: "Is {sin²x, cos²x, 1} independent?", b: "No: sin²x + cos²x − 1 = 0" },
    { f: "Each independent linear constraint on Rⁿ…", b: "removes one dimension" },
    { f: "Coordinates in a basis are…", b: "the unique coefficients expressing the vector in that basis" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s2t01-L1-1", level: 1, type: "mcq", marks: 1, q: "Which of the following is a subspace of R²?", options: ["{(x, y) : x = 3y}", "{(x, y) : x + y = 2}", "{(x, y) : x² = y}", "{(x, y) : y ≥ 0}"], answer: 0,
      why: "A line through the origin is closed under + and scalar ×. The others fail: x + y = 2 has no zero vector; x² = y is not closed under addition ((1,1) + (2,4) = (3,5) but 9 ≠ 5); y ≥ 0 is not closed under multiplication by −1." },
    { id: "s2t01-L1-2", level: 1, type: "mcq", marks: 1, q: "The vectors (3, −1) and (−6, 2) are", options: ["linearly independent", "linearly dependent", "orthogonal", "a basis of R²"], answer: 1,
      why: "(−6, 2) = −2·(3, −1): one is a multiple of the other." },
    { id: "s2t01-L1-3", level: 1, type: "nat", marks: 1, q: "The dimension of R⁵ is ______.", answer: 5, tol: 0.001,
      why: "The standard basis e₁, …, e₅ has 5 vectors." },
    { id: "s2t01-L1-4", level: 1, type: "mcq", marks: 1, q: "A basis of a vector space is a set of vectors that is", options: ["linearly independent and spans the space", "spanning but possibly dependent", "independent but possibly not spanning", "orthonormal"], answer: 0,
      why: "Both properties are required; orthonormality is a bonus, not a requirement." },
    { id: "s2t01-L1-5", level: 1, type: "mcq", marks: 1, q: "The maximum number of linearly independent vectors in R³ is", options: ["2", "3", "4", "unlimited"], answer: 1,
      why: "dim R³ = 3; any 4 vectors in R³ are dependent." },
    { id: "s2t01-L1-6", level: 1, type: "nat", marks: 1, q: "A is a 3 × 5 matrix of rank 2. The dimension of its null space is ______.", answer: 3, tol: 0.001,
      why: "Rank–nullity: 5 − 2 = 3." },
    { id: "s2t01-L1-7", level: 1, type: "mcq", marks: 1, q: "Every subspace must contain", options: ["the zero vector", "a vector of length 1", "at least two independent vectors", "the vector (1, 1, …, 1)"], answer: 0,
      why: "0·v = 0 and the subspace is closed under scalar multiplication." },

    // ---------- Level 2 (8) ----------
    { id: "s2t01-L2-1", level: 2, type: "nat", marks: 1, q: "The rank of the set {(1, 2, 0), (0, 1, 2), (2, 0, 1)} (the number of linearly independent vectors in it) is ______.", answer: 3, tol: 0.001,
      why: "det [[1,2,0],[0,1,2],[2,0,1]] = 1(1 − 0) − 2(0 − 4) + 0 = 9 ≠ 0, so all three are independent." },
    { id: "s2t01-L2-2", level: 2, type: "mcq", marks: 1, q: "The dimension of span{(1, 2, 3), (2, 4, 6), (1, 1, 1)} is", options: ["1", "2", "3", "0"], answer: 1,
      why: "(2,4,6) = 2(1,2,3), and (1,1,1) is not a multiple of (1,2,3): two independent vectors." },
    { id: "s2t01-L2-3", level: 2, type: "nat", marks: 1, q: "The dimension of the space of real polynomials of degree at most 3 is ______.", answer: 4, tol: 0.001,
      why: "Basis {1, x, x², x³}." },
    { id: "s2t01-L2-4", level: 2, type: "nat", marks: 1, q: "The dimension of the space of 3 × 3 real symmetric matrices is ______.", answer: 6, tol: 0.001,
      why: "n(n+1)/2 = 6 free entries (diagonal and one triangle)." },
    { id: "s2t01-L2-5", level: 2, type: "mcq", marks: 1, q: "Which of the following is NOT a subspace of R³?", options: ["A plane through the origin", "A line through the origin", "The unit sphere x² + y² + z² = 1", "R³ itself"], answer: 2,
      why: "The sphere contains no zero vector and is not closed under scaling." },
    { id: "s2t01-L2-6", level: 2, type: "nat", marks: 1, q: "A is a 4 × 6 matrix whose null space has dimension 4. The rank of A is ______.", answer: 2, tol: 0.001,
      why: "rank = n − nullity = 6 − 4 = 2." },
    { id: "s2t01-L2-7", level: 2, type: "mcq", marks: 1, q: "If {u, v, w} is linearly independent, then {u − v, v − w, w} is", options: ["linearly independent", "linearly dependent", "independent only if u, v, w are orthogonal", "spanning only a 2-dimensional space"], answer: 0,
      why: "The change-of-basis matrix [[1,−1,0],[0,1,−1],[0,0,1]] is triangular with det 1 ≠ 0, so the new set is also a basis of the same span." },
    { id: "s2t01-L2-8", level: 2, type: "msq", marks: 2, q: "Which of the following sets are subspaces of R³?", options: ["{(x, y, z) : x = 2y}", "{(x, y, z) : z = 1}", "{(x, y, z) : x + y + z = 0}", "{(x, y, z) : x² = y²}"], answer: [0, 2],
      why: "A and C are planes through the origin. B misses 0. D is the union of the planes x = y and x = −y, which is not closed under addition: (1,1,0) + (1,−1,0) = (2,0,0) is not in it." },

    // ---------- Level 3 (8) ----------
    { id: "s2t01-L3-1", level: 3, type: "nat", marks: 2, q: "The vectors (1, 3, k), (2, 1, 4), (3, 4, 9) are linearly dependent for k = ______.", answer: 5, tol: 0.001,
      why: "det = 1(9 − 16) − 3(18 − 12) + k(8 − 3) = 5k − 25 = 0 ⇒ k = 5; indeed (1,3,5) + (2,1,4) = (3,4,9)." },
    { id: "s2t01-L3-2", level: 3, type: "mcq", marks: 1, q: "The dimension of {p ∈ P₄ : p(1) = 0} (polynomials of degree ≤ 4 that vanish at x = 1) is", options: ["4", "5", "3", "2"], answer: 0,
      why: "P₄ has dimension 5 and p(1) = 0 is one independent linear constraint: 5 − 1 = 4. (Basis: (x−1), (x−1)x, (x−1)x², (x−1)x³.)" },
    { id: "s2t01-L3-3", level: 3, type: "nat", marks: 1, q: "The dimension of the column space of A = [[1, 2, 3], [4, 5, 6], [7, 8, 9]] is ______.", answer: 2, tol: 0.001,
      why: "Row 3 = 2·row 2 − row 1, and rows 1, 2 are independent: rank 2 = dim C(A) (det A = 0)." },
    { id: "s2t01-L3-4", level: 3, type: "mcq", marks: 2, q: "The null space of [[1, 2], [2, 4]] is spanned by", options: ["(−2, 1)", "(1, 2)", "(2, 1)", "only the zero vector"], answer: 0,
      why: "x + 2y = 0 ⇒ (x, y) = t(−2, 1)." },
    { id: "s2t01-L3-5", level: 3, type: "nat", marks: 2, q: "U = span{(1,0,0), (0,1,0)} and W = span{(1,1,0), (0,0,1)}. dim(U ∩ W) = ______.", answer: 1, tol: 0.001,
      why: "A vector in W is s(1,1,0) + t(0,0,1); it lies in U (third coordinate 0) iff t = 0, so U ∩ W = span{(1,1,0)}." },
    { id: "s2t01-L3-6", level: 3, type: "mcq", marks: 1, q: "With the same U = span{(1,0,0), (0,1,0)} and W = span{(1,1,0), (0,0,1)}, dim(U + W) equals", options: ["4", "3", "2", "1"], answer: 1,
      why: "2 + 2 − 1 = 3: together they span R³." },
    { id: "s2t01-L3-7", level: 3, type: "nat", marks: 2, q: "In the basis {(1, 1), (1, −1)} of R², the vector (9, 1) has coordinates (a, b). a = ______.", answer: 5, tol: 0.001,
      why: "a + b = 9, a − b = 1 ⇒ a = 5, b = 4." },
    { id: "s2t01-L3-8", level: 3, type: "msq", marks: 2, q: "A is a 6 × 8 matrix of rank 5. Which statements are TRUE?", options: ["dim N(A) = 3", "dim C(A) = 5", "dim N(Aᵀ) = 2", "The 6 rows of A are linearly independent"], answer: [0, 1],
      why: "8 − 5 = 3; rank = 5; dim N(Aᵀ) = 6 − 5 = 1, not 2; six rows with rank 5 are dependent." },

    // ---------- Level 4 (8) ----------
    { id: "s2t01-L4-1", level: 4, type: "nat", marks: 1, q: "The number of vectors in any basis of the space of real 2 × 3 matrices is ______.", answer: 6, tol: 0.001,
      why: "dim = mn = 6 (one matrix unit per entry)." },
    { id: "s2t01-L4-2", level: 4, type: "mcq", marks: 2, q: "Which set of functions on R is linearly DEPENDENT?", options: ["{1, x, x²}", "{sin x, cos x, sin(x + π/4)}", "{eˣ, e²ˣ}", "{1, x, eˣ}"], answer: 1,
      why: "sin(x + π/4) = (sin x + cos x)/√2 is a combination of the other two, so the set is dependent. The other sets have no such relation." },
    { id: "s2t01-L4-3", level: 4, type: "nat", marks: 1, q: "A 4 × 4 matrix has nullity 1. The dimension of its left null space N(Aᵀ) is ______.", answer: 1, tol: 0.001,
      why: "rank = 3, so dim N(Aᵀ) = m − r = 4 − 3 = 1." },
    { id: "s2t01-L4-4", level: 4, type: "mcq", marks: 1, q: "S = {v₁, v₂, v₃, v₄, v₅} spans R³. Then", options: ["some 3 vectors of S form a basis of R³", "all 5 vectors are needed to span R³", "S is linearly independent", "S cannot span R³"], answer: 0,
      why: "Every spanning set contains a basis, and a basis of R³ has exactly 3 vectors." },
    { id: "s2t01-L4-5", level: 4, type: "nat", marks: 2, q: "The dimension of the subspace of R⁴ defined by x₁ − x₃ = 0 and x₂ + x₄ = 0 is ______.", answer: 2, tol: 0.001,
      why: "Two independent linear constraints on R⁴ leave 4 − 2 = 2 dimensions." },
    { id: "s2t01-L4-6", level: 4, type: "mcq", marks: 2, q: "span{(1, 1, 1), (1, 2, 3), (2, 3, 4)} is", options: ["a plane through the origin", "a line through the origin", "all of R³", "a single point"], answer: 0,
      why: "(2,3,4) = (1,1,1) + (1,2,3) and the first two are independent: dimension 2." },
    { id: "s2t01-L4-7", level: 4, type: "nat", marks: 2, q: "U and W are 5-dimensional subspaces of R⁷. The minimum possible value of dim(U ∩ W) is ______.", answer: 3, tol: 0.001,
      why: "dim(U ∩ W) = 5 + 5 − dim(U + W) ≥ 10 − 7 = 3." },
    { id: "s2t01-L4-8", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Any 4 vectors in R³ are linearly dependent", "Any 3 vectors in R³ form a basis", "A set containing the zero vector is linearly dependent", "If {u, v} is independent then {u + v, 2u + 2v} is independent"], answer: [0, 2],
      why: "Three vectors in R³ may be dependent (e.g. collinear). 2u + 2v = 2(u + v), so the last pair is dependent." },

    // ---------- Level 5 boss (9) ----------
    { id: "s2t01-L5-1", level: 5, type: "mcq", marks: 1, q: "The set of solutions of Ax = b with b ≠ 0 (assumed consistent) is", options: ["not a subspace, because it does not contain 0", "a subspace of dimension n − rank(A)", "a subspace only if A is square", "always a subspace"], answer: 0,
      why: "A·0 = 0 ≠ b, so 0 is not a solution; the set is a translate of N(A)." },
    { id: "s2t01-L5-2", level: 5, type: "nat", marks: 1, q: "The rank of [[1, 2], [3, 6], [2, 4]] is ______.", answer: 1, tol: 0.001,
      why: "Every row is a multiple of (1, 2)." },
    { id: "s2t01-L5-3", level: 5, type: "nat", marks: 2, q: "The vectors (1, k, 1), (k, 1, 1), (1, 1, k) are linearly dependent for exactly two values of k. The NEGATIVE one is k = ______.", answer: -2, tol: 0.001,
      why: "det = −(k − 1)²(k + 2), zero at k = 1 and k = −2." },
    { id: "s2t01-L5-4", level: 5, type: "mcq", marks: 2, q: "The dimension of the space of 3 × 3 real skew-symmetric matrices is", options: ["3", "6", "9", "0"], answer: 0,
      why: "Diagonal must be 0 and the lower triangle is determined by the upper: n(n−1)/2 = 3." },
    { id: "s2t01-L5-5", level: 5, type: "nat", marks: 2, q: "A is a 6 × 4 matrix with linearly independent columns. dim N(Aᵀ) = ______.", answer: 2, tol: 0.001,
      why: "rank = 4, so the left null space has dimension m − r = 6 − 4 = 2." },
    { id: "s2t01-L5-6", level: 5, type: "mcq", marks: 1, q: "The row space and the null space of an m × n matrix A are", options: ["orthogonal complements in Rⁿ", "orthogonal complements in Rᵐ", "the same subspace", "unrelated in general"], answer: 0,
      why: "Ax = 0 says x is orthogonal to every row; both live in Rⁿ and their dimensions add to n." },
    { id: "s2t01-L5-7", level: 5, type: "nat", marks: 2, q: "A is 3 × 5 of rank 3. The number of free variables when solving Ax = 0 is ______.", answer: 2, tol: 0.001,
      why: "n − r = 5 − 3 = 2." },
    { id: "s2t01-L5-8", level: 5, type: "msq", marks: 2, q: "U = {(x, y, z) : x + 2y + 2z = 0} and W = span{(1, 2, 2)}. Which are TRUE?", options: ["dim U = 2", "U ∩ W = {0}", "U + W = U", "W ⊆ U"], answer: [0, 1],
      why: "(1,2,2) gives 1 + 4 + 4 = 9 ≠ 0, so it is not in U; W is the normal line of the plane U, so they meet only at 0, and U + W is all of R³, not U." },
    { id: "s2t01-L5-9", level: 5, type: "nat", marks: 2, q: "In the basis {(1, 2), (3, 1)} of R², the vector (−1, 8) has coordinates (a, b). The coefficient a of (1, 2) is ______.", answer: 5, tol: 0.01,
      why: "a + 3b = −1 and 2a + b = 8 ⇒ b = 8 − 2a ⇒ a + 24 − 6a = −1 ⇒ a = 5, b = −2." }
  ]
};

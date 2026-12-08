// Topic pack: s5t03 Functional dependencies and normal forms  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s5t03"] = {
  id: "s5t03",
  title: "Functional dependencies and normal forms",
  whyItMatters: "Normalisation is the most mechanical DBMS topic in GATE: compute a closure, find the candidate keys, decide the highest normal form, test a decomposition for losslessness. One question per paper on average, and every step is a fixed algorithm — this pack drills the algorithms until they run without thinking.",

  surveyQuestions: [
    "What is a functional dependency, and what are Armstrong's axioms?",
    "How is the closure X⁺ computed, and how does it give candidate keys and test whether an FD is implied?",
    "What exactly do 1NF, 2NF, 3NF and BCNF forbid, in terms of keys and prime attributes?",
    "How do I find ALL candidate keys when attributes appear on the right-hand side of FDs?",
    "What makes a decomposition lossless-join, and what makes it dependency-preserving?",
    "What is a minimal (canonical) cover, and why can BCNF decomposition lose dependencies while 3NF never does?"
  ],

  mindmap: {
    label: "FDs & normal forms",
    children: [
      { label: "Functional dependency X → Y", children: [
        { label: "equal X ⇒ equal Y" },
        { label: "trivial if Y ⊆ X" },
        { label: "Armstrong: reflexivity, augmentation, transitivity" },
        { label: "derived: union, decomposition, pseudo-transitivity" }
      ]},
      { label: "Closure", children: [
        { label: "X⁺: repeatedly add RHS of FDs whose LHS ⊆ X⁺" },
        { label: "X is a superkey iff X⁺ = R" },
        { label: "X → Y holds iff Y ⊆ X⁺" },
        { label: "attributes never on any RHS are in every key" }
      ]},
      { label: "Candidate keys", children: [
        { label: "minimal superkeys; may be several" },
        { label: "prime attribute: in some candidate key" },
        { label: "start from attributes not on any RHS; extend" }
      ]},
      { label: "Normal forms", children: [
        { label: "1NF: atomic values" },
        { label: "2NF: no partial dependency of a non-prime attribute on part of a key" },
        { label: "3NF: for every X → A: X superkey or A prime" },
        { label: "BCNF: for every non-trivial X → Y: X superkey" },
        { label: "BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF" }
      ]},
      { label: "Decomposition", children: [
        { label: "lossless: R1 ∩ R2 → R1 or R1 ∩ R2 → R2" },
        { label: "dependency preserving: (F1 ∪ F2 …)⁺ = F⁺" },
        { label: "3NF: always lossless + dep-preserving (synthesis)" },
        { label: "BCNF: always lossless, may lose dependencies" }
      ]},
      { label: "Minimal cover", children: [
        { label: "single attribute RHS" },
        { label: "no extraneous LHS attribute" },
        { label: "no redundant FD" }
      ]}
    ]
  },

  notes: [
    { cue: "FDs, axioms, closure", items: [
      { t: "def", x: "X → Y holds on R if any two tuples agreeing on X agree on Y. It is trivial when Y ⊆ X. Armstrong's axioms (sound and complete): reflexivity (Y ⊆ X ⇒ X → Y), augmentation (X → Y ⇒ XZ → YZ), transitivity (X → Y, Y → Z ⇒ X → Z). Derived rules: union (X → Y, X → Z ⇒ X → YZ), decomposition (X → YZ ⇒ X → Y), pseudo-transitivity (X → Y, WY → Z ⇒ WX → Z)." },
      { t: "formula", x: "Attribute closure X⁺: start with X; while some FD L → R has L ⊆ X⁺, add R. X is a superkey iff X⁺ contains every attribute; X → Y is implied by F iff Y ⊆ X⁺. The number of FDs in F⁺ is huge; closures are the practical tool." },
      { t: "example", x: "R(U, V, W, X, Y) with F = {U → V, VW → X, X → Y, Y → U}. U⁺ = {U, V}. W is on no RHS, so every key contains W; W⁺ = {W} alone. UW⁺ = {U, W, V, X, Y} = R, so UW is a candidate key. Also VW⁺ = {V, W, X, Y, U}, XW⁺ = {X, W, Y, U, V} and YW⁺ = R: candidate keys UW, VW, XW, YW — every attribute is prime." },
      { t: "trap", x: "An attribute that appears on no right-hand side must belong to every candidate key (nothing can determine it). An attribute that appears on no left-hand side can never be part of a candidate key unless it is in no RHS either (then it is in every key). Use this to prune the search." }
    ]},
    { cue: "Normal forms", items: [
      { t: "def", x: "1NF: every attribute value is atomic (no lists). 2NF: 1NF and no non-prime attribute depends on a PROPER subset of a candidate key (no partial dependency) — automatic if every candidate key is a single attribute. 3NF: for every non-trivial X → A, either X is a superkey or A is prime. BCNF: for every non-trivial X → Y, X is a superkey. BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF: a BCNF relation is automatically 3NF, etc." },
      { t: "example", x: "R(W, X, Y, Z) with WX → Y, Y → Z. The only candidate key is WX (W and X appear on no RHS). Y → Z: Y is not a superkey and Z is not prime — a transitive dependency, so R is in 2NF but not 3NF. Decompose into R1(W, X, Y) and R2(Y, Z): both BCNF, lossless (Y → Z, and Y is the common attribute), dependency preserving." },
      { t: "example", x: "R(A, B, C, D) with key AB and FD B → D: D is non-prime and depends on part of the key — a partial dependency, so R is only in 1NF. R(A, B, C) with AB → C and C → A: keys AB and BC, every attribute is prime, so 3NF holds; C → A has C not a superkey, so not BCNF — the classic 3NF-not-BCNF shape (two overlapping candidate keys)." },
      { t: "trap", x: "'A → B where A is not a key' violates BCNF only if the FD is non-trivial; A → A never matters. If ALL attributes are prime, the relation is automatically 3NF. A relation with a single candidate key that is also the only LHS of every FD is BCNF. 2NF is violated only by NON-prime attributes depending on part of a key; a prime attribute depending on part of a key does not break 2NF (it may break BCNF)." }
    ]},
    { cue: "Decomposition", items: [
      { t: "formula", x: "A binary decomposition of R into R1, R2 is lossless-join iff the common attributes R1 ∩ R2 form a superkey of R1 or of R2, i.e. (R1 ∩ R2) → R1 or (R1 ∩ R2) → R2 is in F⁺. It is dependency preserving if every FD of F can be checked within a single piece: the union of the projected FDs implies F. The 3NF synthesis algorithm (minimal cover → one relation per FD group → add a key relation if needed) is always lossless and dependency preserving; BCNF decomposition is always lossless but may lose a dependency." },
      { t: "example", x: "R(E, F, G, H) with F = {E → F, G → H}. Decomposition {EF, GH}: common attributes = ∅, so it is LOSSY (joining gives every (E,F) with every (G,H)). Decomposition {EF, EGH}: common E; E → EF holds, so lossless; G → H lives inside EGH, dependency preserving. Decomposition {EG, FH} loses both FDs." },
      { t: "trap", x: "Lossless ≠ dependency preserving: R(A, B, C) with AB → C and C → A decomposed into (A, C) and (B, C) is lossless (C → A, common C) but AB → C is not preserved. The number of relations can be larger than 2: check losslessness with the chase (tableau) or pairwise when the decomposition is built step by step." }
    ]},
    { cue: "Minimal cover", items: [
      { t: "def", x: "A minimal (canonical) cover of F: every RHS is a single attribute; no LHS has an extraneous attribute (removing it changes the closure); no FD is redundant (removing it changes F⁺). Steps: split RHS, remove extraneous LHS attributes (check if the reduced LHS closure still contains the RHS), drop redundant FDs (check if the RHS is in the LHS closure under the remaining FDs)." },
      { t: "example", x: "F = {M → N, N → O, M → O, MN → O}. Split: already single RHS. M → O is redundant (M⁺ under the others = {M, N, O}). In MN → O, M is extraneous? N⁺ = {N, O} ⊇ {O}, so MN → O reduces to N → O, which duplicates an existing FD. Minimal cover: {M → N, N → O}." }
    ]}
  ],

  summary: "X → Y: equal X ⇒ equal Y; Armstrong: reflexivity, augmentation, transitivity. X⁺ by repeated expansion; superkey iff X⁺ = R; X → Y implied iff Y ⊆ X⁺. Attributes on no RHS are in every key. 2NF: no non-prime attribute depends on part of a key; 3NF: every X → A has X superkey or A prime; BCNF: every non-trivial X → Y has X superkey; all-prime ⇒ 3NF. Lossless binary decomposition iff R1 ∩ R2 is a key of R1 or R2; dependency preserving iff the projected FDs imply F. 3NF synthesis: lossless + preserving; BCNF: lossless only. Minimal cover: single RHS, no extraneous LHS attributes, no redundant FDs.",

  examples: [
    { q: "R(A, B, C, D, E) with F = {AB → C, C → D, D → E, E → A}. Find all candidate keys and the highest normal form.",
      a: "B is on no RHS, so every key contains B. AB⁺ = ABCDE ✓. Also CB⁺ = CBDEA, DB⁺ = DBEAC, EB⁺ = EBACD: candidate keys AB, BC, BD, BE. All attributes are prime ⇒ 3NF. C → D has C not a superkey ⇒ not BCNF. Highest: 3NF. 2NF holds trivially (no non-prime attributes)." },
    { q: "R(A, B, C, D) with F = {A → B, B → C}. Is the decomposition {AB, BCD} lossless? Dependency preserving? What is the highest normal form of R?",
      a: "Common attribute B; B → BC holds but B → BCD does not (D is free) and B → AB fails, so B is a key of neither piece: LOSSY. (The decomposition {AB, BC, AD} would be lossless.) Both FDs sit inside a single piece, so dependencies are preserved. Key of R is AD (D is on no RHS, A determines B, C); A → B is a partial dependency of non-prime B ⇒ only 1NF." },
    { q: "Find a minimal cover of F = {X → YZ, Y → Z, X → Y, XY → Z}.",
      a: "Split: X → Y, X → Z, Y → Z, X → Y (dup), XY → Z. In XY → Z, Y is extraneous (X⁺ ⊇ Z via X → Z) and X is extraneous (Y⁺ ⊇ Z) — reduce to Y → Z (dup). X → Z is redundant given X → Y, Y → Z. Minimal cover {X → Y, Y → Z}." }
  ],

  videos: [
    { title: "NPTEL — Database Management System (Partha Pratim Das, IIT Kharagpur): weeks 5–6, functional dependencies and normalisation", url: "https://onlinecourses.nptel.ac.in/noc22_cs91/preview", note: "Worked closure, key-finding and normal-form examples." },
    { title: "Stanford (edX) — Databases: Modeling and Theory (Jennifer Widom)", url: "https://www.edx.org/course/modeling-and-theory", note: "The relational design theory mini-course: closures, BCNF/3NF decomposition and its loss of dependencies." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'functional dependencies, normal forms'." }
  ],

  flashcards: [
    { f: "Armstrong's axioms", b: "reflexivity (Y ⊆ X ⇒ X → Y), augmentation (XZ → YZ), transitivity" },
    { f: "X⁺ (attribute closure)", b: "start with X; add RHS of every FD whose LHS ⊆ current set, until stable" },
    { f: "X is a superkey iff", b: "X⁺ = all attributes" },
    { f: "Attribute on no RHS of any FD", b: "belongs to every candidate key" },
    { f: "Prime attribute", b: "member of at least one candidate key" },
    { f: "2NF violation", b: "a non-prime attribute depends on a proper subset of a candidate key" },
    { f: "3NF condition for X → A", b: "X is a superkey OR A is prime" },
    { f: "BCNF condition for non-trivial X → Y", b: "X is a superkey (no exceptions for prime attributes)" },
    { f: "All attributes prime ⇒", b: "relation is in 3NF (not necessarily BCNF)" },
    { f: "Lossless binary decomposition test", b: "R1 ∩ R2 → R1 or R1 ∩ R2 → R2" },
    { f: "3NF synthesis vs BCNF decomposition", b: "3NF: lossless + dependency preserving; BCNF: lossless, may lose dependencies" },
    { f: "Minimal cover requirements", b: "single-attribute RHS; no extraneous LHS attributes; no redundant FDs" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s5t03-L1-1", level: 1, type: "mcq", marks: 1, q: "The FD X → Y is trivial when", options: ["Y ⊆ X", "X is a key", "X ⊆ Y", "X ∩ Y = ∅"], answer: 0,
      why: "If Y is part of X, equal X values force equal Y values automatically (reflexivity)." },
    { id: "s5t03-L1-2", level: 1, type: "mcq", marks: 1, q: "Which is NOT one of Armstrong's axioms?", options: ["Augmentation", "Transitivity", "Reflexivity", "Commutativity"], answer: 3,
      why: "The three axioms are reflexivity, augmentation and transitivity; union and decomposition are derived rules." },
    { id: "s5t03-L1-3", level: 1, type: "mcq", marks: 1, q: "R(A, B, C, D) with F = {A → B, B → C, C → D}. The highest normal form of R is", options: ["BCNF", "2NF", "1NF", "3NF"], answer: 1,
      why: "The only key is A (single attribute, so 2NF is automatic), but B → C is a transitive dependency of a non-prime attribute, violating 3NF." },
    { id: "s5t03-L1-4", level: 1, type: "mcq", marks: 1, q: "A relation is in BCNF if for every non-trivial FD X → Y", options: ["Y is a single attribute", "Y is prime", "X is a superkey", "X is a single attribute"], answer: 2,
      why: "BCNF has no 'prime attribute' escape clause; the determinant must be a superkey." },
    { id: "s5t03-L1-5", level: 1, type: "nat", marks: 1, q: "R(A, B, C, D, E) with F = {A → B, BC → D, D → E}. The number of attributes in A⁺ is ______.", answer: 2, tol: 0.001,
      why: "A⁺ = {A, B}; BC → D needs C, which A does not provide." },

    // ---------- Level 2 (6) ----------
    { id: "s5t03-L2-1", level: 2, type: "mcq", marks: 1, q: "R(A, B, C, D) with F = {B → C, C → D}. The candidate key of R is", options: ["B", "AB", "BC", "ABC"], answer: 1,
      why: "A and B appear on no RHS, so both are in every key; AB⁺ = ABCD." },
    { id: "s5t03-L2-2", level: 2, type: "mcq", marks: 1, q: "A relation whose attributes are ALL prime is guaranteed to be in", options: ["4NF", "3NF", "only 1NF", "BCNF"], answer: 1,
      why: "Every FD X → A then has a prime RHS, satisfying the 3NF condition; BCNF may still fail." },
    { id: "s5t03-L2-3", level: 2, type: "mcq", marks: 1, q: "R(A, B, C) is decomposed into R1(A, B) and R2(B, C). The decomposition is lossless if", options: ["AC → B holds", "it is always lossless", "A → C holds", "B → A or B → C holds"], answer: 3,
      why: "The common attribute B must be a key of one of the pieces." },
    { id: "s5t03-L2-4", level: 2, type: "mcq", marks: 1, q: "R(A, B, C, D) with F = {AB → C, C → D}. The highest normal form of R is", options: ["2NF", "1NF", "BCNF", "3NF"], answer: 0,
      why: "Key AB; no partial dependency (C depends on the whole key), but C → D is transitive and D is non-prime, so 3NF fails." },
    { id: "s5t03-L2-5", level: 2, type: "nat", marks: 1, q: "R(A, B, C, D, E) with F = {A → B, BC → D, D → E}. The number of attributes in the ONLY candidate key of R is ______.", answer: 2, tol: 0.001,
      why: "A and C are on no RHS and AC⁺ = ABCDE." },
    { id: "s5t03-L2-6", level: 2, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Every BCNF relation is in 3NF", "Every 3NF relation is in BCNF", "A relation all of whose candidate keys are single attributes is automatically in 2NF", "2NF forbids partial dependencies of non-prime attributes"], answer: [0, 2, 3],
      why: "BCNF is strictly stronger than 3NF, not the reverse." },

    // ---------- Level 3 (6) ----------
    { id: "s5t03-L3-1", level: 3, type: "mcq", marks: 2, q: "R(A, B, C, D, E) with F = {A → B, BC → D, D → E}. The highest normal form of R is", options: ["3NF", "1NF", "2NF", "BCNF"], answer: 1,
      why: "The only key is AC; A → B makes non-prime B depend on part of the key — a partial dependency." },
    { id: "s5t03-L3-2", level: 3, type: "nat", marks: 2, q: "R(A, B, C, D) with F = {AB → C, C → D, D → B}. The number of candidate keys of R is ______.", answer: 3, tol: 0.001,
      why: "A is on no RHS. AB⁺ = ABCD; AC⁺ = ACDB; AD⁺ = ADBC. Keys AB, AC, AD." },
    { id: "s5t03-L3-3", level: 3, type: "mcq", marks: 2, q: "R(A, B, C, D) with F = {AB → C, C → D, D → B}. The highest normal form of R is", options: ["BCNF", "2NF", "1NF", "3NF"], answer: 3,
      why: "Every attribute is prime (keys AB, AC, AD), so 3NF holds; C → D has C not a superkey, so BCNF fails." },
    { id: "s5t03-L3-4", level: 3, type: "mcq", marks: 1, q: "R(A, B, C, D) with F = {A → B, C → D} is decomposed into R1(A, B) and R2(C, D). The decomposition is", options: ["lossy and not dependency preserving", "lossless but not dependency preserving", "lossy but dependency preserving", "lossless and dependency preserving"], answer: 2,
      why: "The pieces share no attribute, so the join is a Cartesian product (lossy); each FD lives in one piece, so dependencies are preserved." },
    { id: "s5t03-L3-5", level: 3, type: "nat", marks: 2, q: "R(A, B, C, D, E) with F = {AB → C, C → D, D → A, E → B}. The number of candidate keys of R is ______.", answer: 3, tol: 0.001,
      why: "E is on no RHS. AE⁺ = AEBCD; CE⁺ = CEDAB; DE⁺ = DEABC; BE and E alone are not keys. Keys AE, CE, DE." },
    { id: "s5t03-L3-6", level: 3, type: "msq", marks: 2, q: "R(X, Y, Z) with F = {XY → Z, Z → Y}. Which statements are TRUE?", options: ["XY and XZ are both candidate keys", "R is in 3NF", "R is in BCNF", "The decomposition {YZ, XZ} is lossless"], answer: [0, 1, 3],
      why: "All attributes are prime ⇒ 3NF; Z → Y with Z not a superkey ⇒ not BCNF; {YZ, XZ} share Z and Z → Y, so lossless." },

    // ---------- Level 4 (6) ----------
    { id: "s5t03-L4-1", level: 4, type: "mcq", marks: 2, q: "R(A, B, C, D, E) with F = {AB → C, C → D, D → A, E → B}. The highest normal form of R is", options: ["1NF", "2NF", "BCNF", "3NF"], answer: 0,
      why: "Keys AE, CE, DE; B is non-prime and E → B makes it depend on part of a key — partial dependency." },
    { id: "s5t03-L4-2", level: 4, type: "nat", marks: 2, q: "F = {A → BC, B → D, AD → C, C → D}. The number of FDs in a minimal cover of F is ______.", answer: 4, tol: 0.001,
      why: "Split: A → B, A → C, B → D, AD → C, C → D. In AD → C, D is extraneous (A⁺ already contains C), leaving a duplicate of A → C. Nothing else is redundant: {A → B, A → C, B → D, C → D}." },
    { id: "s5t03-L4-3", level: 4, type: "mcq", marks: 2, q: "R(P, Q, R, S) with F = {P → Q, Q → R}. Which decomposition is lossless?", options: ["{PQ, QRS}", "{PQ, QR, PS}", "{PQ, RS}", "{PR, QS}"], answer: 1,
      why: "{PQ, QR}: common Q, Q → QR ✓; then {PQR, PS}: common P, P → PQR ✓. In {PQ, QRS} the shared Q is not a key of QRS (S is free); the other two share nothing useful." },
    { id: "s5t03-L4-4", level: 4, type: "nat", marks: 2, q: "R(A, B, C, D, E, F) with F = {A → B, C → D, E → F, AB → E}. The number of attributes in the only candidate key of R is ______.", answer: 2, tol: 0.001,
      why: "A and C are on no RHS; AC⁺ = A, C, B, D, E, F = everything." },
    { id: "s5t03-L4-5", level: 4, type: "mcq", marks: 2, q: "R(A, B, C, D, E, F) with F = {A → B, C → D, E → F, AB → E}. The highest normal form of R is", options: ["2NF", "1NF", "BCNF", "3NF"], answer: 1,
      why: "Key AC; A → B is a partial dependency of non-prime B." },
    { id: "s5t03-L4-6", level: 4, type: "msq", marks: 2, q: "Which statements about decomposition are TRUE?", options: ["Every BCNF decomposition produced by the standard algorithm is lossless", "Every BCNF decomposition is dependency preserving", "The 3NF synthesis algorithm yields a lossless, dependency-preserving decomposition", "A decomposition whose pieces share no attribute is never lossless-join as a schema property, whatever F is"], answer: [0, 2, 3],
      why: "BCNF can lose dependencies — the AB → C, C → A example is the standard counterexample." },

    // ---------- Level 5 boss (7) ----------
    { id: "s5t03-L5-1", level: 5, type: "nat", marks: 1, q: "R(A, B, C, D) with F = {A → B, B → C, C → A}. The number of candidate keys of R is ______.", answer: 3, tol: 0.001,
      why: "D is on no RHS; A, B, C each determine the other two. Keys AD, BD, CD." },
    { id: "s5t03-L5-2", level: 5, type: "mcq", marks: 1, q: "R(A, B, C, D) with F = {A → B, B → C, C → A}. The highest normal form of R is", options: ["BCNF", "2NF", "1NF", "3NF"], answer: 3,
      why: "All attributes are prime ⇒ 3NF; A → B has A not a superkey (D is needed) ⇒ not BCNF." },
    { id: "s5t03-L5-3", level: 5, type: "nat", marks: 2, q: "R(P, Q, R, S, T) with F = {PQ → R, R → S, S → P}. The number of candidate keys is ______.", answer: 3, tol: 0.001,
      why: "Q and T are on no RHS, so every key contains QT. PQT⁺ = PQTRS; RQT⁺ = RQTSP; SQT⁺ = SQTPR. Keys PQT, QRT, QST." },
    { id: "s5t03-L5-4", level: 5, type: "mcq", marks: 2, q: "R(P, Q, R, S, T) with F = {PQ → R, R → S, S → P}. The highest normal form of R is", options: ["2NF", "1NF", "3NF", "BCNF"], answer: 2,
      why: "Every attribute is prime (keys PQT, QRT, QST) ⇒ 3NF; R → S has R not a superkey ⇒ not BCNF." },
    { id: "s5t03-L5-5", level: 5, type: "mcq", marks: 2, q: "R(A, B, C, D) with F = {AB → C, C → D, D → B} is decomposed into R1(C, D) and R2(A, B, C). The decomposition is", options: ["lossless but not dependency preserving", "lossy and not dependency preserving", "lossless and dependency preserving", "lossy but dependency preserving"], answer: 0,
      why: "Common attribute C, and C → CD, so lossless. D → B spans both pieces and cannot be checked in either alone (ACB's projected FDs are AB → C and C → B, since C → D → B; D → B itself is lost)." },
    { id: "s5t03-L5-6", level: 5, type: "nat", marks: 2, q: "R(A, B, C, D, E) with F = {A → BC, CD → E, B → D, E → A}. The number of candidate keys is ______.", answer: 4, tol: 0.001,
      why: "No attribute is free of RHS, so single attributes: A⁺ = ABCDE ✓, E⁺ = EABCD ✓; B⁺ = BD, C⁺ = C, D⁺ = D. Pairs not containing A or E: BC⁺ = BCDEA ✓, CD⁺ = CDEAB ✓, BD⁺ = BD. Keys A, E, BC, CD." },
    { id: "s5t03-L5-7", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["If X → Y and Y → Z then X → Z (transitivity)", "If X → YZ then X → Y (decomposition)", "If X → Y then Y → X", "If XY → Z then X → Z"], answer: [0, 1],
      why: "FDs are not symmetric, and a dependency on a set does not imply a dependency on a subset of it." }
  ]
};

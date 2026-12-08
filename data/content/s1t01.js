// Topic pack: s1t01 Counting (permutations and combinations)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s1t01"] = {
  id: "s1t01",
  title: "Counting: permutations and combinations",
  whyItMatters: "Every classical-probability question in GATE DA is a counting question in disguise: P = favourable / total. If counting is shaky, Probability (Section 1) and Reasoning under uncertainty (Section 7) both wobble.",

  // SQ3R step 2: questions to hold in mind while reading
  surveyQuestions: [
    "When do I multiply counts and when do I add them?",
    "What is the difference between a permutation and a combination, in one sentence?",
    "How do I count arrangements when some items are identical?",
    "How do 'stars and bars' turn an equation like x1+x2+x3 = 10 into a combination?",
    "What is inclusion-exclusion fixing, and when do I need it?"
  ],

  mindmap: {
    label: "Counting",
    children: [
      { label: "Fundamental principles", children: [
        { label: "Product rule (AND): m × n" },
        { label: "Sum rule (OR, disjoint): m + n" },
        { label: "Complement: total − unwanted" },
        { label: "Division rule: overcount ÷ symmetry" }
      ]},
      { label: "Permutations (order matters)", children: [
        { label: "nPr = n! / (n−r)!" },
        { label: "All n distinct: n!" },
        { label: "With repetition allowed: n^r" },
        { label: "Identical items: n! / (n1! n2! …)" },
        { label: "Circular: (n−1)!  · necklace: (n−1)!/2" }
      ]},
      { label: "Combinations (order ignored)", children: [
        { label: "nCr = n! / (r!(n−r)!)" },
        { label: "Symmetry nCr = nC(n−r)" },
        { label: "Pascal: nCr = (n−1)C(r−1) + (n−1)Cr" },
        { label: "Σ nCr = 2^n (all subsets)" }
      ]},
      { label: "Distributions / stars and bars", children: [
        { label: "x1+…+xk = n, xi ≥ 0: C(n+k−1, k−1)" },
        { label: "xi ≥ 1: C(n−1, k−1)" },
        { label: "r-multisets from n types: C(n+r−1, r)" }
      ]},
      { label: "Inclusion–exclusion", children: [
        { label: "|A∪B| = |A|+|B|−|A∩B|" },
        { label: "3 sets: add singles − pairs + triple" },
        { label: "Derangements D_n: 0,1,2,9,44,265" },
        { label: "Onto functions: Σ(−1)^i C(m,i)(m−i)^n" }
      ]},
      { label: "Binomial theorem", children: [
        { label: "(a+b)^n = Σ C(n,k) a^(n−k) b^k" },
        { label: "Σ k·C(n,k) = n·2^(n−1)" },
        { label: "Vandermonde: Σ C(m,k)C(n,r−k) = C(m+n,r)" }
      ]},
      { label: "Pigeonhole", children: [
        { label: "n+1 objects, n boxes → some box has ≥ 2" },
        { label: "General: some box has ≥ ⌈N/n⌉" }
      ]}
    ]
  },

  // Cornell notes: each block = cue (left) + notes (right). Colour tags: def / formula / example / trap.
  notes: [
    { cue: "AND vs OR", items: [
      { t: "def", x: "Product rule: if a task is done in stages, with m ways for stage 1 and n ways for stage 2 (for each stage-1 choice), total = m × n. Keyword: AND / 'then'." },
      { t: "def", x: "Sum rule: if the task is done EITHER one way (m options) OR another (n options) and the two sets don't overlap, total = m + n. Keyword: OR / 'either'." },
      { t: "trap", x: "If the OR-sets overlap you must subtract the overlap: this is inclusion–exclusion, not the plain sum rule." },
      { t: "example", x: "3 starters AND 4 mains → 12 meals. 3 starters OR 4 mains (pick one dish) → 7 choices." }
    ]},
    { cue: "Permutation vs combination", items: [
      { t: "def", x: "Permutation = ordered selection. Combination = unordered selection (a subset)." },
      { t: "formula", x: "nPr = n!/(n−r)!   nCr = n!/(r!(n−r)!)   so nPr = r! × nCr." },
      { t: "example", x: "President + secretary from 10 people: order matters → 10P2 = 90. A 2-person committee: 10C2 = 45." },
      { t: "trap", x: "Read for the word 'arrangement', 'sequence', 'ranking', 'code' (ordered) vs 'committee', 'subset', 'hand', 'group' (unordered)." }
    ]},
    { cue: "Repetition & identical items", items: [
      { t: "formula", x: "Sequences of length r from n symbols, repetition allowed: n^r. (Passwords, binary strings: 2^n.)" },
      { t: "formula", x: "Arrangements of n items where n1 are identical of type 1, n2 of type 2, …: n! / (n1! n2! …)." },
      { t: "example", x: "LEVEL: 5 letters, L×2, E×2 → 5!/(2!2!) = 30. MISSISSIPPI: 11!/(4!4!2!) = 34650." },
      { t: "formula", x: "Circular arrangements of n distinct people: (n−1)! (rotations are the same seating). If flips also count as the same (a necklace): (n−1)!/2." }
    ]},
    { cue: "Stars and bars", items: [
      { t: "def", x: "Counting non-negative integer solutions of x1 + x2 + … + xk = n is the same as placing n identical stars in k boxes, separated by k−1 bars." },
      { t: "formula", x: "xi ≥ 0: C(n+k−1, k−1).   xi ≥ 1: first give each box 1, then C(n−1, k−1).   Lower bound xi ≥ a: substitute yi = xi − a." },
      { t: "trap", x: "Upper bounds (xi ≤ b) are handled with complement + inclusion–exclusion: count all, subtract solutions where some xi ≥ b+1." },
      { t: "example", x: "12 identical balls into 4 distinct boxes, each box ≥ 2: give 2 each (8 used), distribute the remaining 4 freely: C(4+3, 3) = 35." }
    ]},
    { cue: "Inclusion–exclusion", items: [
      { t: "formula", x: "|A∪B| = |A|+|B|−|A∩B|.   |A∪B∪C| = |A|+|B|+|C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|." },
      { t: "example", x: "Integers 1..100 divisible by 2 or 3: 50 + 33 − 16 = 67 (16 are divisible by 6)." },
      { t: "formula", x: "Derangements (no item in its own place): D_n = n! Σ_{k=0}^{n} (−1)^k / k!.  D1=0, D2=1, D3=2, D4=9, D5=44, D6=265." },
      { t: "formula", x: "Onto (surjective) functions from an n-set to an m-set: Σ_{i=0}^{m} (−1)^i C(m,i) (m−i)^n. For m=2 this is 2^n − 2." }
    ]},
    { cue: "Binomial identities", items: [
      { t: "formula", x: "Σ_{k} C(n,k) = 2^n (every subset).  Σ_k C(n,k)·2^k = 3^n (set x=2 in (1+x)^n).  Σ_k (−1)^k C(n,k) = 0." },
      { t: "formula", x: "Σ_k k·C(n,k) = n·2^(n−1).  Pascal: C(n,r) = C(n−1,r−1) + C(n−1,r) (does the special element go in or not?)." },
      { t: "formula", x: "Vandermonde: Σ_k C(m,k)·C(n,r−k) = C(m+n, r). Hockey stick: Σ_{i=r}^{n} C(i,r) = C(n+1, r+1)." }
    ]},
    { cue: "Common GATE patterns", items: [
      { t: "example", x: "No two chosen items adjacent: choose r from n in a line with no two consecutive → C(n−r+1, r). Place the r chosen items into the gaps of the n−r unchosen ones." },
      { t: "example", x: "Binary strings of length n with no two consecutive 1s: Fibonacci-like, a(n) = a(n−1) + a(n−2), a(1)=2, a(2)=3 → 2,3,5,8,13,21,…" },
      { t: "example", x: "Lattice paths from (0,0) to (a,b) with unit right/up steps: C(a+b, a)." },
      { t: "example", x: "Divide 2n people into n unordered pairs: (2n)! / (2^n · n!)." }
    ]}
  ],

  summary: "Count in stages with the product rule; add only disjoint alternatives; subtract overlaps with inclusion–exclusion. Order matters → permutation (nPr); subset → combination (nCr). Divide by factorials of identical items; circular arrangements use (n−1)!. Equations with integer unknowns are stars and bars: C(n+k−1, k−1). Memorise 2^n, 3^n, n·2^(n−1), derangements 0,1,2,9,44 and the 'no two adjacent' trick C(n−r+1, r).",

  examples: [
    { q: "How many 4-digit numbers have all digits distinct?",
      a: "First digit: 9 choices (1–9). Second: 9 (any of 0–9 except the first). Third: 8. Fourth: 7. Product rule → 9×9×8×7 = 4536." },
    { q: "How many ways can 5 people sit around a round table if two particular people A and B must not sit together?",
      a: "Total circular arrangements: (5−1)! = 24. Arrangements with A and B together: glue them into one block → 4 units in a circle: 3! = 6, times 2 for the order inside the block → 12. Answer: 24 − 12 = 12." },
    { q: "How many non-negative integer solutions does x + y + z = 15 have if x ≤ 5?",
      a: "Ignore the bound: C(15+2, 2) = 136. Subtract the bad ones where x ≥ 6: put x' = x − 6, so x' + y + z = 9 → C(11, 2) = 55. Answer: 136 − 55 = 81." }
  ],

  videos: [
    { title: "Harvard Stat 110, Lecture 1–2 (Joe Blitzstein): sample spaces and counting, story proofs", url: "https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo", note: "Lectures 1–16 of this playlist cover most of the GATE probability syllabus." },
    { title: "NPTEL (IIT Kanpur) Essentials of Data Science with R, Lectures 15–16: basic principles of counting", url: "https://archive.nptel.ac.in/courses/111104146", note: "Short, exam-style, with the R angle you can ignore." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official mapping of every GATE syllabus line to NPTEL lectures." },
    { title: "GO Classes free GATE DA playlists (Probability & Statistics)", url: "https://www.goclasses.in/blog/list-of-free-cse-da-playlists-on-go-classes-youtube-channel", note: "GATE-DA-specific; good for PYQ-style worked problems." }
  ],

  flashcards: [
    { f: "nPr = ?", b: "n! / (n−r)!  — ordered selection of r from n" },
    { f: "nCr = ?", b: "n! / (r!(n−r)!)  — unordered selection; nPr = r!·nCr" },
    { f: "Sequences of length r from n symbols with repetition", b: "n^r" },
    { f: "Arrangements of n items with identical groups n1, n2, …", b: "n! / (n1! n2! …)" },
    { f: "Circular arrangements of n distinct people", b: "(n−1)!   (necklace, flips equal: (n−1)!/2)" },
    { f: "Non-negative solutions of x1+…+xk = n", b: "C(n+k−1, k−1)" },
    { f: "Positive solutions of x1+…+xk = n", b: "C(n−1, k−1)" },
    { f: "|A ∪ B ∪ C| = ?", b: "|A|+|B|+|C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|" },
    { f: "Derangement numbers D1…D6", b: "0, 1, 2, 9, 44, 265   (D_n = n! Σ (−1)^k/k!)" },
    { f: "Σ C(n,k) over k = ?   Σ k·C(n,k) = ?", b: "2^n   and   n·2^(n−1)" },
    { f: "Σ C(n,k)·2^k = ?", b: "3^n  (put x = 2 in (1+x)^n)" },
    { f: "Choose r from n in a line, no two adjacent", b: "C(n−r+1, r)" },
    { f: "Binary strings of length n with no two consecutive 1s", b: "Fibonacci-like: 2, 3, 5, 8, 13, 21 … for n = 1, 2, 3, …" },
    { f: "Onto functions from an n-set onto a 2-set", b: "2^n − 2" },
    { f: "Lattice paths (0,0)→(a,b), steps right/up", b: "C(a+b, a)" },
    { f: "Split 2n people into n unordered pairs", b: "(2n)! / (2^n · n!)" }
  ],

  // type: mcq (one correct index) | msq (array of correct indexes) | nat (numeric, optional tol)
  questions: [
    // ---------- Level 1: concept checks ----------
    { id: "s1t01-L1-1", level: 1, type: "mcq", marks: 1, q: "5P2 equals", options: ["10", "20", "25", "120"], answer: 1,
      why: "5P2 = 5!/(5−2)! = 5×4 = 20. Order matters, so it is twice 5C2 = 10." },
    { id: "s1t01-L1-2", level: 1, type: "mcq", marks: 1, q: "The number of ways to choose a committee of 3 people from 7 is", options: ["21", "35", "210", "343"], answer: 1,
      why: "A committee is unordered: 7C3 = 7×6×5/(3×2×1) = 35. 210 would be the ordered count 7P3." },
    { id: "s1t01-L1-3", level: 1, type: "mcq", marks: 1, q: "How many strings of length 3 can be formed from the alphabet {a, b, c, d} if letters may repeat?", options: ["12", "24", "64", "81"], answer: 2,
      why: "Each position has 4 choices independently: 4^3 = 64." },
    { id: "s1t01-L1-4", level: 1, type: "mcq", marks: 1, q: "A menu has 3 starters and 4 mains. The number of ways to order one starter AND one main is", options: ["7", "12", "81", "64"], answer: 1,
      why: "Two independent stages → product rule: 3 × 4 = 12. '7' is the sum rule, which answers 'pick one starter OR one main'." },
    { id: "s1t01-L1-5", level: 1, type: "mcq", marks: 1, q: "The number of distinct arrangements of the letters of LEVEL is", options: ["120", "60", "30", "20"], answer: 2,
      why: "5 letters with L repeated twice and E repeated twice: 5!/(2!·2!) = 120/4 = 30." },
    { id: "s1t01-L1-6", level: 1, type: "nat", marks: 1, q: "In how many ways can 6 people be seated around a round table? (Rotations of the same seating are not counted as different.)", answer: 120,
      why: "Circular permutations of n people: (n−1)! = 5! = 120." },

    // ---------- Level 2: standard application ----------
    { id: "s1t01-L2-1", level: 2, type: "nat", marks: 1, q: "The number of non-negative integer solutions of x1 + x2 + x3 = 10 is ______.", answer: 66,
      why: "Stars and bars with n = 10, k = 3: C(10+3−1, 3−1) = C(12, 2) = 66." },
    { id: "s1t01-L2-2", level: 2, type: "mcq", marks: 1, q: "The number of positive integer solutions of x1 + x2 + x3 + x4 = 10 is", options: ["84", "286", "120", "210"], answer: 0,
      why: "Give each variable 1 first (4 used), distribute the remaining 6 freely: C(6+3, 3) = C(9,3) = 84. Equivalently C(n−1, k−1) = C(9, 3)." },
    { id: "s1t01-L2-3", level: 2, type: "nat", marks: 1, q: "How many binary strings of length 8 contain exactly three 1s?", answer: 56,
      why: "Choose which 3 of the 8 positions hold a 1: C(8, 3) = 56." },
    { id: "s1t01-L2-4", level: 2, type: "mcq", marks: 1, q: "The number of non-empty subsets of a 6-element set is", options: ["64", "63", "32", "720"], answer: 1,
      why: "Total subsets 2^6 = 64, minus the empty set → 63." },
    { id: "s1t01-L2-5", level: 2, type: "nat", marks: 1, q: "Four letters are placed into four addressed envelopes at random. The number of ways in which NO letter goes into its correct envelope is ______.", answer: 9,
      why: "Derangements of 4 objects: D4 = 4!(1 − 1 + 1/2 − 1/6 + 1/24) = 9." },
    { id: "s1t01-L2-6", level: 2, type: "mcq", marks: 1, q: "The number of diagonals of a convex decagon (10 sides) is", options: ["45", "35", "40", "90"], answer: 1,
      why: "Any pair of vertices gives a segment: C(10,2) = 45. Ten of those are sides, so diagonals = 45 − 10 = 35." },
    { id: "s1t01-L2-7", level: 2, type: "msq", marks: 2, q: "Which of the following are equal to C(10, 3)?", options: ["C(10, 7)", "120", "C(9, 2) + C(9, 3)", "C(10, 6)"], answer: [0, 1, 2],
      why: "C(10,3) = 120. Symmetry: C(10,7) = C(10,3). Pascal: C(9,2)+C(9,3) = 36+84 = 120. C(10,6) = 210, not equal." },

    // ---------- Level 3: GATE 1-mark / easy 2-mark ----------
    { id: "s1t01-L3-1", level: 3, type: "nat", marks: 2, q: "The number of distinct arrangements of the letters of the word MISSISSIPPI is ______.", answer: 34650,
      why: "11 letters: I×4, S×4, P×2, M×1 → 11!/(4!·4!·2!) = 39916800/1152 = 34650." },
    { id: "s1t01-L3-2", level: 3, type: "mcq", marks: 1, q: "How many 4-digit numbers (first digit non-zero) have all four digits distinct?", options: ["5040", "4536", "4096", "9000"], answer: 1,
      why: "First digit 9 ways (1–9), then 9, 8, 7 for the rest: 9×9×8×7 = 4536. 5040 = 10P4 wrongly allows a leading zero." },
    { id: "s1t01-L3-3", level: 3, type: "nat", marks: 2, q: "The number of binary strings of length 5 with no two consecutive 1s is ______.", answer: 13,
      why: "a(n) = a(n−1) + a(n−2) with a(1)=2, a(2)=3: 2, 3, 5, 8, 13. (Last bit 0 → any valid string of length n−1; last bits 01 → any valid string of length n−2.)" },
    { id: "s1t01-L3-4", level: 3, type: "mcq", marks: 2, q: "12 identical balls are placed into 4 distinct boxes so that every box gets at least 2 balls. The number of ways is", options: ["165", "35", "455", "84"], answer: 1,
      why: "Put 2 in each box first (8 balls). Distribute the remaining 4 with no restriction: C(4+4−1, 4−1) = C(7,3) = 35." },
    { id: "s1t01-L3-5", level: 3, type: "nat", marks: 2, q: "The number of ways to select 3 numbers from {1, 2, …, 10} such that no two selected numbers are consecutive is ______.", answer: 56,
      why: "Choosing r non-adjacent items from n in a line: C(n−r+1, r) = C(8, 3) = 56." },
    { id: "s1t01-L3-6", level: 3, type: "mcq", marks: 1, q: "The coefficient of x^3 in the expansion of (1 + x)^8 is", options: ["28", "56", "70", "8"], answer: 1,
      why: "Binomial theorem: coefficient of x^k is C(8, k); C(8,3) = 56." },
    { id: "s1t01-L3-7", level: 3, type: "nat", marks: 1, q: "How many integers from 1 to 100 (inclusive) are divisible by 2 or by 3?", answer: 67,
      why: "Inclusion–exclusion: ⌊100/2⌋ + ⌊100/3⌋ − ⌊100/6⌋ = 50 + 33 − 16 = 67." },

    // ---------- Level 4: hard 2-mark / traps ----------
    { id: "s1t01-L4-1", level: 4, type: "nat", marks: 2, q: "The number of onto (surjective) functions from a set with 4 elements to a set with 2 elements is ______.", answer: 14,
      why: "All functions 2^4 = 16, minus the 2 constant functions that miss one element: 16 − 2 = 14." },
    { id: "s1t01-L4-2", level: 4, type: "nat", marks: 2, q: "5 people, including A and B, sit around a round table. In how many seatings are A and B NOT adjacent?", answer: 12,
      why: "Total (5−1)! = 24. A and B together: treat as one block → (4−1)! = 6, ×2 for AB/BA = 12. Not adjacent: 24 − 12 = 12." },
    { id: "s1t01-L4-3", level: 4, type: "mcq", marks: 2, q: "The number of lattice paths from (0,0) to (4,3) using only unit steps to the right or up is", options: ["12", "21", "35", "84"], answer: 2,
      why: "Every path is a sequence of 4 R's and 3 U's: choose the positions of the U's: C(7, 3) = 35." },
    { id: "s1t01-L4-4", level: 4, type: "nat", marks: 2, q: "5 distinct balls are placed into 3 distinct boxes so that no box is empty. The number of ways is ______.", answer: 150,
      why: "Onto functions from 5 to 3: 3^5 − C(3,1)·2^5 + C(3,2)·1^5 = 243 − 96 + 3 = 150." },
    { id: "s1t01-L4-5", level: 4, type: "mcq", marks: 2, q: "In how many ways can 8 people be divided into 4 unordered pairs?", options: ["2520", "105", "420", "840"], answer: 1,
      why: "8!/(2!^4) orders the pairs; divide by 4! because the pairs are unlabeled: 40320/(16·24) = 105." },
    { id: "s1t01-L4-6", level: 4, type: "nat", marks: 2, q: "The number of 5-card hands from a standard 52-card deck that contain exactly 2 aces is ______.", answer: 103776,
      why: "Choose 2 of the 4 aces and 3 of the 48 non-aces: C(4,2)·C(48,3) = 6 × 17296 = 103776." },
    { id: "s1t01-L4-7", level: 4, type: "msq", marks: 2, q: "Which of the following statements are TRUE?", options: [
        "The number of ways to arrange n distinct objects in a circle is (n−1)!",
        "The number of multisets of size r drawn from n types is C(n+r−1, r)",
        "n! > 2^n for every integer n ≥ 1",
        "An n-element set has as many subsets of size k as subsets of size n−k"
      ], answer: [0, 1, 3],
      why: "n! > 2ⁿ fails for n = 1, 2, 3 (e.g. 3! = 6 < 8 = 2³); it only holds for n ≥ 4. Circular arrangements (n − 1)!, multisets C(n + r − 1, r) and the symmetry C(n, k) = C(n, n − k) are standard identities." },

    // ---------- Level 5: boss (timed, negative marking) ----------
    { id: "s1t01-L5-1", level: 5, type: "mcq", marks: 1, q: "From 10 people, a president and a secretary (two different people) are to be chosen. The number of ways is", options: ["45", "90", "100", "20"], answer: 1,
      why: "Ordered pair of distinct people: 10 × 9 = 90 = 10P2." },
    { id: "s1t01-L5-2", level: 5, type: "nat", marks: 1, q: "In how many permutations of {1, 2, 3, 4, 5} does 1 appear somewhere before 2?", answer: 60,
      why: "By symmetry, in exactly half of the 5! = 120 permutations 1 precedes 2: 60." },
    { id: "s1t01-L5-3", level: 5, type: "nat", marks: 2, q: "The number of arrangements of the letters of BANANA in which no two N's are adjacent is ______.", answer: 40,
      why: "Arrange B, A, A, A first: 4!/3! = 4 ways, creating 5 gaps. Place the two N's in distinct gaps: C(5,2) = 10. Total 4 × 10 = 40." },
    { id: "s1t01-L5-4", level: 5, type: "mcq", marks: 2, q: "The number of non-negative integer solutions of x + y + z = 15 with x ≤ 5 is", options: ["136", "55", "81", "91"], answer: 2,
      why: "Unrestricted: C(17,2) = 136. Bad solutions have x ≥ 6: set x' = x − 6, x' + y + z = 9 → C(11,2) = 55. Answer 136 − 55 = 81." },
    { id: "s1t01-L5-5", level: 5, type: "nat", marks: 2, q: "A committee of 5 is formed from 6 men and 4 women such that it contains at least 2 women. The number of committees is ______.", answer: 186,
      why: "2W: C(4,2)C(6,3) = 6·20 = 120; 3W: C(4,3)C(6,2) = 4·15 = 60; 4W: C(4,4)C(6,1) = 6. Total 186." },
    { id: "s1t01-L5-6", level: 5, type: "mcq", marks: 1, q: "Σ_{k=0}^{n} C(n, k)·2^k equals", options: ["2^n", "3^n", "2^(2n)", "n·2^(n−1)"], answer: 1,
      why: "Binomial theorem with (1 + 2)^n = Σ C(n,k) 2^k = 3^n." },
    { id: "s1t01-L5-7", level: 5, type: "nat", marks: 2, q: "How many 6-digit positive integers have digits that are strictly increasing from left to right?", answer: 84,
      why: "Any 6-element subset of {1,…,9} written in increasing order gives exactly one such number (0 cannot appear, it would have to be first). C(9, 6) = 84." },
    { id: "s1t01-L5-8", level: 5, type: "msq", marks: 2, q: "A password has exactly 6 characters, each a lowercase letter (26) or a digit (10), and must contain at least one digit. Which expressions give the number of valid passwords?", options: [
        "36^6 − 26^6",
        "6 × 10 × 36^5",
        "Σ_{k=1}^{6} C(6,k)·10^k·26^(6−k)",
        "36^6 − 10^6"
      ], answer: [0, 2],
      why: "Complement: all passwords minus those with no digit → 36^6 − 26^6. Summing over exactly k digits gives the same total. 6×10×36^5 overcounts passwords with several digits; 36^6 − 10^6 removes the all-digit passwords instead of the no-digit ones." }
  ]
};

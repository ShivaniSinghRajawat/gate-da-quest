// Topic pack: s7t02 Informed search: heuristics, greedy, A*, admissibility  (Standard tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s7t02"] = {
  id: "s7t02",
  title: "Informed search: heuristics, greedy best-first, A*, admissibility",
  whyItMatters: "A* is the single most-asked AI algorithm in GATE DA: trace it on a labelled graph, state whether a heuristic is admissible or consistent, and say what breaks when it is not. Greedy best-first is its foil. The computations are tiny; the marks are in knowing f = g + h, expanding by lowest f, and the exact conditions for optimality.",

  surveyQuestions: [
    "What is a heuristic h(n), and what do greedy best-first and A* do with it?",
    "What does admissible mean, what does consistent mean, and which implies which?",
    "Why is A* optimal with an admissible heuristic in tree search but needs consistency in graph search?",
    "What happens with an inadmissible heuristic, and with h = 0?",
    "What does 'h₂ dominates h₁' mean for the number of nodes expanded?",
    "How are heuristics derived from relaxed problems (Manhattan, misplaced tiles, straight-line distance)?"
  ],

  mindmap: {
    label: "Informed search",
    children: [
      { label: "Heuristic h(n)", children: [
        { label: "estimate of cost to nearest goal; h(goal) = 0" },
        { label: "admissible: h(n) ≤ h*(n) (never overestimates)" },
        { label: "consistent: h(n) ≤ c(n, n′) + h(n′) (triangle)" },
        { label: "consistent ⇒ admissible (not the converse)" },
        { label: "relaxed problems give admissible h" }
      ]},
      { label: "Greedy best-first", children: [
        { label: "expand lowest h(n)" },
        { label: "fast, not optimal, incomplete (tree search)" },
        { label: "ignores path cost g" }
      ]},
      { label: "A*", children: [
        { label: "expand lowest f(n) = g(n) + h(n)" },
        { label: "admissible h ⇒ optimal (tree search)" },
        { label: "consistent h ⇒ optimal graph search, f non-decreasing along paths" },
        { label: "goal test on expansion" },
        { label: "h = 0 ⇒ UCS; h = h* ⇒ expands only the optimal path" },
        { label: "optimally efficient among such algorithms" },
        { label: "space exponential; IDA*, weighted A*" }
      ]},
      { label: "Dominance", children: [
        { label: "h₂ ≥ h₁ everywhere (both admissible) ⇒ h₂ expands no more nodes" },
        { label: "max(h₁, h₂) is admissible if both are" },
        { label: "more informed ⇒ fewer expansions" }
      ]},
      { label: "Common heuristics", children: [
        { label: "8-puzzle: misplaced tiles ≤ Manhattan ≤ h*" },
        { label: "route finding: straight-line distance" },
        { label: "grid 4-move: Manhattan; 8-move: Chebyshev" }
      ]}
    ]
  },

  notes: [
    { cue: "Heuristics: admissible and consistent", items: [
      { t: "def", x: "A heuristic h(n) estimates the cost from n to the nearest goal; h(goal) = 0. It is ADMISSIBLE if it never overestimates: h(n) ≤ h*(n), the true optimal cost to a goal, for every n. It is CONSISTENT (monotone) if for every edge n → n′ with cost c, h(n) ≤ c + h(n′) — a triangle inequality. Every consistent heuristic with h(goal) = 0 is admissible; the converse fails (an admissible heuristic can drop by more than an edge's cost). Along any path, consistency makes f(n) = g(n) + h(n) non-decreasing." },
      { t: "example", x: "Graph S→A 2, S→B 3, A→C 1, A→G 6, B→C 1, C→G 2 with h(S) = 4, h(A) = 3, h(B) = 2, h(C) = 1, h(G) = 0. True costs: h*(C) = 2, h*(A) = 3, h*(B) = 3, h*(S) = 5 — every h ≤ h*, so h is admissible. Consistency check on A→C: h(A) = 3 > 1 + h(C) = 2 — violated. So this h is admissible but NOT consistent; the other edges pass (S→A: 4 ≤ 5; S→B: 4 ≤ 5; B→C: 2 ≤ 2; C→G: 1 ≤ 2; A→G: 3 ≤ 6)." },
      { t: "trap", x: "Admissibility is about goals (compares with h*), consistency about edges. h = 0 everywhere is admissible and consistent but uninformative. Scaling an admissible heuristic by a factor > 1 can make it inadmissible; taking the maximum of two admissible heuristics keeps admissibility (and is at least as informed as either). Heuristics from RELAXED problems (drop constraints) are automatically admissible and consistent: misplaced tiles and Manhattan distance for the 8-puzzle, straight-line distance for maps." }
    ]},
    { cue: "Greedy best-first search", items: [
      { t: "def", x: "Greedy best-first expands the frontier node with the smallest h(n), ignoring the cost so far. It often finds a solution quickly but is NOT optimal and, as tree search, not complete (it can oscillate between two nodes that look close to the goal); graph search makes it complete in finite spaces. Worst case O(b^m) time and space; a good heuristic makes it much faster in practice." },
      { t: "example", x: "Graph S→A 1, S→B 4, A→B 2, A→C 5, B→C 2, C→G 3, B→G 6; h(S) = 6, h(A) = 5, h(B) = 3, h(C) = 2, h(G) = 0. Greedy from S: frontier A (h 5), B (h 3) → expand B; then C (2), G (0) → expand G. Path S–B–G, cost 10 — but the optimal path S–A–B–C–G costs 1 + 2 + 2 + 3 = 8." }
    ]},
    { cue: "A* search", items: [
      { t: "formula", x: "A* expands the frontier node with the lowest f(n) = g(n) + h(n): cost so far plus estimated cost to go. The goal is tested on expansion. With an ADMISSIBLE h, tree-search A* is optimal: a goal with cost > C* has f > C*, while some node on the optimal path always has f ≤ C* and is expanded first. With a CONSISTENT h, graph-search A* (with a closed set) is optimal too, because the first time a node is expanded it has the optimal g — f values along the expansion sequence are non-decreasing. A* expands every node with f(n) < C*, some with f = C*, none with f > C*." },
      { t: "example", x: "Same graph (S→A 1, S→B 4, A→B 2, A→C 5, B→C 2, C→G 3, B→G 6) and h (6, 5, 3, 2, 0). A*: expand S (f 6); A: g 1, f 6; B via S: g 4, f 7; expand A (f 6); B via A: g 3, f 6; C via A: g 6, f 8; expand B (f 6): C via B: g 5, f 7; G via B: g 9, f 9; expand C (f 7): G via C: g 8, f 8; expand G (f 8) — optimal cost 8, path S–A–B–C–G. Expansion order S, A, B, C, G; the costlier G (f 9) is never popped." },
      { t: "trap", x: "If h overestimates, A* can return a suboptimal path: with h(A) raised to 9 in the graph above, f(A) = 10 and A* follows S–B–C–G at cost 9 instead of 8. With h = 0 A* is exactly UCS; with h = h* (perfect) it expands only nodes on an optimal path. A* is OPTIMALLY EFFICIENT: no other optimal algorithm using the same consistent h expands fewer nodes (up to ties). Its weakness is memory (exponential frontier) — IDA* and SMA* trade time for space; weighted A* (f = g + w·h, w > 1) is faster but loses optimality by at most a factor w." }
    ]},
    { cue: "Dominance and effective branching factor", items: [
      { t: "def", x: "If h₁ and h₂ are admissible and h₂(n) ≥ h₁(n) for all n, then h₂ DOMINATES h₁ and A* with h₂ expands no more nodes than with h₁ (every node expanded with h₂ has f₂ < C*, hence f₁ < C*, hence is expanded with h₁ — ties aside). For the 8-puzzle, Manhattan distance dominates misplaced tiles: a typical depth-24 instance expands about 39,000 nodes with misplaced tiles versus 1,600 with Manhattan, versus 54 billion for IDS. The effective branching factor b* summarises this: N + 1 = 1 + b* + … + (b*)^d." },
      { t: "example", x: "8-puzzle state with tiles 1..8 where tiles 2, 5 and 7 are out of place: misplaced-tiles h = 3. If tile 2 is one move away, tile 5 two moves and tile 7 one move, Manhattan h = 4 ≥ 3. Both are ≤ h*, and max(h₁, h₂) = 4 is still admissible." }
    ]}
  ],

  summary: "h(n) estimates cost-to-go, h(goal) = 0. Admissible: h ≤ h*; consistent: h(n) ≤ c(n, n′) + h(n′); consistent ⇒ admissible; relaxed-problem heuristics are both; max of admissible heuristics is admissible. Greedy best-first: lowest h, fast, not optimal, incomplete as tree search. A*: lowest f = g + h, goal test on expansion; admissible ⇒ optimal tree search; consistent ⇒ optimal graph search with f non-decreasing; expands all f < C*, none f > C*; h = 0 ⇒ UCS, h = h* ⇒ only the optimal path; overestimating h ⇒ possibly suboptimal; optimally efficient; exponential memory (IDA*, weighted A*). Dominance: h₂ ≥ h₁ ⇒ fewer expansions. 8-puzzle: misplaced ≤ Manhattan ≤ h*.",

  examples: [
    { q: "Graph S→A 1, S→B 4, A→B 2, A→C 5, B→C 2, C→G 3, B→G 6 with h = (S 6, A 5, B 3, C 2, G 0). Is h admissible? Consistent? What does A* return?",
      a: "h*: G 0, C 3, B 5 (B–C–G), A 7 (A–B–C–G), S 8. h ≤ h* everywhere: admissible. Consistency: S→A 6 ≤ 1 + 5 ✓; S→B 6 ≤ 4 + 3 ✓; A→B 5 ≤ 2 + 3 ✓; A→C 5 ≤ 5 + 2 ✓; B→C 3 ≤ 2 + 2 ✓; C→G 2 ≤ 3 ✓; B→G 3 ≤ 6 ✓: consistent. A* returns S–A–B–C–G, cost 8, expanding S, A, B, C, G." },
    { q: "Same graph, but h(A) is changed to 9. Trace A* and comment.",
      a: "Expand S (f 6): A f = 1 + 9 = 10, B f = 4 + 3 = 7. Expand B (7): C f = 6 + 2 = 8, G f = 10 + 0 = 10. Expand C (8): G f = 9 + 0 = 9. Expand G at f 9 (beats A at 10). Path S–B–C–G, cost 9 — suboptimal, because h(A) = 9 > h*(A) = 7 hides the cheaper route through A." },
    { q: "On a 4-connected grid, a robot at (1, 2) must reach (5, 7) with unit moves. Give the Manhattan, Euclidean and Chebyshev distances and say which are admissible for 4-move and for 8-move (diagonal allowed, cost 1) grids.",
      a: "Manhattan |4| + |5| = 9; Euclidean √(16 + 25) = 6.40; Chebyshev max(4, 5) = 5. For 4-move grids the optimal cost is exactly 9, so all three are admissible (Manhattan is exact). For 8-move grids with unit diagonal cost the optimum is 5, so Manhattan (9) and Euclidean (6.4) OVERESTIMATE — only Chebyshev is admissible." }
  ],

  videos: [
    { title: "MIT OCW 6.034 — Lecture 5: Search: Optimal, Branch and Bound, A* (Winston)", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/", note: "Admissibility and consistency explained with the classic counter-examples." },
    { title: "NPTEL — Artificial Intelligence: Search Methods for Problem Solving (Khemani): heuristic search, A*, admissibility weeks", url: "https://onlinecourses.nptel.ac.in/noc22_cs88/preview", note: "Proof sketches for A* optimality." },
    { title: "UC Berkeley CS188 — Informed search lecture (greedy, A*, heuristics, consistency)", url: "https://inst.eecs.berkeley.edu/~cs188/", note: "Slides with graph-search A* and the f-contour picture." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'search: informed, uninformed'." }
  ],

  flashcards: [
    { f: "A* evaluation function", b: "f(n) = g(n) + h(n); expand the lowest f" },
    { f: "Admissible heuristic", b: "never overestimates: h(n) ≤ h*(n) for all n" },
    { f: "Consistent (monotone) heuristic", b: "h(n) ≤ c(n, n′) + h(n′) for every edge; h(goal) = 0" },
    { f: "Relation between consistent and admissible", b: "consistent ⇒ admissible; not conversely" },
    { f: "A* optimality conditions", b: "tree search: admissible h; graph search (closed set): consistent h" },
    { f: "Which nodes does A* expand?", b: "all with f < C*, some with f = C*, none with f > C*" },
    { f: "A* with h = 0", b: "uniform-cost search" },
    { f: "A* with h = h* (perfect)", b: "expands only nodes on an optimal path" },
    { f: "Effect of an overestimating heuristic", b: "A* may return a suboptimal path (and may expand fewer nodes)" },
    { f: "Greedy best-first expands by", b: "lowest h(n); fast but not optimal, incomplete as tree search" },
    { f: "Dominance", b: "h₂ ≥ h₁ (both admissible) ⇒ A* with h₂ expands no more nodes" },
    { f: "Combining admissible heuristics", b: "max(h₁, h₂) is admissible and dominates both" },
    { f: "8-puzzle heuristics ordering", b: "misplaced tiles ≤ Manhattan distance ≤ h*" },
    { f: "Grid heuristics", b: "4-move: Manhattan exact; 8-move unit diagonals: Chebyshev (Manhattan overestimates)" },
    { f: "Why A* is 'optimally efficient'", b: "no optimal algorithm with the same consistent h expands fewer nodes (up to ties)" }
  ],

  questions: [
    // ---------- Level 1 (6) ----------
    { id: "s7t02-L1-1", level: 1, type: "mcq", marks: 1, q: "A* expands the node with the smallest", options: ["h(n)", "g(n) + h(n)", "g(n) − h(n)", "g(n)"], answer: 1,
      why: "f combines cost so far and estimated cost to go." },
    { id: "s7t02-L1-2", level: 1, type: "mcq", marks: 1, q: "A heuristic is admissible if it", options: ["never overestimates the true cost to the goal", "never underestimates it", "satisfies h(n) = c(n, n′) + h(n′)", "is zero everywhere"], answer: 0,
      why: "Admissible means h(n) ≤ h*(n): it never claims the goal is farther than it really is." },
    { id: "s7t02-L1-3", level: 1, type: "nat", marks: 1, q: "A node has g(n) = 7 and h(n) = 4. Its f-value is ______.", answer: 11, tol: 0.001,
      why: "f = g + h = 7 + 4 = 11." },
    { id: "s7t02-L1-4", level: 1, type: "mcq", marks: 1, q: "Greedy best-first search expands the node with the lowest", options: ["g(n)", "f(n)", "h(n)", "depth"], answer: 2,
      why: "It ignores the cost already paid." },
    { id: "s7t02-L1-5", level: 1, type: "mcq", marks: 1, q: "A* with h(n) = 0 for every node is identical to", options: ["greedy best-first", "iterative deepening", "DFS", "uniform-cost search"], answer: 3,
      why: "With h ≡ 0, f(n) = g(n): A* expands by path cost alone, which is uniform-cost search." },
    { id: "s7t02-L1-6", level: 1, type: "nat", marks: 1, q: "On a 4-move grid, the Manhattan distance from (2, 3) to (7, 9) is ______.", answer: 11, tol: 0.001,
      why: "Manhattan distance adds the coordinate differences: |7 − 2| + |9 − 3| = 5 + 6 = 11." },

    // ---------- Level 2 (7) ----------
    { id: "s7t02-L2-1", level: 2, type: "mcq", marks: 1, q: "The true cost from node N to the goal is 10. Which heuristic value at N keeps admissibility?", options: ["11", "9", "12", "10.5"], answer: 1,
      why: "Only values ≤ 10 do." },
    { id: "s7t02-L2-2", level: 2, type: "mcq", marks: 1, q: "Which statement is TRUE?", options: ["Only h = 0 is consistent", "Consistency and admissibility are unrelated", "Every admissible heuristic is consistent", "Every consistent heuristic (with h(goal) = 0) is admissible"], answer: 3,
      why: "Consistency implies admissibility by induction along any path to the goal." },
    { id: "s7t02-L2-3", level: 2, type: "nat", marks: 1, q: "Edge N → M costs 3 and h(M) = 4. The largest value of h(N) that keeps the heuristic consistent on this edge is ______.", answer: 7, tol: 0.001,
      why: "h(N) ≤ c + h(M) = 7." },
    { id: "s7t02-L2-4", level: 2, type: "mcq", marks: 1, q: "Graph S→A 1, S→B 4, A→B 2, A→C 6, B→C 2, C→G 2, B→G 7 with h = (S 6, A 5, B 3, C 1, G 0). Greedy best-first from S returns the path", options: ["S–A–B–C–G, cost 7", "S–B–C–G, cost 8", "S–B–G, cost 11", "S–A–C–G, cost 9"], answer: 2,
      why: "Greedy looks only at h: B (3) beats A (5), and from B the goal has h = 0 — it never notices the costly 7-unit edge." },
    { id: "s7t02-L2-5", level: 2, type: "mcq", marks: 1, q: "Two admissible heuristics h₁ and h₂ satisfy h₂(n) ≥ h₁(n) for all n. Compared with h₁, A* with h₂", options: ["may return a worse path", "is no longer optimal", "expands no more nodes", "expands more nodes"], answer: 2,
      why: "Dominance: a more informed admissible heuristic prunes at least as much." },
    { id: "s7t02-L2-6", level: 2, type: "nat", marks: 1, q: "h₁ and h₂ are admissible with h₁(n) = 5 and h₂(n) = 8 at some node. The best admissible combined estimate at n is ______.", answer: 8, tol: 0.001,
      why: "max of admissible heuristics is admissible." },
    { id: "s7t02-L2-7", level: 2, type: "msq", marks: 2, q: "Which 8-puzzle heuristics are admissible?", options: ["number of misplaced tiles", "sum of Manhattan distances of tiles from their goal positions", "twice the Manhattan distance", "Manhattan distance plus 1"], answer: [0, 1],
      why: "Doubling or adding 1 can overestimate (h(goal) would be 1 > 0)." },

    // ---------- Level 3 (7) ----------
    { id: "s7t02-L3-1", level: 3, type: "nat", marks: 2, q: "Graph S→A 1, S→B 4, A→B 2, A→C 6, B→C 2, C→G 2, B→G 7 with h = (S 6, A 5, B 3, C 1, G 0). The cost of the path A* returns from S to G is ______.", answer: 7, tol: 0.001,
      why: "A* expands by lowest f = g + h and pops the goal at cost 7; every route through the direct S–B edge is costlier." },
    { id: "s7t02-L3-2", level: 3, type: "mcq", marks: 2, q: "Same graph and h. The order in which A* EXPANDS nodes (goal tested on expansion) is", options: ["S, A, B, C, G", "S, A, C, G", "S, B, C, G", "S, B, G"], answer: 0,
      why: "f never decreases along the expansion order: A (f 6) comes before B because the cheaper route to B runs through A, and the direct S–B entry (f 7) is never needed." },
    { id: "s7t02-L3-3", level: 3, type: "nat", marks: 2, q: "Same graph (S→A 1, S→B 4, A→B 2, A→C 6, B→C 2, C→G 2, B→G 7). The true optimal cost-to-go h*(A) is ______.", answer: 6, tol: 0.001,
      why: "A–B–C–G = 2 + 2 + 2 = 6 (A–C–G = 8)." },
    { id: "s7t02-L3-4", level: 3, type: "mcq", marks: 2, q: "Graph S→A 1, S→B 2, A→C 2, A→G 7, B→C 1, C→G 2 with h = (S 3, A 4, B 1, C 1, G 0). The heuristic is", options: ["both admissible and consistent", "consistent but not admissible", "admissible but not consistent", "neither"], answer: 2,
      why: "h* = (S 5, A 4, B 3, C 2, G 0), so every h ≤ h*; but on the edge A→C: h(A) = 4 > 2 + h(C) = 3." },
    { id: "s7t02-L3-5", level: 3, type: "mcq", marks: 1, q: "A* is run with a heuristic that OVERESTIMATES at some nodes. Which is guaranteed?", options: ["It expands more nodes than with an admissible heuristic", "It finds the optimal path", "It never terminates", "It still finds some path to the goal if one exists (finite graph)"], answer: 3,
      why: "Completeness survives on finite graphs; optimality does not." },
    { id: "s7t02-L3-6", level: 3, type: "nat", marks: 2, q: "A* with an admissible heuristic has optimal cost C* = 12. A frontier node has f = 14. The number of times A* will expand that node before returning the optimal goal is ______.", answer: 0, tol: 0.001,
      why: "A* never expands nodes with f > C* (admissible h)." },
    { id: "s7t02-L3-7", level: 3, type: "msq", marks: 2, q: "Which statements about A* are TRUE?", options: ["With a consistent heuristic, f-values along the expansion order never decrease", "A* tests the goal when a node is generated", "With h = h*, A* expands only nodes on an optimal path", "A*'s memory use is its main practical limitation"], answer: [0, 2, 3],
      why: "Testing on generation would return the first goal seen, not the cheapest." },

    // ---------- Level 4 (7) ----------
    { id: "s7t02-L4-1", level: 4, type: "nat", marks: 2, q: "Graph S→A 1, S→B 4, A→B 2, A→C 6, B→C 2, C→G 2, B→G 7. The heuristic is changed to h(A) = 9 (others S 6, B 3, C 1, G 0). The cost of the path A* now returns is ______.", answer: 8, tol: 0.001,
      why: "f(A) = 1 + 9 = 10 keeps A unexpanded while S–B–C–G = 4 + 2 + 2 = 8 reaches the goal — suboptimal because h(A) = 9 overestimates h*(A)." },
    { id: "s7t02-L4-2", level: 4, type: "mcq", marks: 2, q: "On an 8-move grid where diagonal moves cost 1, which heuristic is admissible?", options: ["|Δx| + |Δy| + 1", "Chebyshev distance max(|Δx|, |Δy|)", "Manhattan distance", "Euclidean distance"], answer: 1,
      why: "A diagonal move reduces both coordinates by 1, so the optimum is max(|Δx|, |Δy|); Manhattan and Euclidean overestimate." },
    { id: "s7t02-L4-3", level: 4, type: "mcq", marks: 2, q: "Weighted A* uses f = g + w·h with w = 2 and an admissible h. Its solution cost is guaranteed to be", options: ["at most C* + 2", "unbounded", "exactly C*", "at most 2 × C*"], answer: 3,
      why: "The returned cost is within a factor w of optimal." },
    { id: "s7t02-L4-4", level: 4, type: "nat", marks: 2, q: "Edge costs: P→Q 2, Q→R 3, R→Goal 4; h(Goal) = 0. The LARGEST consistent heuristic values give h(R) = 4, h(Q) = 7 and h(P) = ______.", answer: 9, tol: 0.001,
      why: "Consistency along the chain: h(P) ≤ 2 + h(Q) = 9 (equal to h* along this path)." },
    { id: "s7t02-L4-5", level: 4, type: "mcq", marks: 2, q: "Greedy best-first tree search on a graph with two nodes X and Y that both have small h and point to each other, neither being the goal", options: ["can oscillate between X and Y forever", "always finds the goal", "expands each node at most once", "finds the optimal path"], answer: 0,
      why: "Without an explored set it keeps picking the low-h neighbour." },
    { id: "s7t02-L4-6", level: 4, type: "nat", marks: 2, q: "A* with a consistent heuristic expanded nodes with f-values 5, 7, 7, 8, 9 before expanding the goal at f = 9. Over this run, the number of nodes expanded with f strictly GREATER than C* is ______.", answer: 0, tol: 0.001,
      why: "C* = 9; A* never expands f > C*." },
    { id: "s7t02-L4-7", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Heuristics derived from relaxed problems are admissible", "If h is admissible, then 0.5·h is admissible", "If h is admissible, then h + 1 is admissible", "The 8-puzzle Manhattan heuristic dominates the misplaced-tiles heuristic"], answer: [0, 1, 3],
      why: "Adding 1 overestimates at the goal (h(goal) = 1 > 0) and possibly elsewhere." },

    // ---------- Level 5 boss (8) ----------
    { id: "s7t02-L5-1", level: 5, type: "nat", marks: 1, q: "Node N has g = 3 and h = 5. The f-value of N is ______.", answer: 8, tol: 0.001,
      why: "f = g + h = 3 + 5 = 8." },
    { id: "s7t02-L5-2", level: 5, type: "mcq", marks: 1, q: "Which heuristic makes A* behave exactly like uniform-cost search?", options: ["h = h*", "h = 0", "h = g", "h = 1"], answer: 1,
      why: "h = 0 makes f = g, so A* orders nodes purely by path cost — exactly UCS." },
    { id: "s7t02-L5-3", level: 5, type: "nat", marks: 2, q: "Graph S→A 1, S→B 4, A→B 2, A→C 6, B→C 2, C→G 2, B→G 7 with h = (S 6, A 5, B 3, C 1, G 0). The f-value with which A* expands node C is ______.", answer: 6, tol: 0.001,
      why: "g(C) = 5 via S–A–B–C; f = 5 + h(C) = 5 + 1." },
    { id: "s7t02-L5-4", level: 5, type: "mcq", marks: 2, q: "A* expands nodes in the order S, A, B, C, G with f-values 6, 6, 6, 7, 8. The heuristic used is", options: ["certainly h = 0", "certainly inadmissible", "possibly consistent (f never decreases)", "certainly inconsistent"], answer: 2,
      why: "Non-decreasing f is what consistency guarantees; the trace is compatible with it." },
    { id: "s7t02-L5-5", level: 5, type: "nat", marks: 2, q: "8-puzzle: tiles 1, 3, 6 are out of place, at Manhattan distances 2, 1, 3 from their goal squares; every other tile is home. The Manhattan heuristic value is ______.", answer: 6, tol: 0.001,
      why: "2 + 1 + 3 (misplaced tiles would give 3)." },
    { id: "s7t02-L5-6", level: 5, type: "mcq", marks: 2, q: "Graph-search A* (closed set, no re-opening) is run with a heuristic that is admissible but NOT consistent. Which statement is TRUE?", options: ["It may return a suboptimal path, because a node can be closed with a non-optimal g", "It cannot terminate", "It is still guaranteed optimal", "It behaves like greedy search"], answer: 0,
      why: "Inconsistency lets a cheaper path to an already-closed node arrive later." },
    { id: "s7t02-L5-7", level: 5, type: "nat", marks: 2, q: "Edge N → M costs 4, h(M) = 10, h(N) = 15. The amount by which h(N) must be REDUCED to make this edge consistent is ______.", answer: 1, tol: 0.001,
      why: "Need h(N) ≤ 4 + 10 = 14." },
    { id: "s7t02-L5-8", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["A* with an admissible heuristic (tree search) is optimal", "Greedy best-first search is optimal when h is admissible", "IDA* uses an f-value threshold to achieve linear space", "A* expands nodes in non-decreasing order of f when h is consistent"], answer: [0, 2, 3],
      why: "Greedy ignores g and is not optimal even with a perfect-looking h." }
  ]
};

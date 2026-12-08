// Topic pack: s7t01 Uninformed search: BFS, DFS, UCS, iterative deepening  (Standard tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s7t01"] = {
  id: "s7t01",
  title: "Uninformed search: BFS, DFS, UCS, iterative deepening",
  whyItMatters: "Search is the first AI topic and GATE DA treats it concretely: the order nodes are expanded on a small tree, the cost uniform-cost search returns, how many nodes BFS versus iterative deepening generates, and which strategies are complete or optimal. Four algorithms, one comparison table, a few formulas.",

  surveyQuestions: [
    "What is a search problem (states, initial state, actions, transition, goal test, path cost), and what is the difference between a node and a state?",
    "How do BFS, DFS, UCS, depth-limited and iterative-deepening search differ in the frontier they use?",
    "Which strategies are complete, which are optimal, and under what conditions?",
    "What are the time and space complexities in terms of b, d and m, and why is DFS's space advantage so large?",
    "Why does iterative deepening cost only a constant factor more than BFS?",
    "How does the goal test timing (on generation vs on expansion) affect BFS and UCS?"
  ],

  mindmap: {
    label: "Uninformed search",
    children: [
      { label: "Problem formulation", children: [
        { label: "state space, initial state, actions, transition model" },
        { label: "goal test, step cost, path cost" },
        { label: "node = state + parent + action + depth + path cost" },
        { label: "frontier (open) + explored (closed) set" },
        { label: "b branching, d goal depth, m max depth" }
      ]},
      { label: "BFS", children: [
        { label: "FIFO queue; shallowest first" },
        { label: "complete (finite b)" },
        { label: "optimal iff step costs equal" },
        { label: "time & space O(b^d)" },
        { label: "goal test on generation saves a level" }
      ]},
      { label: "DFS", children: [
        { label: "LIFO stack; deepest first" },
        { label: "not complete in infinite spaces / with loops" },
        { label: "not optimal" },
        { label: "time O(b^m), space O(bm)" }
      ]},
      { label: "UCS", children: [
        { label: "priority queue by path cost g(n)" },
        { label: "complete & optimal for step cost ≥ ε > 0" },
        { label: "goal test on expansion" },
        { label: "O(b^{1+⌊C*/ε⌋})" },
        { label: "= BFS when all costs equal; = Dijkstra" }
      ]},
      { label: "Depth-limited & IDS", children: [
        { label: "DLS: DFS with limit ℓ; incomplete if ℓ < d" },
        { label: "IDS: DLS for ℓ = 0, 1, 2, …" },
        { label: "complete, optimal (unit costs), space O(bd), time O(b^d)" },
        { label: "nodes generated Σ (d − k + 1) b^k ≈ b^d · b/(b−1)" },
        { label: "preferred when space matters and d unknown" }
      ]},
      { label: "Bidirectional", children: [
        { label: "search from both ends; O(b^{d/2})" },
        { label: "needs invertible actions" }
      ]}
    ]
  },

  notes: [
    { cue: "Formulation and the generic algorithm", items: [
      { t: "def", x: "A search problem has a state space, an initial state, a set of actions with a transition model, a goal test and a path-cost function (sum of step costs). A search NODE wraps a state with its parent, the action that produced it, its depth and its path cost g(n); many nodes can share one state. Tree search generates successors of frontier nodes; graph search additionally keeps an explored set so each state is expanded at most once. Measures: completeness (finds a solution when one exists), optimality (finds a least-cost solution), time (nodes generated) and space (nodes stored), in terms of branching factor b, shallowest goal depth d and maximum depth m." },
      { t: "trap", x: "'Expanding' a node means generating its children; the frontier is what is waiting. A goal test applied when a node is GENERATED (BFS) saves exploring the goal's whole level; UCS must test on EXPANSION, otherwise a costlier goal found earlier could be returned. Counting questions depend on this convention — read it from the question." }
    ]},
    { cue: "BFS and DFS", items: [
      { t: "formula", x: "Breadth-first search uses a FIFO queue, expanding the shallowest node first. It is complete when b is finite and optimal only when every step costs the same (it finds the shallowest goal, which is then the cheapest). Time and space are both O(b^d) (O(b^{d+1}) if the goal is tested on expansion): the frontier holds an entire level. Depth-first search uses a LIFO stack (or recursion), expanding the deepest node: time O(b^m), space only O(b·m) (one path plus siblings), not optimal, and incomplete in infinite spaces or with cycles unless cycle checking is added." },
      { t: "example", x: "Tree: root R with children P, Q (left to right); P has children T, U; Q has children V, W; W is the goal. BFS expansion order R, P, Q, T, U, V, then W is found (6 expansions; generated 7). DFS left-first: R, P, T, U, Q, V, W (7 expansions). Nodes BFS stores at its peak: one full level — for b = 10, d = 3 that is up to 1,000 nodes at depth 3 while DFS keeps only about b·m = 30." },
      { t: "trap", x: "BFS is NOT optimal with unequal step costs — it can return a shallower but costlier path. DFS can be lucky and faster than BFS, but with the goal on the far right of a deep tree it visits everything. Graph-search DFS with an explored set is complete in finite spaces. The space of BFS is its real limit: 10 million nodes per GB disappears fast at b = 10." }
    ]},
    { cue: "Uniform-cost search", items: [
      { t: "formula", x: "UCS expands the frontier node with the lowest path cost g(n) (priority queue). With every step cost ≥ ε > 0 it is complete and optimal; it is Dijkstra's algorithm with a goal test. Time and space O(b^{1+⌊C*/ε⌋}) where C* is the optimal cost — can be far worse than BFS when many small steps exist. With all step costs equal, UCS expands in the same order as BFS. The goal is tested when a node is popped (expanded), and a state already expanded is not re-expanded." },
      { t: "example", x: "Directed graph: S→A 1, S→B 4, A→C 3, A→D 1, D→G 6, B→G 3, C→G 2. UCS from S: pop S (0); A (1); D (2); B (4); C (4); then G at cost 6 via S–A–C–G. Note G was first generated via D at cost 8 and via B at cost 7, but UCS waits until the cheapest version, 6, reaches the front." },
      { t: "trap", x: "Zero-cost steps can make UCS loop forever (hence the ε requirement). Expanding in g-order means the first goal POPPED is optimal; the first goal GENERATED need not be. Negative step costs break UCS and Dijkstra entirely." }
    ]},
    { cue: "Depth-limited and iterative deepening", items: [
      { t: "def", x: "Depth-limited search is DFS that treats nodes at depth ℓ as having no successors: complete only if ℓ ≥ d, never optimal in general, space O(bℓ). Iterative deepening (IDS) runs DLS with ℓ = 0, 1, 2, … until a goal is found: complete (finite b), optimal with unit step costs (finds the shallowest goal), space O(b·d) like DFS, time O(b^d) like BFS. It is the preferred uninformed strategy for large spaces when the depth is unknown." },
      { t: "formula", x: "Nodes generated by IDS (not counting the root re-generations separately): the depth-k nodes are regenerated d − k + 1 times, so N_IDS = Σ_{k=0}^{d} (d − k + 1)·b^k, versus N_BFS = Σ_{k=0}^{d} b^k. For b = 10, d = 3: IDS 4 + 30 + 200 + 1000 = 1,234 versus BFS 1,111 — only 11 % more. For b = 2, d = 4: IDS 5 + 8 + 12 + 16 + 16 = 57 versus 31. The overhead ratio tends to b/(b − 1): large b makes repetition negligible because the last level dominates." },
      { t: "trap", x: "IDS repeats shallow work but its cost is dominated by the deepest level, exactly as BFS's is — that is why 'wasteful' IDS is asymptotically as fast as BFS while using linear space. Bidirectional search runs two searches meeting in the middle: O(b^{d/2}) time and space when actions are invertible and the goal is explicit, but it needs an efficient frontier intersection test." }
    ]}
  ],

  summary: "Problem: states, initial, actions/transitions, goal test, path cost; node ≠ state; frontier + explored. BFS: FIFO, complete (finite b), optimal only with equal costs, time & space O(b^d). DFS: LIFO, O(b^m) time, O(bm) space, not optimal, incomplete with loops/infinite depth. UCS: pop lowest g, goal test on expansion, complete & optimal with step cost ≥ ε > 0, O(b^{1+⌊C*/ε⌋}), = BFS with equal costs. DLS: DFS to depth ℓ, incomplete if ℓ < d. IDS: DLS for ℓ = 0, 1, …; complete, optimal (unit costs), space O(bd), time O(b^d); nodes Σ(d − k + 1)b^k ≈ b/(b − 1) times BFS. Bidirectional O(b^{d/2}).",

  examples: [
    { q: "Tree with branching factor 3 and the single goal at depth 3 (rightmost leaf). How many nodes does BFS generate before finding the goal (goal tested on generation, whole tree generated level by level), and how many does IDS generate in total?",
      a: "BFS: 1 + 3 + 9 + 27 = 40. IDS: Σ (d − k + 1)·3^k for k = 0..3 = 4 + 9 + 18 + 27 = 58." },
    { q: "Directed graph: S→A 2, S→B 1, B→C 1, C→A 1, A→G 5, C→G 6, B→G 9. What cost and path does UCS return? Would BFS (counting edges) return the same path?",
      a: "UCS: A is reached at cost 2 (directly) before the S–B–C–A route (cost 3) matters; A→G gives 7, C→G gives 2 + 6 = 8, B→G gives 10. Answer: cost 7 via S–A–G. BFS finds the fewest-edge path S–A–G (2 edges) — the same here, by coincidence; with S→A costing 20 BFS would still choose it while UCS would not." },
    { q: "A state space has b = 4 and a goal at depth d = 6; the deepest path has m = 20. Compare the worst-case space of BFS, DFS and IDS (order of magnitude).",
      a: "BFS: O(b^d) = 4⁶ = 4,096 nodes. DFS: O(b·m) = 80. IDS: O(b·d) = 24. DFS and IDS are linear in depth; BFS is exponential." }
  ],

  videos: [
    { title: "MIT OCW 6.034 Artificial Intelligence — Lecture 4: Search: Depth-First, Hill Climbing, Beam (Winston)", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/", note: "Hand-run BFS/DFS with the classic 'node vs path' bookkeeping." },
    { title: "NPTEL — Artificial Intelligence: Search Methods for Problem Solving (Deepak Khemani, IIT Madras)", url: "https://onlinecourses.nptel.ac.in/noc22_cs88/preview", note: "Weeks on blind search: BFS, DFS, DFID, cost analyses." },
    { title: "UC Berkeley CS188 Intro to AI — Search lectures (uninformed search, UCS)", url: "https://inst.eecs.berkeley.edu/~cs188/", note: "Slides and recorded lectures with the b, d, m comparison table." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'search: informed, uninformed'." }
  ],

  flashcards: [
    { f: "Components of a search problem", b: "states, initial state, actions, transition model, goal test, path cost" },
    { f: "Node vs state", b: "a node is a state plus parent, action, depth and path cost; one state can have many nodes" },
    { f: "BFS frontier / completeness / optimality", b: "FIFO queue; complete (finite b); optimal only with equal step costs" },
    { f: "BFS time and space", b: "O(b^d) both (frontier holds a whole level)" },
    { f: "DFS frontier / time / space", b: "LIFO stack; O(b^m) time; O(b·m) space" },
    { f: "Is DFS complete? optimal?", b: "complete only in finite spaces with cycle checking; never optimal in general" },
    { f: "UCS expands by", b: "lowest path cost g(n); goal tested when popped" },
    { f: "UCS optimality condition", b: "every step cost ≥ ε > 0" },
    { f: "UCS complexity", b: "O(b^{1+⌊C*/ε⌋})" },
    { f: "UCS with equal step costs", b: "same expansion order as BFS" },
    { f: "Depth-limited search completeness", b: "only if the limit ℓ ≥ d" },
    { f: "IDS properties", b: "complete, optimal with unit costs, space O(bd), time O(b^d)" },
    { f: "Nodes generated by IDS", b: "Σ_{k=0}^{d} (d − k + 1)·b^k, about b/(b − 1) times BFS" },
    { f: "Why IDS is cheap despite repetition", b: "the deepest level dominates the count (geometric growth)" },
    { f: "Bidirectional search complexity", b: "O(b^{d/2}) time and space; needs invertible actions" }
  ],

  questions: [
    // ---------- Level 1 (6) ----------
    { id: "s7t01-L1-1", level: 1, type: "mcq", marks: 1, q: "Breadth-first search manages its frontier as a", options: ["priority queue by path cost", "queue (FIFO)", "priority queue by heuristic", "stack (LIFO)"], answer: 1,
      why: "Shallowest nodes are expanded first." },
    { id: "s7t01-L1-2", level: 1, type: "mcq", marks: 1, q: "Uniform-cost search expands the frontier node with the smallest", options: ["heuristic value h(n)", "depth", "number of children", "path cost g(n)"], answer: 3,
      why: "It is Dijkstra's algorithm with a goal test." },
    { id: "s7t01-L1-3", level: 1, type: "nat", marks: 1, q: "A tree has branching factor 3. The number of nodes at depth 4 is ______.", answer: 81, tol: 0.001,
      why: "Each node at depth 3 has 3 children: 3⁴ = 81 nodes at depth 4." },
    { id: "s7t01-L1-4", level: 1, type: "mcq", marks: 1, q: "The space complexity of depth-first search on a tree with branching factor b and maximum depth m is", options: ["O(b^d)", "O(b^m)", "O(b·m)", "O(m)"], answer: 2,
      why: "It stores one path and the unexpanded siblings along it." },
    { id: "s7t01-L1-5", level: 1, type: "mcq", marks: 1, q: "BFS is guaranteed to return an optimal solution when", options: ["all step costs are equal", "the goal is unique", "the heuristic is admissible", "the tree is finite"], answer: 0,
      why: "Then the shallowest goal is also the cheapest." },
    { id: "s7t01-L1-6", level: 1, type: "nat", marks: 1, q: "Iterative deepening with limits 0, 1, 2, … finds a goal at depth 5. The number of depth-limited searches it runs is ______.", answer: 6, tol: 0.001,
      why: "Limits 0 through 5." },

    // ---------- Level 2 (7) ----------
    { id: "s7t01-L2-1", level: 2, type: "mcq", marks: 1, q: "Tree: root A has children B, C (left to right); B has children D, E, F; C has children G, H. H is the goal. Left-first DFS expands nodes in the order", options: ["A, B, C, D, E, F, G, H", "A, C, H", "A, B, D, E, F, C, G, H", "A, B, D, C, G, H"], answer: 2,
      why: "Depth first: B's whole subtree (D, E, F) is finished before C is touched; the level-by-level order is BFS." },
    { id: "s7t01-L2-2", level: 2, type: "nat", marks: 1, q: "Same tree (A → B, C; B → D, E, F; C → G, H; goal H, tested on expansion). BFS expands ______ nodes before expanding H (count the expansions of non-goal nodes).", answer: 7, tol: 0.001,
      why: "A, B, C, D, E, F, G are expanded level by level; H is the eighth node popped." },
    { id: "s7t01-L2-3", level: 2, type: "mcq", marks: 1, q: "Which strategy is complete AND optimal with unit step costs while using only O(bd) space?", options: ["iterative deepening", "DFS", "BFS", "depth-limited search"], answer: 0,
      why: "IDS combines DFS's space with BFS's guarantees." },
    { id: "s7t01-L2-4", level: 2, type: "nat", marks: 1, q: "BFS generates every node up to and including depth 3 in a tree with branching factor 4. The number of nodes generated is ______.", answer: 85, tol: 0.001,
      why: "1 + 4 + 16 + 64." },
    { id: "s7t01-L2-5", level: 2, type: "mcq", marks: 1, q: "Depth-limited search with limit ℓ = 3 is run on a problem whose shallowest goal is at depth 5. It", options: ["finds the goal", "finds a deeper goal", "loops forever", "fails — the goal is beyond the limit"], answer: 3,
      why: "Nodes at depth 3 are treated as leaves." },
    { id: "s7t01-L2-6", level: 2, type: "mcq", marks: 1, q: "UCS can fail to terminate when", options: ["the goal is at depth 1", "some step costs are zero", "all step costs are equal", "the branching factor is 2"], answer: 1,
      why: "Zero-cost cycles keep producing equally cheap nodes." },
    { id: "s7t01-L2-7", level: 2, type: "msq", marks: 2, q: "Which statements about DFS are TRUE?", options: ["It may never terminate on an infinite state space", "Its space requirement is linear in the depth", "It always returns the shallowest goal", "It can be made complete on finite graphs with an explored set"], answer: [0, 1, 3],
      why: "DFS returns whatever goal it hits first, not the shallowest." },

    // ---------- Level 3 (7) ----------
    { id: "s7t01-L3-1", level: 3, type: "nat", marks: 2, q: "Directed graph: S→A 2, S→B 5, A→C 2, A→D 4, C→G 5, D→G 1, B→G 3. The cost of the path returned by UCS from S to G is ______.", answer: 7, tol: 0.001,
      why: "S–A–D–G = 2 + 4 + 1 = 7; the alternatives cost 8 (S–B–G) and 9 (S–A–C–G)." },
    { id: "s7t01-L3-2", level: 3, type: "nat", marks: 2, q: "Branching factor 4, goal at depth 3. Iterative deepening generates Σ (d − k + 1)·b^k nodes in total: ______.", answer: 112, tol: 0.001,
      why: "4·1 + 3·4 + 2·16 + 1·64 = 4 + 12 + 32 + 64 = 112." },
    { id: "s7t01-L3-3", level: 3, type: "mcq", marks: 2, q: "Directed graph: S→A 4, S→B 1, B→C 1, C→A 1, A→G 4, C→G 7, B→G 10. UCS returns the path", options: ["S–A–G with cost 8", "S–B–C–G with cost 9", "S–B–C–A–G with cost 7", "S–B–G with cost 11"], answer: 2,
      why: "A is reached more cheaply through S–B–C–A (cost 3) than directly (4); from A the goal costs 4 more, total 7 — the fewest-edge path S–A–G is not the cheapest." },
    { id: "s7t01-L3-4", level: 3, type: "mcq", marks: 1, q: "With all step costs equal to 1, uniform-cost search expands nodes in the same order as", options: ["iterative deepening", "bidirectional search", "BFS", "DFS"], answer: 2,
      why: "g(n) equals depth." },
    { id: "s7t01-L3-5", level: 3, type: "nat", marks: 2, q: "Branching factor 5, goal depth 3. The ratio (nodes generated by IDS)/(nodes generated by BFS), both counting all nodes up to depth 3, is ______. (3 decimal places)", answer: 1.244, tol: 0.003,
      why: "IDS 4 + 15 + 50 + 125 = 194; BFS 1 + 5 + 25 + 125 = 156; 194/156 = 1.244 ≈ b/(b − 1)." },
    { id: "s7t01-L3-6", level: 3, type: "mcq", marks: 2, q: "A problem has b = 10, shallowest goal d = 8, and 1 GB of memory holding about 10⁷ nodes. Which strategy is the practical choice?", options: ["iterative deepening (space ~80 nodes, time ~10⁸)", "none; the problem is unsolvable", "depth-limited search with ℓ = 4", "BFS (needs ~10⁸ nodes at depth 8)"], answer: 0,
      why: "IDS matches BFS's time with linear space; BFS's frontier would not fit." },
    { id: "s7t01-L3-7", level: 3, type: "msq", marks: 2, q: "Which statements about UCS are TRUE?", options: ["It is optimal when every step cost is at least some ε > 0", "The first goal node generated is always optimal", "It tests the goal when a node is expanded (popped)", "It reduces to BFS when all step costs are equal"], answer: [0, 2, 3],
      why: "The first goal GENERATED may be beaten by a cheaper path found later; only the first goal POPPED is optimal." },

    // ---------- Level 4 (7) ----------
    { id: "s7t01-L4-1", level: 4, type: "nat", marks: 2, q: "Branching factor 3, goal at depth 4. Iterative deepening generates ______ nodes in total (Σ (d − k + 1)·3^k).", answer: 179, tol: 0.001,
      why: "5 + 12 + 27 + 54 + 81 = 179 (BFS: 121)." },
    { id: "s7t01-L4-2", level: 4, type: "mcq", marks: 2, q: "In a graph where S→G costs 10 and S→A→B→G costs 1 + 1 + 1 = 3, BFS (goal tested on generation) returns", options: ["S–A–B–G, cost 3", "either, chosen at random", "no path", "S–G, cost 10 — the fewest-edge path"], answer: 3,
      why: "BFS minimises edges, not cost; it generates G as S's child immediately." },
    { id: "s7t01-L4-3", level: 4, type: "nat", marks: 2, q: "UCS runs on a graph with optimal cost C* = 10 and minimum step cost ε = 2, branching factor 3. The worst-case bound O(b^{1+⌊C*/ε⌋}) evaluates to ______.", answer: 729, tol: 0.001,
      why: "⌊C*/ε⌋ = ⌊10/2⌋ = 5, so the bound is 3^{1+5} = 3⁶ = 729." },
    { id: "s7t01-L4-4", level: 4, type: "mcq", marks: 2, q: "Bidirectional search on a problem with b = 10 and d = 6 explores about", options: ["10⁶ nodes", "10¹² nodes", "2 × 10³ nodes instead of 10⁶", "60 nodes"], answer: 2,
      why: "Two searches of depth 3: 2 · b^{d/2}." },
    { id: "s7t01-L4-5", level: 4, type: "mcq", marks: 2, q: "A state space contains cycles and the goal is reachable. Tree-search DFS (no explored set)", options: ["may loop forever and never find the goal", "runs in O(b·d) time", "finds the shortest path", "always finds the goal"], answer: 0,
      why: "Without cycle checking DFS can revisit states endlessly." },
    { id: "s7t01-L4-6", level: 4, type: "nat", marks: 2, q: "A tree with b = 5 and a goal at depth 3. BFS tests the goal on EXPANSION (when popped) and the goal is the LAST node at its level. The number of nodes generated before the goal is popped, including the root, is ______.", answer: 776, tol: 0.001,
      why: "All nodes through depth 3 (1 + 5 + 25 + 125 = 156) plus the children of the 124 other depth-3 nodes expanded before the goal (124 × 5 = 620): 776 — the cost of testing on expansion." },
    { id: "s7t01-L4-7", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["IDS repeats the shallow levels many times but is only a constant factor slower than BFS", "DLS with ℓ = d is complete", "BFS with goal test on generation must generate all of level d + 1 before it can stop", "IDS is optimal for arbitrary positive step costs"], answer: [0, 1],
      why: "Testing on generation lets BFS stop as soon as the goal is generated at level d, so level d + 1 is never built; IDS, like BFS, is optimal only for unit (equal) costs." },

    // ---------- Level 5 boss (8) ----------
    { id: "s7t01-L5-1", level: 5, type: "nat", marks: 1, q: "A tree has b = 4. Nodes at depth 0 through 2 total ______.", answer: 21, tol: 0.001,
      why: "Depths 0, 1, 2 hold 1, 4 and 16 nodes: 21 in total." },
    { id: "s7t01-L5-2", level: 5, type: "mcq", marks: 1, q: "Which strategy has exponential space complexity?", options: ["iterative deepening", "DFS", "depth-limited search", "BFS"], answer: 3,
      why: "BFS keeps a whole level in the frontier." },
    { id: "s7t01-L5-3", level: 5, type: "nat", marks: 2, q: "Directed graph: S→A 2, S→B 5, A→C 2, A→D 4, C→G 5, D→G 1, B→G 3. Under UCS, the path cost at which node B is EXPANDED is ______.", answer: 5, tol: 0.001,
      why: "Nodes pop in cost order S (0), A (2), C (4), B (5), D (6), G (7); B is expanded at its path cost 5." },
    { id: "s7t01-L5-4", level: 5, type: "mcq", marks: 2, q: "Graph: S→A cost 1, A→S cost 1 (a 2-cycle), S→G cost 5. Tree-search UCS", options: ["returns S–A–S–G", "still returns S–G with cost 5, because cycle nodes have growing cost and G at 5 is popped first", "loops forever", "returns cost 2"], answer: 1,
      why: "Cycle paths cost 2, 4, 6, … ; G at cost 5 is popped before the cost-6 cycle node." },
    { id: "s7t01-L5-5", level: 5, type: "nat", marks: 2, q: "Branching factor 2, goal at depth 6, unit costs. The number of nodes at the goal's level that IDS generates during its FINAL iteration (ℓ = 6) is ______.", answer: 64, tol: 0.001,
      why: "2⁶ — the last level is generated exactly once." },
    { id: "s7t01-L5-6", level: 5, type: "mcq", marks: 2, q: "Which pair of strategies expands nodes in the same order on a finite tree with unit step costs (ignoring the goal test timing)?", options: ["DFS and BFS", "BFS and UCS", "IDS and BFS", "DFS and UCS"], answer: 1,
      why: "With unit costs, g(n) = depth, so UCS's priority order is BFS's level order." },
    { id: "s7t01-L5-7", level: 5, type: "nat", marks: 2, q: "Tree with b = 3, goal at depth 2 (goal is the rightmost node of its level, tested on generation). BFS generates nodes level by level, left to right, and stops as soon as the goal is generated. The number of nodes generated INCLUDING the root and the goal is ______.", answer: 13, tol: 0.001,
      why: "1 + 3 + 9: the goal is the 9th node at depth 2, so the whole level is generated." },
    { id: "s7t01-L5-8", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Dijkstra's algorithm and UCS differ mainly in that UCS stops at the first goal popped", "Negative step costs break the optimality of UCS", "DFS is optimal when the goal is unique", "Graph search keeps an explored set so each state is expanded at most once"], answer: [0, 1, 3],
      why: "A unique goal does not make DFS's first-found path the cheapest." }
  ]
};

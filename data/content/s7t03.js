// Topic pack: s7t03 Adversarial search: minimax, alpha-beta pruning  (Standard tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s7t03"] = {
  id: "s7t03",
  title: "Adversarial search: minimax, alpha-beta pruning",
  whyItMatters: "Game trees are a guaranteed GATE DA style: compute the minimax value of a small tree, say which leaves alpha-beta skips (left-to-right), or state the best-case complexity. The rules are mechanical — MAX picks the largest child, MIN the smallest, and a branch is cut as soon as α ≥ β.",

  surveyQuestions: [
    "How is a two-player zero-sum game formulated (states, players, actions, terminal utility), and what does the minimax value mean?",
    "How are values propagated up a game tree, and what is the complexity of full minimax?",
    "What do α and β represent, when is a branch pruned, and why does pruning never change the root value?",
    "How does move ordering change the number of nodes alpha-beta examines (best case O(b^{m/2}))?",
    "What are depth cutoffs, evaluation functions and the horizon effect?",
    "How does expectiminimax handle chance nodes?"
  ],

  mindmap: {
    label: "Adversarial search",
    children: [
      { label: "Game formulation", children: [
        { label: "two players MAX and MIN, zero-sum, perfect information" },
        { label: "terminal utility from MAX's view" },
        { label: "game tree: alternating levels" }
      ]},
      { label: "Minimax", children: [
        { label: "MAX node = max of children; MIN node = min" },
        { label: "depth-first, complete, optimal vs optimal opponent" },
        { label: "time O(b^m), space O(bm)" },
        { label: "value = guaranteed outcome against best play" }
      ]},
      { label: "Alpha-beta", children: [
        { label: "α = best value MAX can guarantee so far (lower bound)" },
        { label: "β = best value MIN can guarantee so far (upper bound)" },
        { label: "prune when α ≥ β" },
        { label: "same root value as minimax" },
        { label: "best ordering O(b^{m/2}); random ≈ O(b^{3m/4})" },
        { label: "evaluate left to right as asked" }
      ]},
      { label: "Practical", children: [
        { label: "depth limit + evaluation function (heuristic)" },
        { label: "horizon effect, quiescence search" },
        { label: "iterative deepening for move ordering" },
        { label: "transposition tables" }
      ]},
      { label: "Chance", children: [
        { label: "expectiminimax: chance node = expected value" },
        { label: "needs evaluation values on an interval scale" }
      ]}
    ]
  },

  notes: [
    { cue: "Minimax", items: [
      { t: "def", x: "A two-player, zero-sum, perfect-information game is a tree whose levels alternate between MAX (who wants a high terminal utility) and MIN (who wants it low). The minimax value of a node is the utility MAX can guarantee from it assuming both play optimally: a terminal node's utility; at a MAX node the maximum of the children's values; at a MIN node the minimum. The algorithm is a depth-first traversal: time O(b^m) and space O(bm) for branching factor b and depth m. The minimax decision at the root is the move to the child with the best value." },
      { t: "example", x: "Root MAX with three MIN children whose leaves are (3, 12, 8), (2, 4, 6), (14, 5, 2). MIN values: 3, 2, 2. Root value max(3, 2, 2) = 3; MAX plays the first move. Note that the 14 is irrelevant: MIN would never allow it." },
      { t: "trap", x: "Minimax assumes an optimal opponent; against a weak opponent it is still safe but not necessarily the most profitable. Utilities are from MAX's point of view throughout — MIN minimises MAX's score, it does not maximise a separate score. Ties: either child gives the same value." }
    ]},
    { cue: "Alpha-beta pruning", items: [
      { t: "formula", x: "Alpha-beta runs minimax while carrying two bounds down the recursion: α = the best (highest) value MAX is already guaranteed somewhere along the path to the root; β = the best (lowest) value MIN is already guaranteed. At a MAX node, after each child, α = max(α, value); at a MIN node, β = min(β, value). As soon as α ≥ β at any node, the remaining children are pruned — the node can never be chosen by the ancestor that owns the other bound. Initial call: α = −∞, β = +∞. The root value is identical to minimax; only the work changes." },
      { t: "example", x: "Same tree, left to right. First MIN child: leaves 3, 12, 8 → value 3; root α = 3. Second MIN child: first leaf 2 → β = 2 ≤ α = 3 → prune the leaves 4 and 6. Third MIN child: leaves 14 (β = 14), 5 (β = 5), 2 (β = 2 ≤ α) — the last leaf is evaluated before the bound bites, so nothing is skipped there. Total leaves examined: 7 of 9; root value 3." },
      { t: "example", x: "Depth-3 tree (MAX, MIN, MAX, leaves): [[2, 3], [5, 9]] under the first MIN node and [[0, 1], [7, 5]] under the second. Left MIN: first MAX child → 3 (β = 3); second MAX child: leaf 5 ≥ β → prune 9; MIN value 3; root α = 3. Right MIN: first MAX child → max(0, 1) = 1 ≤ α → prune the whole [7, 5] subtree. Root value 3; leaves examined 5 of 8." },
      { t: "trap", x: "Pruning depends on evaluation ORDER: visiting the best child first prunes the most. With perfect ordering alpha-beta examines about O(b^{m/2}) leaves — it can search twice as deep as minimax for the same cost; with random ordering roughly O(b^{3m/4}). The pruned subtrees are never evaluated, so their values can be anything — a question that asks 'which leaves are not examined' has a unique answer only once the left-to-right order is fixed. α and β are inherited by children; a node's own bound updates do not flow back up except through its returned value." }
    ]},
    { cue: "Real games: cutoffs, evaluation, chance", items: [
      { t: "def", x: "Real game trees are too deep, so search stops at a depth limit and applies an evaluation function (a heuristic estimate of utility, e.g. material balance in chess) to non-terminal nodes. The HORIZON EFFECT: a disaster just beyond the cutoff is invisible; quiescence search extends the search in volatile positions (captures) until the position is 'quiet'. Iterative deepening supplies move ordering from shallower searches, improving alpha-beta's pruning; transposition tables cache positions reached by different move orders." },
      { t: "formula", x: "Games with chance (dice): expectiminimax adds CHANCE nodes whose value is the probability-weighted average of their children: value = Σ P(outcome)·value(child). Because averages are taken, evaluation functions must be on an interval scale (not just order-preserving), unlike minimax where any monotone transformation gives the same decisions. Chance node with children 6 (prob 1/3) and 9 (prob 2/3): value 8." }
    ]}
  ],

  summary: "Minimax: MAX = max of children, MIN = min; depth-first, O(b^m) time, O(bm) space; value = outcome against optimal play. Alpha-beta: α = MAX's guaranteed lower bound, β = MIN's upper bound, inherited down; update α at MAX nodes, β at MIN nodes; prune when α ≥ β; same root value as minimax; best ordering ≈ O(b^{m/2}) (double depth), random ≈ O(b^{3m/4}); result depends on evaluation order. Practical: depth cutoff + evaluation function, horizon effect, quiescence, iterative deepening for ordering, transposition tables. Chance nodes: expectiminimax takes expected values; needs interval-scale evaluations.",

  examples: [
    { q: "Root MAX with MIN children whose leaves are (4, 8), (9, 3), (2, 6). Give the minimax value and run alpha-beta left to right, listing the pruned leaves.",
      a: "MIN values 4, 3, 2 → root 4 (first move). Alpha-beta: first child → 4, α = 4. Second: leaf 9 (β = 9), leaf 3 (β = 3 ≤ α) — both leaves had to be seen, no pruning. Third: leaf 2 → β = 2 ≤ 4 → prune leaf 6. Leaves examined 5 of 6; pruned: the 6." },
    { q: "A game tree has b = 4 and depth m = 6. Roughly how many leaves does minimax examine, and alpha-beta with perfect ordering?",
      a: "Minimax: 4⁶ = 4,096. Perfect-ordering alpha-beta: about 4^{6/2} = 4³ = 64 — the same effort buys roughly twice the depth." },
    { q: "Root MAX with three MIN children; their leaves are (6, 2), (5, 9), (3, 8). Minimax value and the number of leaves alpha-beta evaluates (left to right)?",
      a: "MIN values 2, 5, 3 → root 5. Alpha-beta: first child 2 (α = 2); second child: 5 (β = 5 > α), 9 → value 5, α = 5; third child: leaf 3 → β = 3 ≤ α → prune 8. Five leaves of six." }
  ],

  videos: [
    { title: "MIT OCW 6.034 — Lecture 6: Search: Games, Minimax, and Alpha-Beta (Winston)", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/", note: "Alpha-beta traced by hand with the classic 'deep cutoff' example." },
    { title: "NPTEL — Artificial Intelligence: Search Methods for Problem Solving (Khemani): game playing week", url: "https://onlinecourses.nptel.ac.in/noc22_cs88/preview", note: "Minimax, alpha-beta, SSS* in the GATE framing." },
    { title: "UC Berkeley CS188 — Adversarial search lectures (minimax, alpha-beta, expectimax)", url: "https://inst.eecs.berkeley.edu/~cs188/", note: "Pacman-flavoured, with the ordering analysis." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'adversarial search'." }
  ],

  flashcards: [
    { f: "Minimax value of a node", b: "terminal: utility; MAX node: max of children; MIN node: min of children" },
    { f: "Minimax complexity", b: "time O(b^m), space O(bm) (depth-first)" },
    { f: "Minimax assumption", b: "both players play optimally; utilities are MAX's" },
    { f: "α in alpha-beta", b: "best value MAX can already guarantee on the current path (lower bound)" },
    { f: "β in alpha-beta", b: "best value MIN can already guarantee on the current path (upper bound)" },
    { f: "Pruning condition", b: "α ≥ β — the remaining children cannot affect the decision" },
    { f: "Where α and β are updated", b: "α at MAX nodes, β at MIN nodes; both passed down to children" },
    { f: "Does alpha-beta change the root value?", b: "never — only the amount of work" },
    { f: "Alpha-beta with perfect move ordering", b: "O(b^{m/2}) leaves ⇒ roughly double the searchable depth" },
    { f: "Alpha-beta with random ordering", b: "about O(b^{3m/4})" },
    { f: "Horizon effect", b: "a decisive event just beyond the depth cutoff is missed; quiescence search mitigates it" },
    { f: "Evaluation function", b: "heuristic utility estimate applied at the depth cutoff" },
    { f: "Expectiminimax chance node value", b: "Σ P(outcome) × value(child)" },
    { f: "Why interval-scale evaluations for expectiminimax?", b: "averages change decisions under non-linear rescaling; minimax only needs order" },
    { f: "Iterative deepening in game search", b: "cheap shallow searches provide move ordering that improves pruning" }
  ],

  questions: [
    // ---------- Level 1 (6) ----------
    { id: "s7t03-L1-1", level: 1, type: "nat", marks: 1, q: "A MIN node has children with values 7, 3, 9. Its minimax value is ______.", answer: 3, tol: 0.001,
      why: "MIN chooses the smallest." },
    { id: "s7t03-L1-2", level: 1, type: "mcq", marks: 1, q: "In alpha-beta pruning, a branch is cut off when", options: ["α < β", "β = +∞", "α ≥ β", "α = 0"], answer: 2,
      why: "The subtree cannot change the ancestor's decision." },
    { id: "s7t03-L1-3", level: 1, type: "nat", marks: 1, q: "Root MAX with two MIN children whose leaves are (3, 5) and (2, 9). The minimax value of the root is ______.", answer: 3, tol: 0.001,
      why: "MIN values 3 and 2; MAX takes 3." },
    { id: "s7t03-L1-4", level: 1, type: "mcq", marks: 1, q: "The time complexity of full minimax on a tree with branching factor b and depth m is", options: ["O(b^{m/2})", "O(b·m)", "O(m^b)", "O(b^m)"], answer: 3,
      why: "Every leaf is visited." },
    { id: "s7t03-L1-5", level: 1, type: "mcq", marks: 1, q: "Alpha-beta pruning returns", options: ["exactly the minimax value", "an approximation of the minimax value", "a value at least as large as minimax", "the value of the first leaf"], answer: 0,
      why: "Only irrelevant subtrees are skipped." },
    { id: "s7t03-L1-6", level: 1, type: "nat", marks: 1, q: "A chance node has children worth 10 (probability 0.3) and 20 (probability 0.7). Its expectiminimax value is ______.", answer: 17, tol: 0.001,
      why: "Expected value: 0.3 × 10 + 0.7 × 20 = 3 + 14 = 17." },

    // ---------- Level 2 (7) ----------
    { id: "s7t03-L2-1", level: 2, type: "nat", marks: 1, q: "Root MAX with MIN children whose leaves are (5, 9), (8, 2), (3, 7). The minimax value of the root is ______.", answer: 5, tol: 0.001,
      why: "MIN values 5, 2, 3; MAX takes 5." },
    { id: "s7t03-L2-2", level: 2, type: "mcq", marks: 1, q: "Same tree (leaves (5, 9), (8, 2), (3, 7)), alpha-beta left to right. The leaf that is NOT examined is", options: ["9", "7", "8", "2"], answer: 1,
      why: "After α = 5, the second child's 8 exceeds α so its 2 must be seen; the third child's first leaf 3 sets β = 3 ≤ α, pruning the 7." },
    { id: "s7t03-L2-3", level: 2, type: "mcq", marks: 1, q: "α represents", options: ["the best value MAX can guarantee so far on the path", "the value of the root", "the depth limit", "the best value MIN can guarantee so far"], answer: 0,
      why: "A lower bound maintained for MAX." },
    { id: "s7t03-L2-4", level: 2, type: "nat", marks: 1, q: "A game tree has b = 3 and depth m = 4. The best-case number of leaves examined by alpha-beta is about b^{m/2} = ______.", answer: 9, tol: 0.001,
      why: "3² = 9 versus 81 for minimax." },
    { id: "s7t03-L2-5", level: 2, type: "mcq", marks: 1, q: "The order in which children are examined", options: ["changes the minimax value", "is irrelevant to alpha-beta", "must be random", "changes how many nodes alpha-beta prunes"], answer: 3,
      why: "Good ordering (best child first) maximises pruning; the value is unchanged." },
    { id: "s7t03-L2-6", level: 2, type: "nat", marks: 1, q: "Root MAX with two MIN children whose leaves are (3, 5) and (2, 9). Alpha-beta left to right examines ______ leaves.", answer: 3, tol: 0.001,
      why: "First child → 3 (α = 3); second child's first leaf 2 ≤ α prunes the 9." },
    { id: "s7t03-L2-7", level: 2, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Minimax assumes the opponent plays optimally", "Alpha-beta can prune at both MAX and MIN nodes", "Minimax space complexity is O(b^m)", "Alpha-beta may return a different root value from minimax"], answer: [0, 1],
      why: "Depth-first minimax needs O(bm) space; alpha-beta returns exactly the minimax value." },

    // ---------- Level 3 (7) ----------
    { id: "s7t03-L3-1", level: 3, type: "nat", marks: 2, q: "Root MAX with three MIN children whose leaves are (4, 7), (8, 5), (6, 1). The minimax value is ______.", answer: 5, tol: 0.001,
      why: "MIN values 4, 5, 1; MAX takes 5." },
    { id: "s7t03-L3-2", level: 3, type: "nat", marks: 2, q: "Same tree ((4, 7), (8, 5), (6, 1)), alpha-beta left to right. The number of leaves examined is ______.", answer: 6, tol: 0.001,
      why: "α = 4 after the first child, 5 after the second; the third child's first leaf 6 > α, so its second leaf 1 must also be examined — nothing is pruned, all 6 leaves." },
    { id: "s7t03-L3-3", level: 3, type: "mcq", marks: 2, q: "Depth-3 tree (MAX, MIN, MAX, leaves): under MIN₁ the MAX nodes have leaves [4, 1] and [6, 2]; under MIN₂, [3, 8] and [9, 5]. The minimax value of the root is", options: ["4", "6", "8", "9"], answer: 2,
      why: "MIN₁ = min(4, 6) = 4; MIN₂ = min(8, 9) = 8; root = 8." },
    { id: "s7t03-L3-4", level: 3, type: "nat", marks: 2, q: "Same depth-3 tree, alpha-beta left to right. The number of leaves examined is ______.", answer: 6, tol: 0.001,
      why: "4, 1 → 4 (β = 4); 6 ≥ β prunes 2; MIN₁ = 4, α = 4; 3, 8 → 8 (β = 8); 9 ≥ β prunes 5. Six leaves." },
    { id: "s7t03-L3-5", level: 3, type: "mcq", marks: 1, q: "The horizon effect refers to", options: ["running out of memory", "a bad event just beyond the search depth that the cutoff hides", "the opponent playing randomly", "the root value being unbounded"], answer: 1,
      why: "Quiescence search is the standard mitigation." },
    { id: "s7t03-L3-6", level: 3, type: "mcq", marks: 2, q: "Alpha-beta is run on a tree where the children of every node happen to be examined in the WORST order. The number of leaves examined is", options: ["about b^{m/2}", "the same as plain minimax", "zero", "about b^{3m/4}"], answer: 1,
      why: "Worst ordering gives no pruning at all." },
    { id: "s7t03-L3-7", level: 3, type: "msq", marks: 2, q: "Which statements about alpha-beta are TRUE?", options: ["It never evaluates more leaves than minimax", "With perfect ordering it can search about twice as deep as minimax for the same cost", "The pruned subtrees might contain the true best move", "Iterative deepening can improve its move ordering"], answer: [0, 1, 3],
      why: "A pruned subtree provably cannot change the decision." },

    // ---------- Level 4 (7) ----------
    { id: "s7t03-L4-1", level: 4, type: "nat", marks: 2, q: "Root MAX with three MIN children whose leaves are (5, 11, 7), (6, 1, 9), (10, 4, 3). Alpha-beta left to right examines ______ leaves.", answer: 7, tol: 0.001,
      why: "First child 5, 11, 7 → α = 5; second: 6, then 1 → β = 1 ≤ α prunes 9; third: 10, then 4 → β = 4 ≤ α prunes 3. 3 + 2 + 2 = 7." },
    { id: "s7t03-L4-2", level: 4, type: "mcq", marks: 2, q: "Same tree ((5, 11, 7), (6, 1, 9), (10, 4, 3)). If the second MIN child's leaves were reordered as (1, 6, 9), alpha-beta would examine", options: ["6 leaves", "7 leaves", "8 leaves", "9 leaves"], answer: 0,
      why: "The first leaf 1 already gives β = 1 ≤ α = 5, so 6 and 9 are both pruned: 3 + 1 + 2 = 6 — better ordering means more pruning." },
    { id: "s7t03-L4-3", level: 4, type: "mcq", marks: 2, q: "Depth-3 tree (MAX, MIN, MAX): MIN₁ has MAX children with leaves [8, 7], [3, 9]; MIN₂: [9, 8], [2, 4]; MIN₃: [1, 7], [8, 9]. The minimax value of the root is", options: ["4", "9", "8", "7"], answer: 2,
      why: "MIN₁ = min(8, 9) = 8; MIN₂ = min(9, 4) = 4; MIN₃ = min(7, 9) = 7; root 8." },
    { id: "s7t03-L4-4", level: 4, type: "nat", marks: 2, q: "Same depth-3 tree, alpha-beta left to right. The number of leaves examined is ______.", answer: 10, tol: 0.001,
      why: "MIN₁: [8, 7] → 8 (β = 8); [3, 9] → 9 (3 < β, so 9 is examined); MIN₁ = 8, α = 8. MIN₂: [9, 8] → 9 (β = 9); [2, 4] → 4; MIN₂ = 4. MIN₃: [1, 7] → 7 < α, so β = 7 ≤ α prunes [8, 9] entirely. Leaves: 4 + 4 + 2 = 10." },
    { id: "s7t03-L4-5", level: 4, type: "mcq", marks: 1, q: "A chance node precedes MAX's move with outcomes: 0.5 → a subtree worth 10, 0.5 → a subtree worth −4. Under expectiminimax the chance node is worth", options: ["6", "−4", "10", "3"], answer: 3,
      why: "0.5 × 10 + 0.5 × (−4)." },
    { id: "s7t03-L4-6", level: 4, type: "nat", marks: 2, q: "A game tree has b = 10 and the program can afford to examine 10⁶ leaves. With plain minimax it reaches depth 6; with perfectly ordered alpha-beta the reachable depth is about ______.", answer: 12, tol: 0.001,
      why: "b^{m/2} = 10⁶ ⇒ m = 12." },
    { id: "s7t03-L4-7", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Replacing every leaf utility u by u³ leaves minimax decisions unchanged", "Replacing every leaf utility u by u³ can change expectiminimax decisions", "Minimax is a special case of expectiminimax with no chance nodes", "Alpha-beta needs the whole tree in memory"], answer: [0, 1, 2],
      why: "Alpha-beta is depth-first with O(bm) memory." },

    // ---------- Level 5 boss (8) ----------
    { id: "s7t03-L5-1", level: 5, type: "nat", marks: 1, q: "A MAX node has MIN children worth 2, 7, 5. Its minimax value is ______.", answer: 7, tol: 0.001,
      why: "MAX takes the largest." },
    { id: "s7t03-L5-2", level: 5, type: "mcq", marks: 1, q: "At a MIN node, alpha-beta updates", options: ["β = min(β, child value)", "both α and β", "neither", "α = max(α, child value)"], answer: 0,
      why: "MIN tightens the upper bound." },
    { id: "s7t03-L5-3", level: 5, type: "nat", marks: 2, q: "Root MAX with MIN children whose leaves are (5, 11, 7), (6, 1, 9), (10, 4, 3). The minimax value of the root is ______.", answer: 5, tol: 0.001,
      why: "MIN values 5, 1, 3; MAX takes 5." },
    { id: "s7t03-L5-4", level: 5, type: "mcq", marks: 2, q: "Depth-3 tree (MAX, MIN, MAX): under MIN₁ the MAX nodes have leaves [5, 6] and [7, 4, 5]; under MIN₂: [3] and [6, 6, 9]; under MIN₃: [7, 5] and [9, 8, 6]. Its minimax value is", options: ["6", "9", "7", "3"], answer: 2,
      why: "MIN₁ = min(6, 7) = 6; MIN₂ = min(3, 9) = 3; MIN₃ = min(7, 9) = 7; root 7." },
    { id: "s7t03-L5-5", level: 5, type: "nat", marks: 2, q: "Same tree as above, alpha-beta left to right. The number of leaves examined is ______.", answer: 7, tol: 0.001,
      why: "MIN₁: [5, 6] → 6 (β = 6); [7, …]: 7 ≥ β prunes 4, 5; MIN₁ = 6, α = 6. MIN₂: [3] → 3 ≤ α prunes [6, 6, 9]. MIN₃: [7, 5] → 7 (β = 7); [9, …]: 9 ≥ β prunes 8, 6. Leaves examined: 5, 6, 7, 3, 7, 5, 9 = 7." },
    { id: "s7t03-L5-6", level: 5, type: "mcq", marks: 2, q: "A depth-limited minimax search stops at depth 4 and uses an evaluation function. Compared with the full-depth value, the returned value", options: ["is always an upper bound", "is an estimate that may differ in either direction", "is exact", "is always a lower bound"], answer: 1,
      why: "The evaluation function is heuristic; errors propagate either way." },
    { id: "s7t03-L5-7", level: 5, type: "nat", marks: 2, q: "Alpha-beta with random move ordering examines about b^{3m/4} leaves. For b = 16 and m = 8 that is ______.", answer: 16777216, tol: 1,
      why: "16⁶ = 2²⁴ = 16,777,216 (minimax: 16⁸ ≈ 4.3 × 10⁹; perfect ordering: 16⁴ = 65,536)." },
    { id: "s7t03-L5-8", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Minimax is optimal against an optimal opponent", "Against a suboptimal opponent, a non-minimax strategy may score more", "Alpha-beta can skip the root's first child entirely without examining any of its leaves", "Transposition tables cache values of positions reached by different move orders"], answer: [0, 1, 3],
      why: "At the root α = −∞ and β = +∞, so the first child must be explored (pruning can only happen inside it once its own bounds form)." }
  ]
};

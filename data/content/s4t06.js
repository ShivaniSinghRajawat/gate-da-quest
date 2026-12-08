// Topic pack: s4t06 Graphs — representation, BFS/DFS, shortest paths  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s4t06"] = {
  id: "s4t06",
  title: "Graphs: traversal and shortest paths",
  whyItMatters: "Graphs are the data structure behind networks, state spaces, knowledge graphs and the search algorithms in the AI section. GATE DA asks: give the BFS/DFS order from a vertex with neighbours visited in a stated order, the shortest-path distances Dijkstra produces, the number of topological orderings of a small DAG, or a counting fact (edges, degrees, components). Everything here is a small hand trace plus a handful of formulas.",

  surveyQuestions: [
    "Adjacency matrix vs adjacency list: space, edge lookup, neighbour iteration costs?",
    "How do BFS (queue) and DFS (stack/recursion) differ, and what does each guarantee about the order?",
    "Why does BFS give shortest paths in unweighted graphs, and what are its costs?",
    "When does Dijkstra fail, and what does Bellman-Ford do about negative edges?",
    "How do I count edges from degrees, and connected components from a traversal?",
    "What is a topological ordering, when does it exist, and how many can a DAG have?"
  ],

  mindmap: {
    label: "Graphs",
    children: [
      { label: "Representation", children: [
        { label: "adjacency matrix: V² space, O(1) edge test, O(V) neighbours" },
        { label: "adjacency list: V+E space, O(deg) neighbours" },
        { label: "sparse E ≈ V ⇒ list; dense E ≈ V² ⇒ matrix" }
      ]},
      { label: "Counting", children: [
        { label: "handshake: Σ deg = 2E" },
        { label: "simple graph max edges C(V,2); directed V(V−1)" },
        { label: "tree: E = V − 1, connected, acyclic" },
        { label: "odd-degree vertices: even count" },
        { label: "components = DFS/BFS restarts" }
      ]},
      { label: "BFS", children: [
        { label: "queue; level by level" },
        { label: "shortest paths (unweighted)" },
        { label: "O(V + E) with lists" },
        { label: "bipartite test (2-colouring)" }
      ]},
      { label: "DFS", children: [
        { label: "stack / recursion; goes deep" },
        { label: "O(V + E); discovery/finish times" },
        { label: "cycle detection (back edge)" },
        { label: "topological sort = reverse finish order" },
        { label: "connected components" }
      ]},
      { label: "Shortest paths", children: [
        { label: "Dijkstra: non-negative weights; O((V+E) log V) with heap" },
        { label: "greedy: settle closest unsettled vertex" },
        { label: "Bellman-Ford: negative edges ok; V−1 rounds; O(VE); detects negative cycles" },
        { label: "Floyd-Warshall all pairs O(V³)" },
        { label: "unweighted ⇒ BFS" }
      ]},
      { label: "DAGs", children: [
        { label: "topological order exists iff acyclic" },
        { label: "Kahn: repeatedly remove in-degree 0" },
        { label: "count orderings by hand for small DAGs" },
        { label: "DAG shortest/longest path in O(V+E)" }
      ]}
    ]
  },

  notes: [
    { cue: "Representation and counting", items: [
      { t: "def", x: "An adjacency matrix is a V × V array with A[u][v] = 1 (or the weight) when edge u→v exists: Θ(V²) space, O(1) to test an edge, O(V) to list a vertex's neighbours. An adjacency list stores for each vertex the list of its neighbours: Θ(V + E) space, O(deg(u)) to list neighbours, O(deg(u)) to test an edge. Undirected graphs appear twice in a list (each edge in both endpoints' lists) and symmetrically in the matrix." },
      { t: "formula", x: "Handshake lemma: Σ deg(v) = 2E in an undirected graph, so the number of odd-degree vertices is even; in a directed graph Σ in-deg = Σ out-deg = E. A simple undirected graph on V vertices has at most C(V, 2) = V(V − 1)/2 edges (V = 8 ⇒ 28); a simple directed graph at most V(V − 1). A tree on V vertices has exactly V − 1 edges; a connected graph with V − 1 edges is a tree; a forest with k components has V − k edges." },
      { t: "example", x: "A graph with 9 vertices whose degrees are 3, 3, 3, 3, 2, 2, 2, 1, 1 has E = 20/2 = 10 edges. A connected graph with 12 vertices and 15 edges has 15 − 11 = 4 independent cycles (cyclomatic number E − V + 1). A 3-regular graph must have an even number of vertices because 3V = 2E." },
      { t: "trap", x: "Degree sequences must satisfy the handshake parity: 3, 3, 3 cannot be a graph (sum 9). A complete graph Kₙ has n(n − 1)/2 edges and each vertex has degree n − 1; a complete bipartite K_{m,n} has mn edges. The adjacency matrix of an undirected graph is symmetric; the number of walks of length k from u to v is (Aᵏ)[u][v]." }
    ]},
    { cue: "BFS and DFS", items: [
      { t: "def", x: "BFS from s uses a queue: dequeue u, visit every unvisited neighbour of u (in the stated order), mark it and enqueue it. Vertices are visited in non-decreasing distance from s, so BFS computes shortest paths (fewest edges) in an unweighted graph; the BFS tree's levels are the distance layers. Cost O(V + E) with adjacency lists, O(V²) with a matrix." },
      { t: "def", x: "DFS from s goes as deep as possible: visit u, then recursively visit its first unvisited neighbour, backtrack when stuck. Iterative DFS with an explicit stack visits the same vertices but, if neighbours are pushed in list order, pops them in REVERSE order (push the neighbours reversed to mimic recursion). Cost O(V + E). DFS discovery/finish times classify edges: a back edge (to an ancestor still on the stack) means a cycle." },
      { t: "example", x: "Undirected graph with edges P–Q, P–R, Q–S, R–S, S–T, neighbours in alphabetical order. BFS from P: P, Q, R, S, T (distances 0, 1, 1, 2, 3). Recursive DFS from P: P, Q, S, R (via S), then T — order P Q S R T. Note the two traversals agree on the first visited neighbour but diverge immediately after." },
      { t: "formula", x: "Counting connected components: run BFS/DFS repeatedly from each unvisited vertex; the number of starts is the number of components. A graph on V vertices with E edges has at least V − E components (equality iff acyclic). Bipartite test: 2-colour by BFS levels; a conflict (an edge inside one level) ⇔ an odd cycle. Trees and even cycles are bipartite; any graph containing a triangle is not." },
      { t: "trap", x: "BFS with a queue on an unweighted graph finds the minimum number of edges — it does NOT find the shortest weighted path. DFS does not find shortest paths at all. Whether a vertex is marked when enqueued or when dequeued changes the order in which duplicates are handled but not the BFS distances; GATE conventions mark on enqueue." }
    ]},
    { cue: "Dijkstra and Bellman-Ford", items: [
      { t: "def", x: "Dijkstra (single source, non-negative weights): keep tentative distances d[·], initially 0 for s and ∞ elsewhere; repeatedly settle the unsettled vertex with the smallest d and relax its outgoing edges: d[v] = min(d[v], d[u] + w(u, v)). Vertices are settled in non-decreasing distance order; once settled, a distance is final. With a binary heap the cost is O((V + E) log V); with a plain array O(V²)." },
      { t: "example", x: "Directed graph: X→Y 2, X→Z 6, Y→Z 3, Y→W 7, Z→W 1. From X: settle X (0); relax Y = 2, Z = 6. Settle Y (2); Z = min(6, 5) = 5, W = 9. Settle Z (5); W = min(9, 6) = 6. Settle W (6). Final: Y 2, Z 5, W 6; settle order X, Y, Z, W." },
      { t: "trap", x: "A negative edge weight breaks Dijkstra's 'settled is final' argument even without negative cycles: with s→a 2, s→b 5, b→a −4, Dijkstra settles a at 2 and never revisits it, but the true distance is 1. Bellman-Ford handles negative edges: relax ALL edges, V − 1 times (any shortest path has ≤ V − 1 edges); if a V-th round still improves something, a negative cycle is reachable. Cost O(VE). Floyd-Warshall gives all-pairs shortest paths in O(V³) and also tolerates negative edges (no negative cycles)." },
      { t: "formula", x: "Special cases: unweighted or all-equal weights ⇒ BFS, O(V + E). A DAG ⇒ relax edges in topological order once, O(V + E), works with negative weights, and also gives longest paths (negate weights). Number of edges on a shortest path never exceeds V − 1; adding a constant to every edge weight can CHANGE which path is shortest (longer paths gain more)." }
    ]},
    { cue: "DAGs and topological order", items: [
      { t: "def", x: "A topological ordering of a directed graph lists the vertices so that every edge u→v has u before v. It exists iff the graph is acyclic (a DAG). Kahn's algorithm: repeatedly output a vertex of in-degree 0 and delete its edges — if vertices remain with in-degree > 0 there is a cycle. DFS alternative: the reverse of the finishing order. Both are O(V + E). The ordering is unique iff the DAG has a Hamiltonian path (consecutive vertices adjacent)." },
      { t: "example", x: "Counting orderings by hand: DAG with edges m→n, m→o, n→p, o→p. m must be first and p last; n and o can appear in either order ⇒ 2 orderings. DAG with edges a→b and a→c only, plus an isolated vertex d: orderings of {a, b, c} = 2 (a first), and d can slot into any of 4 positions ⇒ 8. A DAG with no edges on k vertices has k! orderings." },
      { t: "trap", x: "A vertex with in-degree 0 is a possible first vertex; the number of sources equals the number of candidates for position one. A DAG always has at least one source and one sink. Edges in a DAG can be longest-path-ed in O(V + E); in a general graph the longest simple path is NP-hard. Minimum spanning trees (Kruskal/Prim) are a separate topic and not in the GATE DA syllabus wording, but 'graph' questions may touch connectivity." }
    ]}
  ],

  summary: "Matrix: V² space, O(1) edge test; list: V + E space, O(deg) neighbours. Σ deg = 2E (odd-degree count is even); simple graph ≤ V(V−1)/2 edges; tree E = V − 1; components ≥ V − E; cyclomatic number E − V + 1. BFS (queue) visits by distance ⇒ shortest paths in unweighted graphs, O(V + E); DFS (recursion/stack) goes deep, detects cycles via back edges, gives topological order by reverse finishing time. Bipartite ⇔ no odd cycle. Dijkstra: non-negative weights, settle closest, O((V+E) log V); fails with negative edges. Bellman-Ford: V − 1 rounds of relaxing all edges, O(VE), detects negative cycles. Floyd-Warshall O(V³) all pairs. DAG: topological order exists iff acyclic (Kahn / DFS); count orderings by hand; DAG shortest/longest path O(V + E).",

  examples: [
    { q: "Undirected graph with edges 1–2, 1–3, 2–4, 3–4, 4–5, 3–5, neighbours in increasing order. Give the BFS order and the recursive DFS order from vertex 1, and the BFS distance to 5.",
      a: "BFS: 1, 2, 3, 4, 5 (levels: {1}, {2, 3}, {4, 5}); distance to 5 is 2 (1–3–5). DFS: 1 → 2 → 4 → 3 (via 4) → 5 (via 3): order 1, 2, 4, 3, 5." },
    { q: "Run Dijkstra from A on the undirected weighted graph A–B 3, A–C 1, C–B 1, B–D 4, C–D 7. Give the final distances and the order in which vertices are settled.",
      a: "Settle A (0): B = 3, C = 1. Settle C (1): B = min(3, 2) = 2, D = 8. Settle B (2): D = min(8, 6) = 6. Settle D (6). Distances B 2, C 1, D 6; order A, C, B, D." },
    { q: "How many topological orderings does the DAG with edges u→v, u→w, v→x, w→x, x→y have? What about if the edge x→y is removed and y is isolated?",
      a: "u first, x then y last; v and w in either order ⇒ 2. With y isolated: the 2 orderings of {u, v, w, x} each let y occupy any of 5 positions ⇒ 10." }
  ],

  videos: [
    { title: "MIT OCW 6.006 (Spring 2020) — Lectures 9–13: BFS, DFS, topological sort, Bellman-Ford, Dijkstra", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", note: "The definitive lecture set for exactly this topic list." },
    { title: "NPTEL — Design and Analysis of Algorithms (Mukund): graph week (BFS, DFS, DAGs, shortest paths)", url: "https://onlinecourses.nptel.ac.in/noc19_cs47/preview", note: "Hand-trace style matching GATE questions." },
    { title: "NPTEL — Programming, Data Structures and Algorithms using Python (Mukund): graphs in Python", url: "https://onlinecourses.nptel.ac.in/noc24_cs45/preview", note: "Adjacency lists and BFS/DFS code in Python." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'graph algorithms: traversals, shortest path'." }
  ],

  flashcards: [
    { f: "Adjacency matrix: space / edge test / list neighbours", b: "Θ(V²) / O(1) / O(V)" },
    { f: "Adjacency list: space / edge test / list neighbours", b: "Θ(V + E) / O(deg) / O(deg)" },
    { f: "Handshake lemma", b: "Σ deg(v) = 2E; number of odd-degree vertices is even" },
    { f: "Max edges: simple undirected / simple directed", b: "V(V − 1)/2 / V(V − 1)" },
    { f: "Tree on V vertices", b: "connected, acyclic, exactly V − 1 edges" },
    { f: "Lower bound on components", b: "≥ V − E; cyclomatic number E − V + c" },
    { f: "BFS data structure and guarantee", b: "queue; visits in order of distance ⇒ shortest paths in unweighted graphs" },
    { f: "DFS data structure and uses", b: "stack/recursion; cycle detection (back edge), topological sort, components" },
    { f: "BFS / DFS cost with adjacency lists", b: "O(V + E) each; O(V²) with a matrix" },
    { f: "Bipartite ⇔", b: "no odd cycle; test by 2-colouring with BFS" },
    { f: "Dijkstra precondition and cost", b: "non-negative edge weights; O((V + E) log V) with a binary heap" },
    { f: "Dijkstra settle rule", b: "always settle the unsettled vertex with the smallest tentative distance; settled = final" },
    { f: "Why Dijkstra fails with negative edges", b: "a settled vertex can later be reached more cheaply, but it is never revisited" },
    { f: "Bellman-Ford", b: "relax all edges V − 1 times; O(VE); a V-th improving round ⇒ negative cycle" },
    { f: "Floyd-Warshall", b: "all-pairs shortest paths, O(V³), negative edges ok, no negative cycles" },
    { f: "Topological order exists iff", b: "the directed graph is acyclic (DAG)" },
    { f: "Kahn's algorithm", b: "repeatedly remove an in-degree-0 vertex; leftovers ⇒ cycle" },
    { f: "Shortest paths in a DAG", b: "relax edges in topological order, O(V + E); works with negative weights" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s4t06-L1-1", level: 1, type: "nat", marks: 1, q: "An undirected graph has vertices with degrees 4, 3, 3, 2, 2, 2. The number of edges is ______.", answer: 8, tol: 0.001,
      why: "Σ deg = 16 = 2E." },
    { id: "s4t06-L1-2", level: 1, type: "mcq", marks: 1, q: "Breadth-first search uses a", options: ["queue", "priority queue", "stack", "hash table only"], answer: 0,
      why: "FIFO processing visits vertices level by level." },
    { id: "s4t06-L1-3", level: 1, type: "nat", marks: 1, q: "The maximum number of edges in a simple undirected graph with 7 vertices is ______.", answer: 21, tol: 0.001,
      why: "One edge per unordered pair: C(7, 2) = 7·6/2 = 21." },
    { id: "s4t06-L1-4", level: 1, type: "mcq", marks: 1, q: "A tree with 15 vertices has", options: ["15 edges", "14 edges", "16 edges", "any number of edges"], answer: 1,
      why: "A tree always has V − 1 edges." },
    { id: "s4t06-L1-5", level: 1, type: "mcq", marks: 1, q: "The space needed by an adjacency matrix for a graph with V vertices is", options: ["Θ(E)", "Θ(V + E)", "Θ(V²)", "Θ(V)"], answer: 2,
      why: "One cell per ordered pair of vertices." },
    { id: "s4t06-L1-6", level: 1, type: "mcq", marks: 1, q: "Dijkstra's algorithm requires that", options: ["all edge weights are equal", "the graph is a tree", "the graph is undirected", "all edge weights are non-negative"], answer: 3,
      why: "Negative edges can invalidate an already settled distance." },
    { id: "s4t06-L1-7", level: 1, type: "mcq", marks: 1, q: "A topological ordering exists for a directed graph if and only if it", options: ["is connected", "has no directed cycle", "has a unique source", "has no vertex of in-degree 0"], answer: 1,
      why: "A cycle makes 'u before v' impossible for every edge." },

    // ---------- Level 2 (8) ----------
    { id: "s4t06-L2-1", level: 2, type: "mcq", marks: 1, q: "Undirected graph with edges A–B, A–C, B–D, B–E, C–F, D–G, E–G, F–G; neighbours are visited in alphabetical order. The BFS order from A is", options: ["A B D E C F G", "A C F G B D E", "A B C D E F G", "A B D G E C F"], answer: 2,
      why: "Level 0: A; level 1: B, C; level 2: D, E (from B), F (from C); level 3: G." },
    { id: "s4t06-L2-2", level: 2, type: "mcq", marks: 1, q: "Same graph as the previous question (edges A–B, A–C, B–D, B–E, C–F, D–G, E–G, F–G; alphabetical neighbours). The recursive DFS order from A is", options: ["A B D G E F C", "A B C D E F G", "A B D G F C E", "A B D E G F C"], answer: 0,
      why: "A → B → D → G; from G the unvisited neighbours are E then F; E has nothing new; F leads to C." },
    { id: "s4t06-L2-3", level: 2, type: "nat", marks: 1, q: "In the graph with edges A–B, A–C, B–D, B–E, C–F, D–G, E–G, F–G, the number of vertices at BFS distance exactly 2 from A is ______.", answer: 3, tol: 0.001,
      why: "Distance 1: B, C. Distance 2: D, E (via B) and F (via C). G is at distance 3." },
    { id: "s4t06-L2-4", level: 2, type: "mcq", marks: 1, q: "The running time of BFS on a graph stored as adjacency lists is", options: ["O(V·E)", "O(V²) always", "O(E log V)", "O(V + E)"], answer: 3,
      why: "Each vertex is enqueued once and each adjacency list scanned once." },
    { id: "s4t06-L2-5", level: 2, type: "nat", marks: 1, q: "An undirected graph has 10 vertices and 6 edges and no cycles. The number of connected components is ______.", answer: 4, tol: 0.001,
      why: "A forest with k components has V − k edges: 10 − 6 = 4." },
    { id: "s4t06-L2-6", level: 2, type: "mcq", marks: 1, q: "Which degree sequence is impossible for a simple undirected graph?", options: ["2, 2, 2, 2 (four vertices)", "1, 1 (two vertices)", "5, 3, 3, 2, 2 (five vertices)", "3, 3, 2, 2 (four vertices)"], answer: 2,
      why: "The sum 15 is odd — violates the handshake lemma (also degree 5 exceeds V − 1 = 4)." },
    { id: "s4t06-L2-7", level: 2, type: "nat", marks: 1, q: "A DAG has edges 1→2, 1→3, 2→4 (vertex 3 has no out-edges). The number of distinct topological orderings is ______.", answer: 3, tol: 0.001,
      why: "1 first; then any order of 2, 3, 4 with 2 before 4: 2 3 4, 2 4 3, 3 2 4." },
    { id: "s4t06-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["BFS finds shortest paths in an unweighted graph", "DFS can be used to detect a cycle", "DFS finds shortest paths in a weighted graph", "DFS visits vertices in non-decreasing distance from the start"], answer: [0, 1],
      why: "DFS has no shortest-path or distance-order guarantee; that is BFS's property." },

    // ---------- Level 3 (8) ----------
    { id: "s4t06-L3-1", level: 3, type: "nat", marks: 2, q: "Dijkstra runs from S on the undirected weighted graph: S–A 4, S–B 1, B–A 2, A–C 5, B–C 8, C–T 3, A–T 10, B–D 7, D–T 2. The shortest distance from S to T is ______.", answer: 10, tol: 0.001,
      why: "S–B–D–T = 1 + 7 + 2 = 10; every route through C or directly via A costs more." },
    { id: "s4t06-L3-2", level: 3, type: "nat", marks: 2, q: "Same graph (S–A 4, S–B 1, B–A 2, A–C 5, B–C 8, C–T 3, A–T 10, B–D 7, D–T 2). The shortest distance from S to A is ______.", answer: 3, tol: 0.001,
      why: "S–B–A = 1 + 2 = 3 beats the direct edge S–A = 4." },
    { id: "s4t06-L3-3", level: 3, type: "mcq", marks: 2, q: "Directed graph with edges 1→2, 1→3, 2→4, 3→4, 4→5, 3→6, 6→5; neighbours visited in increasing order. The recursive DFS order from 1 is", options: ["1 2 4 5 3 6", "1 2 4 5 6 3", "1 3 6 5 2 4", "1 2 3 4 5 6"], answer: 0,
      why: "1 → 2 → 4 → 5 (dead end), back to 1 → 3 → (4 visited) → 6 → (5 visited)." },
    { id: "s4t06-L3-4", level: 3, type: "nat", marks: 2, q: "A connected undirected graph has 12 vertices and 17 edges. The minimum number of edges that must be removed to make it a spanning tree is ______.", answer: 6, tol: 0.001,
      why: "A spanning tree has 11 edges: 17 − 11 = 6 (the cyclomatic number E − V + 1)." },
    { id: "s4t06-L3-5", level: 3, type: "mcq", marks: 2, q: "Which graph is bipartite?", options: ["A cycle on 5 vertices", "A cycle on 6 vertices", "The complete graph K₄", "A triangle with a pendant edge"], answer: 1,
      why: "Even cycles 2-colour alternately; the others contain an odd cycle." },
    { id: "s4t06-L3-6", level: 3, type: "nat", marks: 2, q: "Bellman-Ford runs from s on the directed graph: s→a 4, s→b 5, a→c −3, b→c 2, c→d 1, b→d 6. The shortest distance from s to d is ______.", answer: 2, tol: 0.001,
      why: "s→a→c→d = 4 − 3 + 1 = 2 (s→b→d = 11, s→b→c→d = 8)." },
    { id: "s4t06-L3-7", level: 3, type: "mcq", marks: 2, q: "Dijkstra's algorithm with a binary heap on a graph with V vertices and E edges runs in", options: ["O(V·E)", "O(V + E)", "O(V³)", "O((V + E) log V)"], answer: 3,
      why: "Each extract and each decrease-key costs O(log V)." },
    { id: "s4t06-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements about a DAG are TRUE?", options: ["It has at least one vertex of in-degree 0", "Its topological ordering is unique only if it contains a Hamiltonian path", "Kahn's algorithm finds a topological order in O(V + E)", "Every DAG with 5 vertices has exactly one topological ordering"], answer: [0, 1, 2],
      why: "A DAG with no edges on 5 vertices has 120 orderings." },

    // ---------- Level 4 (8) ----------
    { id: "s4t06-L4-1", level: 4, type: "nat", marks: 2, q: "Dijkstra runs from vertex 1 on the directed graph: 1→2 7, 1→3 9, 1→6 14, 2→3 10, 2→4 15, 3→4 11, 3→6 2, 4→5 6, 6→5 9. The shortest distance from 1 to 5 is ______.", answer: 20, tol: 0.001,
      why: "1→3→6→5 = 9 + 2 + 9 = 20 (1→3→4→5 = 26, 1→6→5 = 23)." },
    { id: "s4t06-L4-2", level: 4, type: "mcq", marks: 2, q: "In the same directed graph (1→2 7, 1→3 9, 1→6 14, 2→3 10, 2→4 15, 3→4 11, 3→6 2, 4→5 6, 6→5 9), the order in which Dijkstra from 1 SETTLES the first FOUR vertices is", options: ["1, 2, 3, 6", "1, 3, 2, 6", "1, 6, 3, 2", "1, 2, 3, 4"], answer: 0,
      why: "Tentative distances after settling 1: 2 = 7, 3 = 9, 6 = 14. Settle 2 (7): 3 stays 9, 4 = 22. Settle 3 (9): 4 = 20, 6 = 11. Settle 6 (11)." },
    { id: "s4t06-L4-3", level: 4, type: "nat", marks: 2, q: "Output of:\n\nfrom collections import deque\nadj = {0: [1, 2], 1: [3], 2: [3, 4], 3: [5], 4: [5], 5: []}\ndist = {0: 0}\nq = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in adj[u]:\n        if v not in dist:\n            dist[v] = dist[u] + 1\n            q.append(v)\nprint(sum(dist.values()))", answer: 9, tol: 0.001,
      why: "BFS distances: d(0) = 0, d(1) = d(2) = 1, d(3) = d(4) = 2, d(5) = 3. Sum 9." },
    { id: "s4t06-L4-4", level: 4, type: "mcq", marks: 2, q: "Directed graph: s→x 3, s→y 7, y→x −6. Running Dijkstra from s (settling the smallest tentative distance, never revisiting) reports a distance to x, while the true shortest distance differs. The reported and true distances are, respectively,", options: ["3 and 3", "1 and 3", "1 and 1", "3 and 1"], answer: 3,
      why: "x is settled at 3 before y is processed; the path s→y→x costs 1 but x is never updated." },
    { id: "s4t06-L4-5", level: 4, type: "nat", marks: 2, q: "A DAG has edges a→b, a→c, b→d, c→e. The number of topological orderings is ______.", answer: 6, tol: 0.001,
      why: "a first; then interleave the chains b<d and c<e: C(4, 2) = 6 ways." },
    { id: "s4t06-L4-6", level: 4, type: "nat", marks: 2, q: "A DAG on vertices p, q, r, s has only the edges p→q, p→r and q→s. The number of topological orderings is ______.", answer: 3, tol: 0.001,
      why: "p first; then orderings of q, r, s with q before s: q r s, q s r, r q s." },
    { id: "s4t06-L4-7", level: 4, type: "mcq", marks: 2, q: "A graph with 1,000 vertices and 3,000 edges is stored as an adjacency matrix. Compared with adjacency lists, BFS on it costs", options: ["Θ(V·E)", "Θ(V²) = 10⁶ steps instead of Θ(V + E) = 4·10³", "Θ(E log V)", "the same, Θ(V + E)"], answer: 1,
      why: "Scanning a matrix row costs V per vertex regardless of degree." },
    { id: "s4t06-L4-8", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Bellman-Ford correctly handles negative edge weights when there is no negative cycle", "Bellman-Ford can detect a reachable negative cycle", "Dijkstra always works if there are negative edges but no negative cycles", "Floyd-Warshall computes all-pairs shortest paths in O(V³)"], answer: [0, 1, 3],
      why: "The negative-edge counterexample for Dijkstra has no cycle at all." },

    // ---------- Level 5 boss (9) ----------
    { id: "s4t06-L5-1", level: 5, type: "nat", marks: 1, q: "A simple directed graph on 6 vertices can have at most ______ edges.", answer: 30, tol: 0.001,
      why: "V(V − 1) = 30 ordered pairs." },
    { id: "s4t06-L5-2", level: 5, type: "mcq", marks: 1, q: "In an undirected graph, the number of vertices of odd degree is always", options: ["zero", "odd", "even", "equal to the number of edges"], answer: 2,
      why: "Σ deg = 2E is even, so the odd-degree terms must pair up." },
    { id: "s4t06-L5-3", level: 5, type: "nat", marks: 2, q: "A graph has 20 vertices and 17 edges and contains exactly one cycle. The number of connected components is ______.", answer: 4, tol: 0.001,
      why: "Components = V − E + (number of independent cycles) = 20 − 17 + 1 = 4." },
    { id: "s4t06-L5-4", level: 5, type: "mcq", marks: 2, q: "Output of:\n\ndef dfs(u, adj, seen, out):\n    seen.add(u); out.append(u)\n    for v in adj[u]:\n        if v not in seen:\n            dfs(v, adj, seen, out)\n\nadj = {'a': ['c', 'b'], 'b': ['d'], 'c': ['d', 'e'], 'd': [], 'e': ['b']}\nout = []\ndfs('a', adj, set(), out)\nprint(''.join(out))", options: ["acbde", "abdce", "acebd", "acdeb"], answer: 3,
      why: "a → c (listed first) → d (dead end) → e → b → d already seen. b was reached from e, not from a." },
    { id: "s4t06-L5-5", level: 5, type: "nat", marks: 2, q: "Dijkstra runs from S on: S–A 4, S–B 1, B–A 2, A–C 5, B–C 8, C–T 3, A–T 10, B–D 7, D–T 2 (undirected). The number of vertices whose tentative distance is CHANGED (set or lowered) while processing vertex B is ______.", answer: 3, tol: 0.001,
      why: "After S: A = 4, B = 1. Processing B (1): A → 3 (lowered), C → 9 (set), D → 8 (set): three updates." },
    { id: "s4t06-L5-6", level: 5, type: "mcq", marks: 2, q: "An undirected graph has 8 vertices and every vertex has degree 3. Which statement is TRUE?", options: ["It has exactly 24 edges", "It has exactly 12 edges", "Such a graph cannot exist", "It must be a tree"], answer: 1,
      why: "3·8/2 = 12; a 3-regular graph on 8 vertices exists (e.g. the cube graph)." },
    { id: "s4t06-L5-7", level: 5, type: "nat", marks: 2, q: "Output of:\n\nadj = {0: [1, 2], 1: [2], 2: [0, 3], 3: [3]}\nindeg = {u: 0 for u in adj}\nfor u in adj:\n    for v in adj[u]:\n        indeg[v] += 1\nprint(indeg[0] + 10 * indeg[2] + 100 * indeg[3])", answer: 221, tol: 0.001,
      why: "in-degrees: 0 ← 2 (1); 2 ← 0, 1 (2); 3 ← 2, 3 (2, counting the self-loop). 1 + 20 + 200 = 221." },
    { id: "s4t06-L5-8", level: 5, type: "mcq", marks: 2, q: "Every edge weight of a graph is increased by the same positive constant k. Which statement is TRUE?", options: ["The shortest path between two vertices may change", "Shortest paths never change", "All shortest paths become longer by exactly k", "Dijkstra will now fail"], answer: 0,
      why: "A path with more edges gains more total weight, so a shorter-hop path can overtake it." },
    { id: "s4t06-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Shortest paths in a weighted DAG can be found in O(V + E) by relaxing edges in topological order", "BFS can test whether a graph is bipartite", "A connected graph with V vertices and V − 1 edges must contain a cycle", "The reverse of the DFS finishing order of a DAG is a topological ordering"], answer: [0, 1, 3],
      why: "Connected with V − 1 edges means a tree, which is acyclic." }
  ]
};

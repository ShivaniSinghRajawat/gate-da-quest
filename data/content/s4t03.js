// Topic pack: s4t03 Trees (binary trees, BST, heaps) and hash tables  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s4t03"] = {
  id: "s4t03",
  title: "Trees and hash tables",
  whyItMatters: "Trees give O(log n) search (BST), O(log n) priority (heap) and the recursion patterns behind decision trees; hash tables give O(1) expected lookup and are what Python's dict and set are. GATE DA asks: build a BST from a sequence and report its height, give a traversal order, place keys with linear probing or chaining, compute load factor and expected probes, count nodes/leaves from a formula.",

  surveyQuestions: [
    "What are the relations between n, height, leaves and internal nodes in binary / full / complete trees?",
    "How do I produce preorder, inorder and postorder from a drawing, and rebuild a tree from two of them?",
    "What is the BST property, and what does inorder traversal of a BST give?",
    "How does a binary heap store itself in an array, and what do insert and delete-min cost?",
    "How do chaining and linear probing place colliding keys, and what does the load factor predict?",
    "What is a good hash function, and why is table size usually prime for modular hashing?"
  ],

  mindmap: {
    label: "Trees & hashing",
    children: [
      { label: "Binary tree facts", children: [
        { label: "height h: max nodes 2^(h+1) − 1" },
        { label: "level i has ≤ 2^i nodes" },
        { label: "full tree: leaves = internal + 1 = (n+1)/2" },
        { label: "n nodes ⇒ n − 1 edges; min height ⌈log₂(n+1)⌉ − 1" },
        { label: "complete tree: array layout, children 2i+1, 2i+2" }
      ]},
      { label: "Traversals", children: [
        { label: "pre: root L R; in: L root R; post: L R root" },
        { label: "level order = BFS with a queue" },
        { label: "rebuild: pre/post + in (not pre + post alone)" },
        { label: "BST inorder = sorted" }
      ]},
      { label: "BST", children: [
        { label: "left < root < right" },
        { label: "search/insert O(h); worst O(n) (sorted input)" },
        { label: "delete: leaf / one child / two children (inorder successor)" },
        { label: "balanced (AVL etc.) h = O(log n)" }
      ]},
      { label: "Heap", children: [
        { label: "complete binary tree in array" },
        { label: "min-heap: parent ≤ children" },
        { label: "insert: sift up O(log n); extract: sift down O(log n)" },
        { label: "build-heap O(n); heapsort O(n log n)" },
        { label: "Python heapq is a min-heap" }
      ]},
      { label: "Hash tables", children: [
        { label: "h(k) = k mod m; load factor α = n/m" },
        { label: "chaining: lists per slot; expected 1 + α probes" },
        { label: "open addressing: linear/quadratic probing, double hashing" },
        { label: "linear probing clusters; α < 1 required" },
        { label: "deletion needs tombstones (open addressing)" },
        { label: "dict/set: O(1) expected, O(n) worst" }
      ]}
    ]
  },

  notes: [
    { cue: "Counting in binary trees", items: [
      { t: "formula", x: "Height h = number of edges on the longest root-to-leaf path (a single node has height 0). Level i holds at most 2^i nodes, so a tree of height h has at most 2^(h+1) − 1 nodes and at most 2^h leaves; a tree with n nodes has height at least ⌈log₂(n + 1)⌉ − 1 (e.g. 20 nodes ⇒ height ≥ 4). Any tree with n nodes has n − 1 edges." },
      { t: "formula", x: "In a FULL binary tree (every node has 0 or 2 children) with i internal nodes there are i + 1 leaves, so n = 2i + 1 is odd and leaves = (n + 1)/2: 21 nodes ⇒ 11 leaves, 10 internal. In any binary tree, #nodes with two children = #leaves − 1. A COMPLETE binary tree fills every level except possibly the last, which fills left to right; it has height ⌊log₂ n⌋ and ⌈n/2⌉ leaves." },
      { t: "example", x: "A perfect binary tree of height 4 has 2⁵ − 1 = 31 nodes and 16 leaves. A complete binary tree with 13 nodes has height 3 and leaves at indices 6..12 (0-based array) — 7 leaves. A degenerate (chain) tree with 13 nodes has height 12." }
    ]},
    { cue: "Traversals and reconstruction", items: [
      { t: "def", x: "Preorder: root, left, right. Inorder: left, root, right. Postorder: left, right, root. Level order visits level by level (BFS with a queue). Preorder's first element and postorder's last element are always the root; in inorder the root splits the sequence into the left and right subtrees." },
      { t: "example", x: "Tree with root M, left child D (children B, G), right child S (right child W only). Preorder M D B G S W; inorder B D G M S W; postorder B G D W S M; level order M D S B G W." },
      { t: "trap", x: "Inorder plus preorder (or inorder plus postorder) determines a binary tree uniquely. Preorder plus postorder does NOT, unless the tree is full: a root with a single child X gives pre 'R X' and post 'X R' whether X is left or right. For a BST, preorder alone suffices because inorder is the sorted order." },
      { t: "formula", x: "Recursive traversal costs O(n) time and O(h) stack space; level order costs O(n) time and O(width) queue space. Number of distinct binary-tree shapes with n nodes = Catalan Cₙ (n = 3: 5, n = 4: 14); the number of BSTs on n distinct keys is the same Cₙ." }
    ]},
    { cue: "Binary search trees", items: [
      { t: "def", x: "BST property: every key in the left subtree < node key < every key in the right subtree. Search, insert and delete cost O(h); h is O(log n) for a balanced tree and n − 1 for a chain (inserting sorted input). Inorder traversal lists keys in increasing order; the minimum is the leftmost node, the maximum the rightmost." },
      { t: "example", x: "Insert 50, 30, 70, 20, 40, 60, 80 in that order: 50 at the root, 30 and 70 as children, then 20, 40 under 30 and 60, 80 under 70 — a perfect tree of height 2. Insert 10, 20, 30, 40 in that order: a right-leaning chain of height 3. Insert 40, 20, 60, 10, 30, 25: 25 goes under 30 (left), height 3." },
      { t: "formula", x: "Deletion: a leaf is removed; a node with one child is replaced by that child; a node with two children is replaced by its inorder successor (smallest key in the right subtree) or predecessor, which is then deleted. The successor of a node with a right subtree is the leftmost node there; otherwise it is the lowest ancestor whose left subtree contains the node." },
      { t: "trap", x: "Searching for key k in a BST, the sequence of keys visited must be consistent: once you go left at a node v every later key is < v, once right every later key is > v. So 60, 20, 80, 50 cannot be a search path for 55 in a BST (80 after going left at 60 is impossible). Checking the BST property needs min/max bounds passed down, not just a comparison with the immediate children." }
    ]},
    { cue: "Heaps", items: [
      { t: "def", x: "A binary heap is a complete binary tree stored in an array: with 0-based indices, children of i are 2i + 1 and 2i + 2 and the parent is ⌊(i − 1)/2⌋ (1-based: 2i, 2i + 1, ⌊i/2⌋). Min-heap: every parent ≤ its children, so the minimum is at index 0; there is no ordering between siblings and the array is NOT sorted." },
      { t: "formula", x: "Insert: append at the end and sift up — O(log n). Extract-min: move the last element to the root and sift down — O(log n). Peek O(1). Build-heap by sifting down from the last internal node ⌊n/2⌋ − 1 to 0 is O(n), not O(n log n). Heapsort = build-heap + n extracts: O(n log n), in place, not stable. Python's heapq implements a min-heap (heappush, heappop, heapify, nlargest)." },
      { t: "example", x: "Array [2, 5, 3, 9, 6, 4] is a valid min-heap (children of 2 are 5, 3; of 5 are 9, 6; of 3 is 4). Extract-min: move 4 to the root → [4, 5, 3, 9, 6]; sift down: swap with the smaller child 3 → [3, 5, 4, 9, 6]. Inserting 1 into [3, 5, 4, 9, 6]: append → index 5, parent index 2 (4) > 1 swap, parent index 0 (3) > 1 swap → [1, 5, 3, 9, 6, 4]." },
      { t: "trap", x: "In a min-heap the maximum is one of the leaves (indices ⌊n/2⌋ … n − 1), so finding it costs O(n/2) = O(n). The k-th smallest is not at index k − 1. A heap of n elements has ⌈n/2⌉ leaves and height ⌊log₂ n⌋." }
    ]},
    { cue: "Hash tables", items: [
      { t: "def", x: "A hash table of m slots stores key k at index h(k), typically k mod m; the load factor is α = n/m. Collisions are handled by chaining (each slot holds a linked list; α may exceed 1) or open addressing (probe other slots; α < 1 is required and the table is usually resized at α ≈ 0.7)." },
      { t: "formula", x: "Chaining with a good hash: expected chain length α, so an unsuccessful search inspects about α entries and a successful one about 1 + α/2; worst case O(n) when all keys collide. Linear probing: slot (h(k) + i) mod m for i = 0, 1, 2, …; expected probes ≈ ½(1 + 1/(1 − α)) successful and ½(1 + 1/(1 − α)²) unsuccessful — at α = 0.5 that is 1.5 and 2.5, at α = 0.9 it is 5.5 and 50.5. Quadratic probing uses (h(k) + i²) mod m; double hashing uses (h₁(k) + i·h₂(k)) mod m with h₂(k) ≠ 0." },
      { t: "example", x: "m = 7, h(k) = k mod 7, linear probing, insert 15, 22, 9, 36, 29: 15→1, 22→1 taken→2, 9→2 taken→3, 36→1 taken→2→3→4, 29→1→2→3→4→5. Final table: slots 1..5 hold 15, 22, 9, 36, 29. Searching for 43 (43 mod 7 = 1) probes 1, 2, 3, 4, 5, 6 (empty) — 6 probes to report absence." },
      { t: "trap", x: "Primary clustering: linear probing builds runs of occupied slots that grow and merge, so probes blow up as α → 1. Deleting from an open-addressed table must leave a tombstone ('deleted') marker, otherwise later searches stop early at the hole. Modular hashing with m a power of two keeps only the low bits of the key, so m is chosen prime (or the key is scrambled first). Python dict/set lookups are O(1) expected but O(n) in the worst case; keys must be hashable (immutable)." }
    ]}
  ],

  summary: "Binary tree of height h: ≤ 2^(h+1) − 1 nodes, ≤ 2^h leaves; n nodes ⇒ height ≥ ⌈log₂(n+1)⌉ − 1 and n − 1 edges. Full tree: leaves = internal + 1 = (n+1)/2; any tree: two-child nodes = leaves − 1. Traversals pre/in/post/level; in + pre or in + post rebuilds the tree, pre + post does not. BST: left < root < right, inorder sorted, O(h) ops, chain on sorted input; delete two-child node via inorder successor; Cₙ shapes. Heap: complete tree in an array (children 2i+1, 2i+2), min at root, insert/extract O(log n), build-heap O(n), heapsort O(n log n), max of a min-heap is among the leaves. Hashing: α = n/m; chaining ≈ α per unsuccessful search; linear probing ½(1 + 1/(1−α)) successful, ½(1 + 1/(1−α)²) unsuccessful, clusters, tombstones for deletion, prime m.",

  examples: [
    { q: "Insert 45, 25, 65, 15, 35, 55, 75, 30 into an empty BST in that order. What is the height, and what is the inorder traversal?",
      a: "45 root; 25, 65 at depth 1; 15, 35, 55, 75 at depth 2; 30 goes right of 25 → left of 35, depth 3. Height 3. Inorder: 15 25 30 35 45 55 65 75 (sorted)." },
    { q: "A binary tree has preorder A B D E C F and inorder D B E A F C. Give its postorder.",
      a: "Root A; inorder splits into left {D B E} and right {F C}. Left: preorder B D E → root B with left D, right E. Right: preorder C F, inorder F C → root C with left child F. Postorder: D E B F C A." },
    { q: "A hash table with 11 slots uses h(k) = k mod 11 and linear probing. Insert 33, 44, 12, 23, 56 in that order. Where does 56 land, and how many slots were probed to insert it?",
      a: "33→0, 44→0 taken→1, 12→1 taken→2, 23→1→2→3, 56→1→2→3→4. 56 lands in slot 4 after probing 4 slots (1, 2, 3, 4)." }
  ],

  videos: [
    { title: "MIT OCW 6.006 (Spring 2020) — Lecture 4: Hashing; Lectures 6–8: Binary trees, BSTs, heaps", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", note: "Erik Demaine's lectures; the best treatment of the heap-as-array layout." },
    { title: "NPTEL — Programming, Data Structures and Algorithms using Python (Mukund): trees, heaps, dictionaries", url: "https://onlinecourses.nptel.ac.in/noc24_cs45/preview", note: "Python implementations matching the GATE DA style." },
    { title: "Python docs — heapq", url: "https://docs.python.org/3/library/heapq.html", note: "heapify, heappush, heappop, nsmallest." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'trees, hash tables'." }
  ],

  flashcards: [
    { f: "Max nodes in a binary tree of height h", b: "2^(h+1) − 1 (and ≤ 2^h leaves)" },
    { f: "Min height of a binary tree with n nodes", b: "⌈log₂(n + 1)⌉ − 1" },
    { f: "Full binary tree: leaves vs internal nodes", b: "leaves = internal + 1; n = 2i + 1; leaves = (n + 1)/2" },
    { f: "Any binary tree: nodes with two children", b: "= leaves − 1" },
    { f: "Preorder / inorder / postorder", b: "root L R / L root R / L R root" },
    { f: "Which traversal pairs rebuild a tree uniquely?", b: "inorder + preorder, inorder + postorder; NOT preorder + postorder (unless full)" },
    { f: "Inorder of a BST", b: "keys in sorted (ascending) order" },
    { f: "BST height after inserting sorted input", b: "n − 1 (a chain); operations degrade to O(n)" },
    { f: "Delete a BST node with two children", b: "replace with inorder successor (leftmost of right subtree), then delete that" },
    { f: "Number of BSTs / binary tree shapes on n nodes", b: "Catalan Cₙ: 1, 2, 5, 14, 42" },
    { f: "Heap array indices (0-based)", b: "children 2i + 1, 2i + 2; parent ⌊(i − 1)/2⌋" },
    { f: "Heap insert / extract-min / build-heap cost", b: "O(log n) / O(log n) / O(n)" },
    { f: "Where is the max in a min-heap?", b: "among the leaves — finding it is O(n)" },
    { f: "Load factor", b: "α = n/m (keys / slots)" },
    { f: "Chaining: expected unsuccessful search cost", b: "about α comparisons (1 + α including the hash)" },
    { f: "Linear probing expected probes", b: "successful ½(1 + 1/(1−α)); unsuccessful ½(1 + 1/(1−α)²)" },
    { f: "Linear probing slot sequence", b: "(h(k) + i) mod m, i = 0, 1, 2, …" },
    { f: "Deleting from an open-addressed table", b: "leave a tombstone so probe sequences are not broken" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s4t03-L1-1", level: 1, type: "nat", marks: 1, q: "The maximum number of nodes in a binary tree of height 3 (root at height 0) is ______.", answer: 15, tol: 0.001,
      why: "Levels 0–3 hold 1 + 2 + 4 + 8 = 2⁴ − 1 = 15 nodes." },
    { id: "s4t03-L1-2", level: 1, type: "mcq", marks: 1, q: "The inorder traversal of a binary search tree visits the keys in", options: ["level order", "descending order", "insertion order", "ascending order"], answer: 3,
      why: "Left (smaller) → root → right (larger)." },
    { id: "s4t03-L1-3", level: 1, type: "mcq", marks: 1, q: "In a min-heap stored in a 0-based array, the children of the element at index i are at", options: ["2i + 1 and 2i + 2", "i/2 and i/2 + 1", "2i and 2i + 1", "i + 1 and i + 2"], answer: 0,
      why: "Standard 0-based layout; the parent of i is ⌊(i − 1)/2⌋." },
    { id: "s4t03-L1-4", level: 1, type: "nat", marks: 1, q: "A hash table has 25 slots and holds 15 keys. Its load factor is ______.", answer: 0.6, tol: 0.001,
      why: "α = n/m = 15/25." },
    { id: "s4t03-L1-5", level: 1, type: "mcq", marks: 1, q: "Keys 28, 19, 44 are inserted in that order into an empty BST. The root is", options: ["undefined until the tree is balanced", "19", "28", "44"], answer: 2,
      why: "The first inserted key becomes the root; later keys hang below it." },
    { id: "s4t03-L1-6", level: 1, type: "mcq", marks: 1, q: "With h(k) = k mod 10, which pair of keys collides?", options: ["10 and 11", "37 and 97", "25 and 52", "37 and 73"], answer: 1,
      why: "Both leave remainder 7." },
    { id: "s4t03-L1-7", level: 1, type: "nat", marks: 1, q: "A tree has 48 nodes. It has ______ edges.", answer: 47, tol: 0.001,
      why: "Every node except the root has exactly one parent edge." },

    // ---------- Level 2 (8) ----------
    { id: "s4t03-L2-1", level: 2, type: "nat", marks: 1, q: "A full binary tree (every node has 0 or 2 children) has 17 nodes. It has ______ leaves.", answer: 9, tol: 0.001,
      why: "leaves = (n + 1)/2 = 9." },
    { id: "s4t03-L2-2", level: 2, type: "mcq", marks: 1, q: "Keys 8, 3, 10, 1, 6, 14, 4 are inserted into an empty BST in that order. The preorder traversal is", options: ["1 3 4 6 8 10 14", "8 3 1 6 4 10 14", "8 3 10 1 6 14 4", "1 4 6 3 14 10 8"], answer: 1,
      why: "8; left subtree 3 (children 1, 6; 4 under 6); right subtree 10 (right child 14). Preorder = root, left, right." },
    { id: "s4t03-L2-3", level: 2, type: "nat", marks: 1, q: "Keys 5, 10, 15, 20, 25 are inserted into an empty BST in that order. The height of the resulting tree is ______.", answer: 4, tol: 0.001,
      why: "Sorted input produces a chain of 5 nodes: 4 edges." },
    { id: "s4t03-L2-4", level: 2, type: "mcq", marks: 1, q: "Which array is a valid min-heap?", options: ["[1, 4, 2, 8, 5, 3]", "[1, 2, 3, 0, 5, 6]", "[1, 4, 2, 3, 5, 8]", "[2, 1, 3, 4, 5, 6]"], answer: 0,
      why: "Check parent ≤ children: 1 ≤ 4, 2; 4 ≤ 8, 5; 2 ≤ 3. In option 2, 4 > 3 (its child at index 3)." },
    { id: "s4t03-L2-5", level: 2, type: "mcq", marks: 1, q: "The worst-case cost of inserting one element into a binary heap of n elements is", options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"], answer: 2,
      why: "The new element sifts up at most the height of the tree." },
    { id: "s4t03-L2-6", level: 2, type: "nat", marks: 1, q: "A hash table with 13 slots uses h(k) = k mod 13 and chaining. After inserting 26, 39, 14, 52, 1, the length of the longest chain is ______.", answer: 3, tol: 0.001,
      why: "26, 39, 52 all map to slot 0; 14 and 1 map to slot 1." },
    { id: "s4t03-L2-7", level: 2, type: "mcq", marks: 1, q: "A binary tree has preorder X Y Z and inorder Y X Z. The tree is", options: ["root X with left child Z and right child Y", "root Y with children X and Z", "a chain X → Y → Z", "root X with left child Y and right child Z"], answer: 3,
      why: "Preorder's first element is the root; inorder places Y before X (left) and Z after (right)." },
    { id: "s4t03-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements about a binary search tree are TRUE?", options: ["The minimum key is at the leftmost node", "Search costs O(height)", "The root is always the median key", "Inserting keys in sorted order gives a tree of height n − 1"], answer: [0, 1, 3],
      why: "The root is simply the first key inserted (or whatever rotations left there); nothing forces it to be the median." },

    // ---------- Level 3 (8) ----------
    { id: "s4t03-L3-1", level: 3, type: "nat", marks: 2, q: "Keys 50, 20, 80, 10, 30, 70, 90, 25, 35, 65 are inserted into an empty BST in that order. The height of the tree is ______.", answer: 3, tol: 0.001,
      why: "Depth 0: 50; depth 1: 20, 80; depth 2: 10, 30, 70, 90; depth 3: 25, 35 (under 30), 65 (under 70)." },
    { id: "s4t03-L3-2", level: 3, type: "mcq", marks: 2, q: "A binary tree has inorder H D I B E A F C G and postorder H I D E B F G C A. Its preorder is", options: ["H D I B E A F C G", "A B H D I E C F G", "A B D H I E C F G", "A B D E H I C F G"], answer: 2,
      why: "Postorder's last is the root A; inorder splits into {H D I B E} and {F C G}. Left: postorder H I D E B ⇒ root B, left subtree {H D I} (root D with children H, I), right child E. Right: postorder F G C ⇒ root C with children F, G." },
    { id: "s4t03-L3-3", level: 3, type: "nat", marks: 2, q: "A hash table with 11 slots uses h(k) = k mod 11 and linear probing. Keys 22, 33, 15, 26, 44 are inserted in that order. Key 44 is stored in slot ______.", answer: 2, tol: 0.001,
      why: "22→0; 33→0 taken→1; 15→4; 26→4 taken→5; 44 mod 11 = 0: probes 0 (22), 1 (33), 2 free ⇒ slot 2." },
    { id: "s4t03-L3-4", level: 3, type: "nat", marks: 2, q: "In a min-heap stored as [4, 9, 6, 15, 12, 8, 7], extract-min is performed (last element moved to the root, then sifted down). The element at index 1 afterwards is ______.", answer: 9, tol: 0.001,
      why: "Move 7 to the root → [7, 9, 6, 15, 12, 8]; 7 > min child 6 (index 2) → swap → [6, 9, 7, 15, 12, 8]; 7 ≤ its child 8 so stop. Index 1 still holds 9." },
    { id: "s4t03-L3-5", level: 3, type: "mcq", marks: 2, q: "Linear probing with load factor α = 0.8. The expected number of probes for an UNSUCCESSFUL search is about", options: ["5", "2.5", "3", "13"], answer: 3,
      why: "½(1 + 1/(1 − α)²) = ½(1 + 25) = 13." },
    { id: "s4t03-L3-6", level: 3, type: "nat", marks: 2, q: "The number of structurally different binary trees with 6 nodes is ______.", answer: 132, tol: 0.001,
      why: "Catalan C₆ = C(12, 6)/7 = 924/7 = 132." },
    { id: "s4t03-L3-7", level: 3, type: "mcq", marks: 2, q: "Building a heap from an unsorted array of n elements by sifting down from the last internal node to the root costs", options: ["O(n)", "O(log n)", "O(n²)", "O(n log n)"], answer: 0,
      why: "Most nodes are near the bottom and sift only a little; the sum Σ (n/2^(k+1))·k is O(n)." },
    { id: "s4t03-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements about a min-heap of n distinct elements are TRUE?", options: ["The minimum is at the root", "The maximum is at a leaf", "The array is sorted in ascending order", "The second smallest is always at index 1"], answer: [0, 1],
      why: "The heap only orders parents against children: the array is not sorted, and the second smallest is a child of the root — index 1 or index 2." },

    // ---------- Level 4 (8) ----------
    { id: "s4t03-L4-1", level: 4, type: "nat", marks: 2, q: "In a BST, key 47 is deleted and replaced by its inorder successor. The right subtree of 47 contains the keys 60, 52, 70, 49, 55 (inserted in that order). The successor used is ______.", answer: 49, tol: 0.001,
      why: "The inorder successor is the smallest key in the right subtree: 49 (leftmost node under 60 → 52 → 49)." },
    { id: "s4t03-L4-2", level: 4, type: "mcq", marks: 2, q: "Which of the following sequences of visited keys is INCONSISTENT with searching for 38 in a binary search tree?", options: ["50, 20, 45, 30, 40, 38", "50, 20, 60, 38", "40, 20, 30, 35, 38", "50, 30, 45, 38"], answer: 1,
      why: "After going left at 50 every later key must be < 50, and after going right at 20 every later key must be > 20 — 60 breaks the first bound." },
    { id: "s4t03-L4-3", level: 4, type: "nat", marks: 2, q: "A complete binary tree has 20 nodes. The number of leaves is ______.", answer: 10, tol: 0.001,
      why: "In a complete tree the leaves are indices ⌊n/2⌋ … n − 1 (0-based): 10 … 19 — that is ⌈n/2⌉ = 10 leaves." },
    { id: "s4t03-L4-4", level: 4, type: "mcq", marks: 2, q: "Output of:\n\nimport heapq\nh = []\nfor x in [7, 2, 9, 4, 1, 8]:\n    heapq.heappush(h, x)\nheapq.heappop(h)\nheapq.heappush(h, 3)\nprint(h[0], len(h))", options: ["2 5", "3 6", "1 6", "2 6"], answer: 3,
      why: "After popping 1 the minimum is 2; pushing 3 restores six elements." },
    { id: "s4t03-L4-5", level: 4, type: "nat", marks: 2, q: "A hash table with 7 slots uses h(k) = k mod 7 and linear probing. Keys 50, 700, 76, 85, 92, 73 are inserted in that order. The number of slots probed (including the final empty one) when inserting 73 is ______.", answer: 2, tol: 0.001,
      why: "50→1; 700→0; 76→6; 85→1 taken→2; 92→1→2 taken→3. Then 73 mod 7 = 3: slot 3 holds 92, slot 4 is free ⇒ 2 probes." },
    { id: "s4t03-L4-6", level: 4, type: "mcq", marks: 2, q: "A binary tree has 31 leaves and every internal node has exactly two children. The total number of nodes is", options: ["61", "63", "62", "32"], answer: 0,
      why: "Full tree: internal = leaves − 1 = 30; total 61." },
    { id: "s4t03-L4-7", level: 4, type: "nat", marks: 2, q: "With chaining and a uniformly random hash, a table of 50 slots holds 120 keys. The expected number of keys examined in an unsuccessful search is ______. (1 decimal place)", answer: 2.4, tol: 0.05,
      why: "α = 120/50 = 2.4 keys in the examined chain on average." },
    { id: "s4t03-L4-8", level: 4, type: "msq", marks: 2, q: "Which statements about hashing are TRUE?", options: ["With chaining the load factor may exceed 1", "With open addressing the load factor must stay below 1", "Linear probing suffers from primary clustering", "Deleting a key from an open-addressed table can simply empty its slot without affecting later searches"], answer: [0, 1, 2],
      why: "Emptying a slot breaks probe sequences that passed through it; a tombstone is needed." },

    // ---------- Level 5 boss (9) ----------
    { id: "s4t03-L5-1", level: 5, type: "nat", marks: 1, q: "The minimum possible height of a binary tree with 40 nodes is ______.", answer: 5, tol: 0.001,
      why: "⌈log₂ 41⌉ − 1 = 6 − 1 = 5 (height 4 holds at most 31 nodes)." },
    { id: "s4t03-L5-2", level: 5, type: "mcq", marks: 1, q: "The postorder traversal of the BST built by inserting 12, 6, 18, 3, 9, 15 (in that order) is", options: ["3 6 9 12 15 18", "12 6 3 9 18 15", "3 9 6 15 18 12", "3 9 15 6 18 12"], answer: 2,
      why: "Left subtree (6; 3, 9) then right subtree (18; 15) then the root." },
    { id: "s4t03-L5-3", level: 5, type: "nat", marks: 2, q: "Keys 41, 23, 58, 11, 30, 47, 65, 27, 33, 44, 50 are inserted into an empty BST in that order. The number of leaves is ______.", answer: 6, tol: 0.001,
      why: "Leaves: 11, 27, 33, 44, 50, 65 (23 has children 11, 30; 30 has 27, 33; 58 has 47, 65; 47 has 44, 50)." },
    { id: "s4t03-L5-4", level: 5, type: "mcq", marks: 2, q: "Output of:\n\ndef h(node):\n    if node is None:\n        return -1\n    return 1 + max(h(node[1]), h(node[2]))\n\n# node = (value, left, right)\nt = (1, (2, (4, None, None), (5, (8, None, None), None)), (3, None, (6, None, (7, None, None))))\nprint(h(t))", options: ["2", "3", "4", "7"], answer: 1,
      why: "Longest paths: 1→2→5→8 and 1→3→6→7, both 3 edges." },
    { id: "s4t03-L5-5", level: 5, type: "nat", marks: 2, q: "The min-heap [3, 8, 5, 10, 9, 7] receives an insert of 4 (append, then sift up). The index of 4 after the operation is ______.", answer: 2, tol: 0.001,
      why: "Appended at index 6 whose parent is index 2 (5): 4 < 5 swap → index 2; parent index 0 holds 3 < 4, stop." },
    { id: "s4t03-L5-6", level: 5, type: "nat", marks: 2, q: "Linear probing with load factor α = 0.75. Using ½(1 + 1/(1 − α)²), the expected number of probes in an unsuccessful search is ______. (1 decimal place)", answer: 8.5, tol: 0.05,
      why: "1/(0.25)² = 16; ½(1 + 16) = 8.5." },
    { id: "s4t03-L5-7", level: 5, type: "mcq", marks: 2, q: "A hash table with 10 slots uses h(k) = k mod 10 and QUADRATIC probing (h(k) + i²) mod 10, i = 0, 1, 2, …. Keys 21, 31, 41 are inserted in that order. Key 41 is stored in slot", options: ["3", "2", "4", "5"], answer: 3,
      why: "21→1; 31→1 taken→(1+1)=2; 41→1 taken→2 taken→(1+4)=5 free." },
    { id: "s4t03-L5-8", level: 5, type: "mcq", marks: 2, q: "Which pair of traversals does NOT determine a general binary tree uniquely?", options: ["preorder and postorder", "inorder and preorder", "inorder and level order", "inorder and postorder"], answer: 0,
      why: "A root with a single child gives the same preorder/postorder whether the child is left or right." },
    { id: "s4t03-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["The number of BSTs on 5 distinct keys is 42", "A full binary tree always has an odd number of nodes", "In any binary tree the number of nodes with two children equals the number of leaves minus one", "A complete binary tree with 15 nodes has height 4"], answer: [0, 1, 2],
      why: "C₅ = 42; full ⇒ n = 2i + 1; the two-children count identity holds for every binary tree; 15 nodes fill exactly 4 levels, height ⌊log₂ 15⌋ = 3." }
  ]
};

// Topic pack: s5t04 File organization and indexing  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s5t04"] = {
  id: "s5t04",
  title: "File organization and indexing",
  whyItMatters: "Index questions are arithmetic: records per block, blocks per file, index entries per block, B⁺-tree order from a block size, number of levels for N records. GATE DA keeps the computation small; the only skill is knowing which formula applies to which index type (primary/clustering/secondary, dense/sparse, single-level/multi-level, B/B⁺-tree).",

  surveyQuestions: [
    "What is the blocking factor, and how many blocks does a file of r records occupy?",
    "How do primary, clustering and secondary indexes differ, and which are dense or sparse?",
    "How many index entries and index blocks does a single-level index need, and how many levels does a multi-level index need?",
    "How is the order (fan-out) of a B⁺-tree computed from block size, key size and pointer size?",
    "What are the minimum and maximum numbers of keys/children in a B⁺-tree node of order p, and how does a split work?",
    "Why are B⁺-trees preferred over B-trees for range queries, and what is a hash index good for?"
  ],

  mindmap: {
    label: "Files & indexes",
    children: [
      { label: "Blocking", children: [
        { label: "bfr = ⌊B / R⌋ records per block" },
        { label: "blocks b = ⌈r / bfr⌉" },
        { label: "unspanned organisation wastes B − bfr·R per block" },
        { label: "heap: linear search b/2 blocks avg" },
        { label: "sorted file: binary search ⌈log₂ b⌉ blocks" }
      ]},
      { label: "Index types", children: [
        { label: "primary: on ordering key field; sparse; one entry per block" },
        { label: "clustering: on ordering non-key field; one entry per distinct value" },
        { label: "secondary: on non-ordering field; dense (on key) or indirection" },
        { label: "dense: entry per record; sparse: entry per block" }
      ]},
      { label: "Single/multi-level", children: [
        { label: "index entry = key + block pointer" },
        { label: "index bfr = ⌊B / (K + P)⌋" },
        { label: "index blocks = ⌈entries / index bfr⌉" },
        { label: "levels until one block; cost = levels + 1 block accesses" }
      ]},
      { label: "B⁺-tree", children: [
        { label: "internal order p: p·P + (p−1)·K ≤ B" },
        { label: "leaf order p_leaf: p_leaf·(K + Pr) + P ≤ B" },
        { label: "internal node: ⌈p/2⌉ … p children" },
        { label: "all records at leaves; leaves linked" },
        { label: "height ≈ log_fanout(N); search = height + 1 I/Os" }
      ]},
      { label: "B-tree & hashing", children: [
        { label: "B-tree: records in internal nodes too" },
        { label: "hash index: O(1) equality; no range queries" },
        { label: "use a B⁺-tree for ranges" }
      ]}
    ]
  },

  notes: [
    { cue: "Blocking and file organisation", items: [
      { t: "formula", x: "Blocking factor bfr = ⌊B / R⌋ for block size B and fixed record size R (unspanned: a record never crosses a block boundary). A file of r records needs b = ⌈r / bfr⌉ blocks. A heap file needs on average b/2 block reads to find an existing record (b for a miss); a file sorted on the search key needs ⌈log₂ b⌉ with binary search." },
      { t: "example", x: "B = 4096 bytes, R = 150 bytes: bfr = ⌊4096/150⌋ = 27 records per block, wasting 4096 − 27·150 = 46 bytes. r = 100,000 records ⇒ ⌈100000/27⌉ = 3704 blocks. Linear search averages 1852 block reads; binary search on the sorted file needs ⌈log₂ 3704⌉ = 12." },
      { t: "trap", x: "Always floor the blocking factor and ceil the block count. If record size exceeds half the block, bfr = 1 and the waste is large. Spanned organisation (records may cross blocks) is not assumed unless stated." }
    ]},
    { cue: "Single-level indexes", items: [
      { t: "def", x: "An index entry is (search-key value, block pointer). PRIMARY index: on the ordering KEY field of a sorted file; sparse — one entry per data block (the anchor record's key), so entries = b. CLUSTERING index: on the ordering NON-key field; one entry per distinct value (sparse). SECONDARY index: on any non-ordering field; on a candidate key it is DENSE with one entry per record (entries = r); on a non-key it needs indirection (entry → block of record pointers)." },
      { t: "formula", x: "Index blocking factor bfr_i = ⌊B / (K + P)⌋ for key size K and block-pointer size P. Index blocks b_i = ⌈entries / bfr_i⌉. Search cost through a single-level index = ⌈log₂ b_i⌉ (binary search in the index) + 1 (fetch the data block). A dense secondary index on a key has r entries, so it is much larger than a primary index with b entries." },
      { t: "example", x: "File: r = 100,000, bfr = 27, b = 3704; key K = 9 bytes, pointer P = 7 bytes, B = 4096. Index bfr_i = ⌊4096/16⌋ = 256. Primary index: 3704 entries ⇒ ⌈3704/256⌉ = 15 blocks; search ⌈log₂ 15⌉ + 1 = 5 block accesses. Secondary index on the same key: 100,000 entries ⇒ 391 blocks; search ⌈log₂ 391⌉ + 1 = 10 accesses." }
    ]},
    { cue: "Multi-level indexes", items: [
      { t: "formula", x: "Build an index on the index: level 1 has b₁ = ⌈entries / bfr_i⌉ blocks, level 2 has ⌈b₁ / bfr_i⌉, … until a level fits in one block. Number of levels t = ⌈log_{bfr_i}(entries)⌉ (check by repeated division). Search cost = t + 1 block accesses (one per level, plus the data block)." },
      { t: "example", x: "Secondary index with 100,000 entries and bfr_i = 256: level 1 = 391 blocks, level 2 = ⌈391/256⌉ = 2 blocks, level 3 = 1 block ⇒ 3 levels, search cost 3 + 1 = 4 accesses (down from 10 with binary search on the single-level index). Primary index with 3704 entries: 15 → 1: 2 levels, cost 3." }
    ]},
    { cue: "B⁺-trees", items: [
      { t: "def", x: "A B⁺-tree is a balanced multi-level index that stays balanced under insertions and deletions. Internal nodes hold up to p − 1 keys and p tree pointers (order p); all data pointers are in the leaves, which hold up to p_leaf (key, record-pointer) pairs plus a next-leaf pointer, so leaves are linked for range scans. Every internal node except the root is at least half full: ⌈p/2⌉ to p children; the root has 2 to p children (or is a leaf). All leaves are at the same depth." },
      { t: "formula", x: "Order from sizes: internal p is the largest integer with p·P + (p − 1)·K ≤ B; leaf p_leaf is the largest with p_leaf·(K + Pr) + P ≤ B (Pr = record pointer size, P = block pointer). Minimum keys in an internal non-root node = ⌈p/2⌉ − 1; a leaf holds ⌈p_leaf/2⌉ to p_leaf entries. Insertion into a full node splits it (leaf: ⌈(p_leaf+1)/2⌉ stay, rest move right; the first key of the new right leaf is COPIED up; internal split PUSHES the middle key up). Height grows only when the root splits." },
      { t: "example", x: "B = 1024, K = 10, P = 8, Pr = 8. Internal: 8p + 10(p − 1) ≤ 1024 ⇒ 18p ≤ 1034 ⇒ p = 57. Leaf: 18·p_leaf + 8 ≤ 1024 ⇒ p_leaf = 56. If every node is ~70% full (fan-out 40, leaf 39 entries): a 2-level tree (root + leaves) indexes 40 × 39 = 1560 records; 3 levels 40² × 39 = 62,400; 4 levels about 2.5 million. Search cost = height + 1 (the data block)." },
      { t: "trap", x: "B-tree vs B⁺-tree: in a B-tree keys and data pointers also appear in internal nodes, so the fan-out is smaller and a range query must traverse the tree; in a B⁺-tree internal nodes hold only keys, every key appears in a leaf, and leaves are linked, so range queries are a leaf scan. The MAXIMUM number of keys in a B⁺-tree of order p and height h (root at height 0, h+1 levels): p^h leaves × p_leaf. The minimum height for N records uses full nodes; the maximum height uses half-full nodes." },
      { t: "formula", x: "Hash index: h(key) → bucket; equality search in O(1) on average, but buckets carry no ordering, so range queries and min/max are unsupported — use a B⁺-tree for those." }
    ]}
  ],

  summary: "bfr = ⌊B/R⌋, blocks = ⌈r/bfr⌉; heap b/2 avg, sorted ⌈log₂ b⌉. Primary index: ordering key, sparse, b entries; clustering: ordering non-key, one per distinct value; secondary: non-ordering, dense on a key (r entries). Index bfr_i = ⌊B/(K+P)⌋, index blocks ⌈entries/bfr_i⌉, single-level cost ⌈log₂ b_i⌉ + 1, multi-level cost levels + 1 (levels = repeated ⌈·/bfr_i⌉ until 1). B⁺-tree order: p·P + (p−1)·K ≤ B; leaf p_leaf·(K+Pr) + P ≤ B; non-root internal ⌈p/2⌉..p children; leaf splits copy the key up, internal splits push it up; height grows on root split; range queries via linked leaves; B-tree stores data pointers in internal nodes. Hash index: equality only.",

  examples: [
    { q: "A file has 20,000 records of 100 bytes in blocks of 2048 bytes (unspanned). A primary index uses 12-byte keys and 6-byte block pointers. How many index blocks, and how many block accesses to find a record by key via binary search on the index?",
      a: "bfr = ⌊2048/100⌋ = 20; b = 1000 data blocks. Index bfr_i = ⌊2048/18⌋ = 113; entries = 1000 (sparse) ⇒ ⌈1000/113⌉ = 9 index blocks. Cost ⌈log₂ 9⌉ + 1 = 4 + 1 = 5." },
    { q: "Same file; a dense secondary index on a different candidate key (same key and pointer sizes). How many index blocks, and how many levels if made multi-level?",
      a: "20,000 entries ⇒ ⌈20000/113⌉ = 177 blocks at level 1; level 2 ⌈177/113⌉ = 2; level 3 = 1. Three levels; a search costs 3 + 1 = 4 accesses." },
    { q: "Block size 512 bytes, search key 16 bytes, block pointer 8 bytes, record pointer 8 bytes. Find the B⁺-tree orders p (internal) and p_leaf.",
      a: "Internal: 8p + 16(p − 1) ≤ 512 ⇒ 24p ≤ 528 ⇒ p = 22. Leaf: 24·p_leaf + 8 ≤ 512 ⇒ p_leaf ≤ 21 ⇒ p_leaf = 21." }
  ],

  videos: [
    { title: "NPTEL — Database Management System (Partha Pratim Das, IIT Kharagpur): weeks 7–8, storage, file organisation, indexing, B⁺-trees", url: "https://onlinecourses.nptel.ac.in/noc22_cs91/preview", note: "The index-size arithmetic exactly as GATE asks it." },
    { title: "Stanford (edX) — Databases: Advanced Topics in SQL (Jennifer Widom)", url: "https://www.edx.org/course/advanced-topics-in-sql", note: "The indexes mini-course: when an index helps and when it doesn't." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'file organization, indexing (e.g., B and B+ trees)'." }
  ],

  flashcards: [
    { f: "Blocking factor and number of blocks", b: "bfr = ⌊B / R⌋; blocks = ⌈r / bfr⌉" },
    { f: "Heap file vs sorted file search cost (blocks)", b: "b/2 on average vs ⌈log₂ b⌉" },
    { f: "Primary index", b: "on the ordering key field; sparse; one entry per data block" },
    { f: "Clustering index", b: "on the ordering non-key field; one entry per distinct value" },
    { f: "Secondary index on a candidate key", b: "dense: one entry per record" },
    { f: "Index blocking factor", b: "⌊B / (K + P)⌋ — key size plus block-pointer size" },
    { f: "Single-level index search cost", b: "⌈log₂(index blocks)⌉ + 1" },
    { f: "Multi-level index search cost", b: "number of levels + 1" },
    { f: "B⁺-tree internal order p", b: "largest p with p·P + (p − 1)·K ≤ B" },
    { f: "B⁺-tree leaf order", b: "largest p_leaf with p_leaf·(K + Pr) + P ≤ B" },
    { f: "Minimum children of a non-root internal B⁺-tree node", b: "⌈p/2⌉" },
    { f: "B⁺-tree vs B-tree", b: "B⁺: data pointers only in linked leaves ⇒ larger fan-out, easy range scans" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s5t04-L1-1", level: 1, type: "nat", marks: 1, q: "Block size 2048 bytes, record size 90 bytes, unspanned. The blocking factor is ______.", answer: 22, tol: 0.001,
      why: "⌊2048/90⌋ = 22 (22·90 = 1980 ≤ 2048 < 2070)." },
    { id: "s5t04-L1-2", level: 1, type: "mcq", marks: 1, q: "A primary index is built on", options: ["the ordering key field of a sorted file", "any non-key field", "a hashed field", "the ordering non-key field"], answer: 0,
      why: "A primary index is defined on the field the file is physically sorted on, and that field is a key." },
    { id: "s5t04-L1-3", level: 1, type: "mcq", marks: 1, q: "In a B⁺-tree, data (record) pointers are stored", options: ["only in the root", "in every node", "only in the leaf nodes", "only in internal nodes"], answer: 2,
      why: "Internal nodes carry only keys and tree pointers; that is what makes the fan-out large." },
    { id: "s5t04-L1-4", level: 1, type: "nat", marks: 1, q: "A file of 50,000 records has blocking factor 40. The number of blocks is ______.", answer: 1250, tol: 0.001,
      why: "⌈50000/40⌉ = 1250." },
    { id: "s5t04-L1-5", level: 1, type: "mcq", marks: 1, q: "Which index type is dense?", options: ["a clustering index", "a primary index", "a sparse index", "a secondary index on a candidate key"], answer: 3,
      why: "Records are not ordered on the secondary field, so every record needs its own entry." },

    // ---------- Level 2 (6) ----------
    { id: "s5t04-L2-1", level: 2, type: "nat", marks: 1, q: "A sorted file occupies 3000 blocks. The number of block accesses for a binary search on the file is ______.", answer: 12, tol: 0.001,
      why: "⌈log₂ 3000⌉ = 12 (2¹¹ = 2048 < 3000 ≤ 4096)." },
    { id: "s5t04-L2-2", level: 2, type: "nat", marks: 1, q: "Block size 1024 bytes, index key 14 bytes, block pointer 6 bytes. The index blocking factor is ______.", answer: 51, tol: 0.001,
      why: "⌊1024/20⌋ = 51." },
    { id: "s5t04-L2-3", level: 2, type: "mcq", marks: 1, q: "A B⁺-tree internal node of order p (p tree pointers) can hold at most", options: ["2p keys", "p − 1 keys", "p keys", "p + 1 keys"], answer: 1,
      why: "Keys separate the p child pointers." },
    { id: "s5t04-L2-4", level: 2, type: "nat", marks: 1, q: "A data file has 4000 blocks. A primary index on it has an index blocking factor of 80. The number of index blocks is ______.", answer: 50, tol: 0.001,
      why: "A primary index is sparse: 4000 entries, ⌈4000/80⌉ = 50." },
    { id: "s5t04-L2-5", level: 2, type: "mcq", marks: 1, q: "A hash index is NOT useful for", options: ["equality search on the hashed field", "point lookups by primary key", "detecting duplicate keys", "range queries on the hashed field"], answer: 3,
      why: "Hashing destroys ordering; neighbouring keys land in unrelated buckets." },
    { id: "s5t04-L2-6", level: 2, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["A clustering index has one entry per distinct value of the ordering field", "A dense index has one entry per record", "A primary index has one entry per record", "A primary index is built on a non-ordering field"], answer: [0, 1],
      why: "A primary index is sparse (one entry per block) and is built on the ordering key field." },

    // ---------- Level 3 (6) ----------
    { id: "s5t04-L3-1", level: 3, type: "nat", marks: 2, q: "A file has 30,000 records of 120 bytes; block size 4096 bytes (unspanned). A primary index has 10-byte keys and 6-byte block pointers. The number of index blocks is ______.", answer: 4, tol: 0.001,
      why: "bfr = ⌊4096/120⌋ = 34; b = ⌈30000/34⌉ = 883; bfr_i = ⌊4096/16⌋ = 256; ⌈883/256⌉ = 4." },
    { id: "s5t04-L3-2", level: 3, type: "nat", marks: 2, q: "Same file (30,000 records, bfr_i = 256): a dense secondary index on a candidate key has ______ index blocks.", answer: 118, tol: 0.001,
      why: "30,000 entries ⇒ ⌈30000/256⌉ = 118." },
    { id: "s5t04-L3-3", level: 3, type: "nat", marks: 2, q: "Block size 2048 bytes, search-key size 12 bytes, block-pointer size 8 bytes. The order p (maximum number of tree pointers) of a B⁺-tree internal node is ______.", answer: 103, tol: 0.001,
      why: "8p + 12(p − 1) ≤ 2048 ⇒ 20p ≤ 2060 ⇒ p = 103." },
    { id: "s5t04-L3-4", level: 3, type: "mcq", marks: 2, q: "A dense index has 12,000 entries and index blocking factor 100. Made multi-level, it has", options: ["3 levels", "2 levels", "1 level", "4 levels"], answer: 0,
      why: "Level 1: 120 blocks; level 2: ⌈120/100⌉ = 2; level 3: 1." },
    { id: "s5t04-L3-5", level: 3, type: "mcq", marks: 1, q: "A non-root internal node of a B⁺-tree of order 9 must have at least", options: ["9 children", "5 children", "2 children", "4 children"], answer: 1,
      why: "⌈9/2⌉ = 5 children (4 keys)." },
    { id: "s5t04-L3-6", level: 3, type: "msq", marks: 2, q: "Compared with a B-tree of the same block size, a B⁺-tree", options: ["has larger fan-out in internal nodes", "supports range queries through linked leaves", "stores record pointers in internal nodes as well as leaves", "stores each key value at most once in the whole tree"], answer: [0, 1],
      why: "A B⁺-tree keeps record pointers only in leaves (that is what raises the fan-out), and a separator key can appear both in an internal node and in a leaf." },

    // ---------- Level 4 (6) ----------
    { id: "s5t04-L4-1", level: 4, type: "nat", marks: 2, q: "Block size 512 bytes, key 9 bytes, block pointer 7 bytes, record pointer 7 bytes. The leaf order p_leaf (maximum (key, record-pointer) pairs in a leaf, leaving room for one next-leaf block pointer) is ______.", answer: 31, tol: 0.001,
      why: "16·p_leaf + 7 ≤ 512 ⇒ p_leaf ≤ 31.56 ⇒ 31." },
    { id: "s5t04-L4-2", level: 4, type: "nat", marks: 2, q: "A B⁺-tree has internal fan-out 60 and leaves holding 50 entries, all nodes full. With a root, one level of internal nodes below it, and then leaves (3 levels in total), the maximum number of records indexed is ______.", answer: 180000, tol: 0.001,
      why: "60 × 60 leaves × 50 entries = 180,000." },
    { id: "s5t04-L4-3", level: 4, type: "mcq", marks: 2, q: "A multi-level primary index has 3 levels. Finding one record by its key costs", options: ["3 block accesses", "1 block access", "4 block accesses", "⌈log₂ 3⌉ + 1 block accesses"], answer: 2,
      why: "One block per index level plus the data block." },
    { id: "s5t04-L4-4", level: 4, type: "nat", marks: 2, q: "A file has 8000 blocks. A primary index with bfr_i = 90 is built and then made multi-level. The number of index levels is ______.", answer: 2, tol: 0.001,
      why: "Level 1: ⌈8000/90⌉ = 89 blocks, which already fits in one level-2 block (⌈89/90⌉ = 1): 2 levels." },
    { id: "s5t04-L4-5", level: 4, type: "mcq", marks: 2, q: "A B⁺-tree leaf of order 5 (holds at most 5 entries) is full with keys 10, 20, 30, 40, 50 and key 35 is inserted. After the split, the key copied up to the parent is", options: ["35", "30", "40", "50"], answer: 0,
      why: "Keys 10, 20, 30, 35, 40, 50 split 3 | 3 under either rounding convention; the first key of the new right leaf, 35, is copied to the parent." },
    { id: "s5t04-L4-6", level: 4, type: "msq", marks: 2, q: "Which statements about B⁺-tree insertion are TRUE?", options: ["A leaf split copies a key up to the parent", "An internal-node split copies the middle key into both new children", "The height increases whenever any leaf splits", "Every insertion causes a split"], answer: [0],
      why: "Internal splits PUSH the middle key up (it leaves the children); height grows only on a root split; most insertions fit without splitting." },

    // ---------- Level 5 boss (7) ----------
    { id: "s5t04-L5-1", level: 5, type: "nat", marks: 1, q: "Block size 4096 bytes, record size 250 bytes (unspanned). The number of bytes wasted per block is ______.", answer: 96, tol: 0.001,
      why: "bfr = 16; 4096 − 16·250 = 96." },
    { id: "s5t04-L5-2", level: 5, type: "mcq", marks: 1, q: "A clustering index is built on", options: ["the ordering key field", "the ordering non-key field", "a non-ordering key field", "the hash field"], answer: 1,
      why: "Records are physically ordered on the field, but the field is not unique." },
    { id: "s5t04-L5-3", level: 5, type: "nat", marks: 2, q: "A file has 60,000 records, bfr 25. A dense secondary index with bfr_i 200 is built on a candidate key. Binary search on the single-level index followed by the data block fetch costs ______ block accesses.", answer: 10, tol: 0.001,
      why: "Index blocks ⌈60000/200⌉ = 300; ⌈log₂ 300⌉ = 9; plus 1 data block = 10." },
    { id: "s5t04-L5-4", level: 5, type: "nat", marks: 2, q: "Same index (300 index blocks, bfr_i 200) converted to a multi-level index: the search cost in block accesses is ______.", answer: 4, tol: 0.001,
      why: "Level 1: 300 blocks; level 2: ⌈300/200⌉ = 2; level 3: 1. Three levels, plus the data block: 4." },
    { id: "s5t04-L5-5", level: 5, type: "mcq", marks: 2, q: "Block size 1024 bytes, key 20 bytes, block pointer 12 bytes. The order p of a B⁺-tree internal node is", options: ["32", "33", "31", "51"], answer: 0,
      why: "12p + 20(p − 1) ≤ 1024 ⇒ 32p ≤ 1044 ⇒ p = 32." },
    { id: "s5t04-L5-6", level: 5, type: "nat", marks: 2, q: "A B⁺-tree of order p = 5 (internal nodes have 3 to 5 children; root at least 2). With 3 levels (root, internal, leaf) and every node minimally filled, leaves holding at least 2 entries each, the MINIMUM number of records in the tree is ______.", answer: 12, tol: 0.001,
      why: "Root 2 children; each internal node ⌈5/2⌉ = 3 children ⇒ 6 leaves; 6 × 2 = 12." },
    { id: "s5t04-L5-7", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["A primary index is smaller than a dense secondary index on the same file", "Binary search on a sorted file of b blocks costs ⌈log₂ b⌉ block accesses", "A hash index supports range queries efficiently", "In a B⁺-tree all leaf nodes are at the same depth"], answer: [0, 1, 3],
      why: "Hash indexes serve equality lookups only." }
  ]
};

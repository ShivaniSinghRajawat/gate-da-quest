// Topic pack: s4t05 Divide and conquer — mergesort, quicksort, recurrences  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s4t05"] = {
  id: "s4t05",
  title: "Divide and conquer: mergesort, quicksort",
  whyItMatters: "Mergesort and quicksort are the two sorts GATE actually computes with: comparisons made by merge, the pivot's final index after a partition, the recurrence and its solution, why quicksort's worst case is O(n²) and how randomisation fixes it. The same recurrence skills (master theorem, recursion trees) carry over to every later complexity question.",

  surveyQuestions: [
    "What are the three steps of divide and conquer, and where does the work go in mergesort vs quicksort?",
    "How many comparisons does merging two sorted lists of sizes p and q make at most, and at least?",
    "What does Lomuto partition do step by step, and where does the pivot end up?",
    "Why is quicksort O(n²) on sorted input with a first-element pivot, and what does a random pivot change?",
    "How do I solve T(n) = aT(n/b) + f(n) with the master theorem, and T(n) = T(n − 1) + n without it?",
    "Which of mergesort / quicksort / heapsort is stable, in place, and what are their space costs?"
  ],

  mindmap: {
    label: "Divide & conquer",
    children: [
      { label: "Pattern", children: [
        { label: "divide → conquer (recurse) → combine" },
        { label: "recurrence T(n) = aT(n/b) + f(n)" },
        { label: "recursion tree; depth log_b n" }
      ]},
      { label: "Mergesort", children: [
        { label: "split halves; merge O(n)" },
        { label: "T(n) = 2T(n/2) + n ⇒ Θ(n log n) always" },
        { label: "merge comparisons: between min(p,q) and p+q−1" },
        { label: "stable; O(n) extra space; not in place" },
        { label: "counts inversions in O(n log n)" },
        { label: "good for linked lists / external sort" }
      ]},
      { label: "Quicksort", children: [
        { label: "partition around pivot; recurse on sides" },
        { label: "Lomuto: pivot last, i tracks < boundary" },
        { label: "Hoare: two pointers meet" },
        { label: "best/avg Θ(n log n); worst Θ(n²) (sorted, first/last pivot)" },
        { label: "random / median-of-3 pivot" },
        { label: "in place; not stable; O(log n) stack avg" },
        { label: "quickselect: k-th smallest in O(n) avg" }
      ]},
      { label: "Master theorem", children: [
        { label: "compare f(n) with n^(log_b a)" },
        { label: "T=2T(n/2)+n → n log n" },
        { label: "T=2T(n/2)+1 → n" },
        { label: "T=T(n/2)+1 → log n (binary search)" },
        { label: "T=4T(n/2)+n → n²; T=8T(n/2)+n² → n³" },
        { label: "T=T(n−1)+n → n²; T=T(n−1)+1 → n; T=2T(n−1)+1 → 2ⁿ" }
      ]},
      { label: "Other D&C", children: [
        { label: "binary search; power by squaring O(log n)" },
        { label: "max subarray O(n log n)" },
        { label: "Strassen 7 multiplications ⇒ n^2.81" },
        { label: "lower bound for comparison sorting Ω(n log n)" }
      ]}
    ]
  },

  notes: [
    { cue: "Mergesort", items: [
      { t: "def", x: "Mergesort splits the array into two halves, sorts each recursively, and merges the two sorted halves with a linear scan. Base case: one element. Recurrence T(n) = 2T(n/2) + Θ(n) ⇒ Θ(n log n) in the best, average and worst case. The recursion depth is ⌈log₂ n⌉ and each level does Θ(n) merge work." },
      { t: "formula", x: "Merging sorted lists of sizes p and q uses at most p + q − 1 comparisons (worst case: the lists interleave, e.g. [1, 3, 5] and [2, 4, 6] → 5 comparisons) and at least min(p, q) (one list is entirely smaller: [1, 2, 3] with [4, 5, 6] → 3 comparisons). Merging k sorted lists of total size n with a min-heap costs O(n log k)." },
      { t: "example", x: "Sorting [38, 27, 43, 3] by mergesort: split → [38, 27] and [43, 3]; each sorts to [27, 38], [3, 43] with 1 comparison; merge: compare 27–3 (3 out), 27–43 (27 out), 38–43 (38 out), 43 remains — 3 comparisons. Total 5. For n = 8 the worst-case comparison count is 17, the best 12; in general at most n⌈log₂ n⌉ − 2^⌈log₂ n⌉ + 1." },
      { t: "trap", x: "Mergesort is stable (take from the left list on ties) and needs Θ(n) auxiliary space for arrays — it is not in place. On linked lists it needs no extra array and is the natural choice. It is the algorithm behind counting inversions: when an element of the right half is taken during merge, add the number of elements still remaining in the left half." }
    ]},
    { cue: "Quicksort and partition", items: [
      { t: "def", x: "Quicksort picks a pivot, partitions the array so that everything ≤ pivot is on the left and everything > pivot on the right, places the pivot between them (its FINAL sorted position), then recurses on the two sides. No merge step: all the work is in the partition, which is Θ(n) with n − 1 comparisons." },
      { t: "example", x: "Lomuto partition (pivot = last element):\ni = lo − 1\nfor j in range(lo, hi):\n    if a[j] <= a[hi]:\n        i += 1; a[i], a[j] = a[j], a[i]\na[i+1], a[hi] = a[hi], a[i+1]\nreturn i + 1\nOn [9, 4, 7, 1, 6] with pivot 6: j=0 (9 > 6 skip); j=1 (4 ≤ 6: i=0, swap → [4, 9, 7, 1, 6]); j=2 skip; j=3 (1 ≤ 6: i=1, swap → [4, 1, 7, 9, 6]); final swap a[2]↔a[4] → [4, 1, 6, 9, 7]; pivot index 2. The pivot ends at index lo + (number of elements ≤ pivot, excluding itself)." },
      { t: "formula", x: "Average case: T(n) = n − 1 + (2/n) Σ T(k) ⇒ ≈ 1.39 n log₂ n comparisons, Θ(n log n). Best case: pivot always the median ⇒ T(n) = 2T(n/2) + n. Worst case: pivot always an extreme (sorted or reverse-sorted input with first/last pivot, or all-equal keys with a naive partition) ⇒ T(n) = T(n − 1) + n ⇒ n(n − 1)/2 comparisons, Θ(n²), and recursion depth n. A random pivot or median-of-three makes the worst case vanishingly unlikely; a fixed 'middle element' pivot still has adversarial inputs." },
      { t: "trap", x: "Quicksort is in place (O(1) extra beyond the stack) but NOT stable: the long swaps in partition reorder equal keys. Stack depth is O(log n) expected, O(n) worst; recursing on the smaller side first and looping on the larger bounds it to O(log n). Quickselect (recurse into only one side) finds the k-th smallest in O(n) expected, O(n²) worst; median-of-medians makes it O(n) worst case." }
    ]},
    { cue: "Solving recurrences", items: [
      { t: "formula", x: "Master theorem for T(n) = aT(n/b) + f(n), with c = log_b a: if f(n) = O(n^(c−ε)) then T = Θ(n^c); if f(n) = Θ(n^c) then T = Θ(n^c log n); if f(n) = Ω(n^(c+ε)) (and regular) then T = Θ(f(n)). Also f(n) = Θ(n^c log^k n) ⇒ Θ(n^c log^(k+1) n)." },
      { t: "example", x: "T = 2T(n/2) + n: c = 1, case 2 ⇒ n log n (mergesort). T = 2T(n/2) + 1: c = 1 > 0 ⇒ Θ(n) (tree traversal). T = T(n/2) + 1: c = 0 ⇒ log n (binary search). T = 4T(n/2) + n: c = 2 ⇒ n². T = 8T(n/2) + n²: c = 3 ⇒ n³ (naive matrix multiply). T = 7T(n/2) + n²: c = log₂ 7 ≈ 2.81 ⇒ n^2.81 (Strassen). T = 2T(n/2) + n²: f dominates ⇒ n². T = 3T(n/2) + n: c = log₂ 3 ≈ 1.585 ⇒ n^1.585 (Karatsuba). T = 2T(n/2) + n log n: case 2 extension ⇒ n log² n. T = 2T(n/4) + √n: c = ½ ⇒ √n log n." },
      { t: "formula", x: "Subtract-and-conquer recurrences by unrolling: T(n) = T(n − 1) + n ⇒ n(n+1)/2 = Θ(n²); T(n) = T(n − 1) + 1 ⇒ Θ(n); T(n) = T(n − 1) + log n ⇒ Θ(n log n); T(n) = 2T(n − 1) + 1 ⇒ Θ(2ⁿ) (Towers of Hanoi, exactly 2ⁿ − 1 moves); T(n) = T(n − 1) + T(n − 2) + 1 ⇒ Θ(φⁿ) (naive Fibonacci). T(n) = T(√n) + 1 ⇒ Θ(log log n)." },
      { t: "example", x: "Exact values: T(1) = 0, T(n) = 2T(n/2) + n gives T(2) = 2, T(4) = 8, T(8) = 24, T(16) = 64 — that is n log₂ n. With T(1) = 1 and T(n) = 2T(n/2) + 1: T(8) = 15 = 2n − 1. With T(1) = 1 and T(n) = 3T(n/2) + n: T(2) = 5, T(4) = 19, T(8) = 65. Recursion-tree check: a^depth leaves, depth log_b n." }
    ]},
    { cue: "Comparison of sorts", items: [
      { t: "formula", x: "Mergesort: Θ(n log n) all cases, stable, Θ(n) extra. Quicksort: Θ(n log n) expected, Θ(n²) worst, in place, unstable, fastest in practice. Heapsort: Θ(n log n) all cases, in place, unstable, poor cache behaviour. Any comparison sort needs Ω(n log n) comparisons in the worst case (⌈log₂ n!⌉, e.g. 5 elements need at least 7). Counting/radix sort beat this only by not comparing (keys from a small range). Python's sorted() is Timsort (merge-based, stable)." },
      { t: "trap", x: "Power by repeated squaring is divide and conquer: xⁿ with T(n) = T(n/2) + 1 ⇒ O(log n) multiplications (x¹³ needs 5: x², x³, x⁶, x¹², x¹³ via the binary method 1101). The maximum-subarray D&C solution is O(n log n) (Kadane's linear scan is better). Finding both min and max with D&C uses ⌈3n/2⌉ − 2 comparisons instead of 2n − 2." }
    ]}
  ],

  summary: "Mergesort: split, recurse, merge; T = 2T(n/2) + n ⇒ Θ(n log n) always; merge of p and q uses between min(p,q) and p+q−1 comparisons; stable, Θ(n) extra space, counts inversions. Quicksort: partition puts the pivot in its final place with n − 1 comparisons (Lomuto: pivot last, i tracks the ≤ boundary); expected Θ(n log n) ≈ 1.39 n log₂ n, worst Θ(n²) on sorted input with end pivots (T = T(n−1) + n), random/median-of-3 pivot fixes it; in place, unstable; quickselect O(n) expected. Master theorem: compare f(n) with n^(log_b a); 2T(n/2)+n → n log n, 2T(n/2)+1 → n, T(n/2)+1 → log n, 4T(n/2)+n → n², 8T(n/2)+n² → n³, 7T(n/2)+n² → n^2.81, 3T(n/2)+n → n^1.585. Unrolling: T(n−1)+n → n², 2T(n−1)+1 → 2ⁿ. Comparison sorting lower bound Ω(n log n).",

  examples: [
    { q: "Apply Lomuto partition (pivot = last element) to [8, 3, 10, 1, 6, 5]. Give the resulting array and the pivot's index.",
      a: "Pivot 5. i = −1. j=0: 8 > 5 skip. j=1: 3 ≤ 5 → i=0, swap → [3, 8, 10, 1, 6, 5]. j=2: skip. j=3: 1 ≤ 5 → i=1, swap → [3, 1, 10, 8, 6, 5]. j=4: skip. Final swap a[2]↔a[5] → [3, 1, 5, 8, 6, 10]. Pivot index 2 (two elements are smaller)." },
    { q: "Solve T(n) = 4T(n/2) + n², T(1) = 1, asymptotically; then T(n) = T(n/3) + 1.",
      a: "First: a = 4, b = 2, n^(log₂ 4) = n² = f(n) ⇒ case 2 ⇒ Θ(n² log n). Second: a = 1, b = 3, n⁰ = 1 = f(n) ⇒ Θ(log n)." },
    { q: "How many comparisons does mergesort make in the worst case to sort 6 elements? Hint: split 3 + 3, each half 2 + 1.",
      a: "Sorting 3 = merge(1, 2): sort 2 costs 1, merge 1 with 2 costs at most 2 ⇒ 3. Two halves: 6. Final merge of 3 + 3: at most 5. Total 11." }
  ],

  videos: [
    { title: "MIT OCW 6.006 (Spring 2020) — Lecture 3 (merge sort, recurrences) and Lecture 10 (randomised quicksort/quickselect)", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", note: "Recurrence-tree method shown explicitly." },
    { title: "NPTEL — Programming, Data Structures and Algorithms using Python (Mukund): weeks on mergesort, quicksort and analysis", url: "https://onlinecourses.nptel.ac.in/noc24_cs45/preview", note: "Exactly the partition code GATE DA tends to print." },
    { title: "NPTEL — Design and Analysis of Algorithms (Mukund, IIT Madras)", url: "https://onlinecourses.nptel.ac.in/noc19_cs47/preview", note: "Divide and conquer week: inversions, closest pair, Strassen." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'divide and conquer: mergesort, quicksort'." }
  ],

  flashcards: [
    { f: "Mergesort recurrence and solution", b: "T(n) = 2T(n/2) + Θ(n) ⇒ Θ(n log n), all cases" },
    { f: "Comparisons to merge sorted lists of sizes p and q", b: "at most p + q − 1, at least min(p, q)" },
    { f: "Mergesort: stable? in place? extra space?", b: "stable; not in place; Θ(n) auxiliary array" },
    { f: "Inversion counting with mergesort", b: "when taking from the right half, add the number remaining in the left half; O(n log n)" },
    { f: "Quicksort partition cost", b: "Θ(n), exactly n − 1 comparisons; pivot lands in its final position" },
    { f: "Lomuto pivot final index", b: "lo + (number of elements ≤ pivot, excluding the pivot)" },
    { f: "Quicksort worst case and when", b: "Θ(n²): T(n) = T(n−1) + n; sorted/reverse input with first/last pivot, or all-equal keys" },
    { f: "Quicksort expected comparisons", b: "≈ 1.39 n log₂ n = 2n ln n; Θ(n log n)" },
    { f: "Quicksort: stable? in place? stack?", b: "not stable; in place; O(log n) expected stack, O(n) worst" },
    { f: "Quickselect", b: "k-th smallest, O(n) expected, O(n²) worst; median-of-medians gives O(n) worst" },
    { f: "Master theorem cases (c = log_b a)", b: "f ≪ n^c ⇒ n^c; f = n^c ⇒ n^c log n; f ≫ n^c ⇒ f(n)" },
    { f: "T = 2T(n/2) + 1;  T = T(n/2) + 1;  T = 4T(n/2) + n", b: "Θ(n); Θ(log n); Θ(n²)" },
    { f: "T = 8T(n/2) + n²;  T = 7T(n/2) + n²;  T = 3T(n/2) + n", b: "n³; n^2.81 (Strassen); n^1.585 (Karatsuba)" },
    { f: "T = T(n−1) + n;  T = 2T(n−1) + 1;  T = T(n−1) + 1", b: "n²; 2ⁿ (Hanoi: 2ⁿ − 1 moves); n" },
    { f: "T = 2T(n/2) + n log n", b: "Θ(n log² n)" },
    { f: "Comparison-sort lower bound", b: "Ω(n log n) — ⌈log₂ n!⌉ comparisons" },
    { f: "Heapsort vs mergesort vs quicksort worst case", b: "n log n / n log n / n²" },
    { f: "Fast exponentiation xⁿ", b: "repeated squaring, O(log n) multiplications" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s4t05-L1-1", level: 1, type: "mcq", marks: 1, q: "The recurrence for mergesort is", options: ["T(n) = T(n − 1) + Θ(n)", "T(n) = 2T(n/2) + Θ(n)", "T(n) = 2T(n/2) + Θ(1)", "T(n) = T(n/2) + Θ(1)"], answer: 1,
      why: "Two halves plus a linear merge." },
    { id: "s4t05-L1-2", level: 1, type: "mcq", marks: 1, q: "The worst-case time complexity of quicksort is", options: ["Θ(n log n)", "Θ(log n)", "Θ(n)", "Θ(n²)"], answer: 3,
      why: "Unbalanced partitions (e.g. sorted input with an end pivot) give T(n) = T(n − 1) + n." },
    { id: "s4t05-L1-3", level: 1, type: "nat", marks: 1, q: "Merging the sorted lists [2, 5, 9] and [3, 7, 10] makes ______ comparisons.", answer: 5, tol: 0.001,
      why: "2–3, 5–3, 5–7, 9–7, 9–10 — then 10 is copied without comparison: p + q − 1 = 5." },
    { id: "s4t05-L1-4", level: 1, type: "mcq", marks: 1, q: "After one partition step of quicksort, the pivot", options: ["is in its final sorted position", "is the median of the array", "is at the end of the array", "is at index 0"], answer: 0,
      why: "Everything smaller is left of it and everything larger is right of it." },
    { id: "s4t05-L1-5", level: 1, type: "mcq", marks: 1, q: "T(n) = T(n/2) + 1, T(1) = 1 solves to", options: ["Θ(n log n)", "Θ(1)", "Θ(log n)", "Θ(n)"], answer: 2,
      why: "Binary search: halving with constant work per level." },
    { id: "s4t05-L1-6", level: 1, type: "mcq", marks: 1, q: "Which sorting algorithm uses Θ(n) extra space in its standard array implementation?", options: ["Mergesort", "Heapsort", "Insertion sort", "Quicksort"], answer: 0,
      why: "The merge step needs an auxiliary array." },
    { id: "s4t05-L1-7", level: 1, type: "nat", marks: 1, q: "Mergesort on an array of 32 elements has a recursion depth (number of levels of halving until single elements) of ______.", answer: 5, tol: 0.001,
      why: "32 → 16 → 8 → 4 → 2 → 1: five halvings, log₂ 32 = 5." },

    // ---------- Level 2 (8) ----------
    { id: "s4t05-L2-1", level: 2, type: "nat", marks: 1, q: "Lomuto partition (pivot = last element) is applied to [7, 2, 9, 4, 3, 5]. The pivot's final index is ______.", answer: 3, tol: 0.001,
      why: "Three elements (2, 4, 3) are ≤ 5, so the pivot lands at index 3." },
    { id: "s4t05-L2-2", level: 2, type: "mcq", marks: 1, q: "T(n) = 2T(n/2) + 1, T(1) = 1 solves to", options: ["Θ(n log n)", "Θ(log n)", "Θ(n)", "Θ(n²)"], answer: 2,
      why: "n^(log₂ 2) = n dominates the constant work: case 1." },
    { id: "s4t05-L2-3", level: 2, type: "mcq", marks: 1, q: "Quicksort with the FIRST element as pivot is slowest on", options: ["an array whose median is first", "an array in which the first element is always the median of its sub-array", "a random permutation", "an already sorted array"], answer: 3,
      why: "Each partition peels off one element: Θ(n²)." },
    { id: "s4t05-L2-4", level: 2, type: "nat", marks: 1, q: "The number of comparisons made when merging the sorted lists [10, 20, 30, 40] and [1, 2, 3] is ______.", answer: 3, tol: 0.001,
      why: "1, 2, 3 are each compared with 10 and taken; the right list is then exhausted and 10, 20, 30, 40 are copied without comparison: min(p, q) = 3, the best case." },
    { id: "s4t05-L2-5", level: 2, type: "mcq", marks: 1, q: "T(n) = T(n − 1) + n, T(0) = 0 solves to", options: ["Θ(2ⁿ)", "Θ(n²)", "Θ(n)", "Θ(n log n)"], answer: 1,
      why: "Unroll: n + (n − 1) + … + 1 = n(n + 1)/2." },
    { id: "s4t05-L2-6", level: 2, type: "nat", marks: 1, q: "T(1) = 0 and T(n) = 2T(n/2) + n. T(32) = ______.", answer: 160, tol: 0.001,
      why: "T(2) = 2, T(4) = 8, T(8) = 24, T(16) = 64, T(32) = 128 + 32 = 160 = n log₂ n." },
    { id: "s4t05-L2-7", level: 2, type: "mcq", marks: 1, q: "Which of the following is stable?", options: ["Quicksort", "Heapsort", "Selection sort", "Mergesort"], answer: 3,
      why: "Taking from the left run on ties preserves the original order of equal keys." },
    { id: "s4t05-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements about quicksort are TRUE?", options: ["It sorts in place", "Its expected running time with a random pivot is Θ(n log n)", "It is stable", "Its best case occurs when every pivot is the median"], answer: [0, 1, 3],
      why: "Partition swaps can reorder equal keys, so it is not stable." },

    // ---------- Level 3 (8) ----------
    { id: "s4t05-L3-1", level: 3, type: "mcq", marks: 2, q: "Lomuto partition (pivot = last element) is applied to [6, 1, 8, 3, 9, 4]. The array after partitioning is", options: ["[1, 3, 4, 6, 9, 8]", "[1, 3, 6, 8, 9, 4]", "[4, 1, 3, 6, 9, 8]", "[1, 3, 4, 8, 9, 6]"], answer: 0,
      why: "j=1: 1 ≤ 4 → swap with a[0] → [1, 6, 8, 3, 9, 4]; j=3: 3 ≤ 4 → swap with a[1] → [1, 3, 8, 6, 9, 4]; final swap a[2]↔a[5] → [1, 3, 4, 6, 9, 8]." },
    { id: "s4t05-L3-2", level: 3, type: "nat", marks: 2, q: "T(n) = 5T(n/2) + n. Using the master theorem, T(n) = Θ(n^k). The value of k is ______. (3 decimal places)", answer: 2.322, tol: 0.003,
      why: "log₂ 5 ≈ 2.322 > 1, so the leaves dominate." },
    { id: "s4t05-L3-3", level: 3, type: "mcq", marks: 2, q: "T(n) = 9T(n/3) + n² solves to", options: ["Θ(n³)", "Θ(n²)", "Θ(n² log n)", "Θ(n log n)"], answer: 2,
      why: "n^(log₃ 9) = n² equals f(n): case 2 adds a log factor." },
    { id: "s4t05-L3-4", level: 3, type: "nat", marks: 2, q: "Quicksort runs on an already sorted array of 10 distinct elements, always choosing the first element as pivot, and a partition of m elements makes m − 1 comparisons. The total number of comparisons is ______.", answer: 45, tol: 0.001,
      why: "9 + 8 + … + 1 = 45 = n(n − 1)/2." },
    { id: "s4t05-L3-5", level: 3, type: "nat", marks: 2, q: "Mergesort is used to count inversions. While merging the sorted halves [2, 7, 9] and [1, 5, 8], the number of inversions counted during this merge is ______.", answer: 6, tol: 0.001,
      why: "Take 1 (3 remain on the left: +3); take 2; take 5 (2 remain: +2); take 7; take 8 (1 remains: +1); take 9. Total 3 + 2 + 1 = 6." },
    { id: "s4t05-L3-6", level: 3, type: "mcq", marks: 2, q: "T(n) = 2T(n − 1) + 1, T(1) = 1 (Towers of Hanoi) gives T(n) =", options: ["n²", "2ⁿ − 1", "n log n", "2n − 1"], answer: 1,
      why: "Unrolling: 1 + 2 + 4 + … + 2^(n−1)." },
    { id: "s4t05-L3-7", level: 3, type: "nat", marks: 2, q: "The minimum possible number of comparisons when merging two sorted lists of sizes 5 and 7 is ______.", answer: 5, tol: 0.001,
      why: "If every element of the 5-list is smaller than the 7-list's first element, each of the 5 is compared once and the rest is copied: min(p, q) = 5." },
    { id: "s4t05-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements about mergesort are TRUE?", options: ["Its worst-case and best-case running times are both Θ(n log n)", "It is well suited to sorting linked lists", "Its recursion depth is Θ(n)", "It runs in O(n) on an already sorted input"], answer: [0, 1],
      why: "Recursion depth is Θ(log n) (halving); plain mergesort never notices sortedness." },

    // ---------- Level 4 (8) ----------
    { id: "s4t05-L4-1", level: 4, type: "nat", marks: 2, q: "Output of:\n\ndef part(a, lo, hi):\n    p, i = a[hi], lo - 1\n    for j in range(lo, hi):\n        if a[j] <= p:\n            i += 1\n            a[i], a[j] = a[j], a[i]\n    a[i + 1], a[hi] = a[hi], a[i + 1]\n    return i + 1\n\na = [15, 3, 9, 8, 5, 2, 7, 1, 6]\nk = part(a, 0, len(a) - 1)\nprint(k * 100 + a[0] * 10 + a[-1])", answer: 445, tol: 0.001,
      why: "Elements ≤ 6 are 3, 5, 2, 1, so the pivot lands at index 4. Trace of swaps gives [3, 5, 2, 1, 6, 9, 7, 8, 15]: a[0] = 3, a[-1] = 15 → 400 + 30 + 15 = 445." },
    { id: "s4t05-L4-2", level: 4, type: "nat", marks: 2, q: "T(1) = 1 and T(n) = 3T(n/2) + n for n a power of 2. T(16) = ______.", answer: 211, tol: 0.001,
      why: "T(2) = 5; T(4) = 19; T(8) = 65; T(16) = 195 + 16 = 211." },
    { id: "s4t05-L4-3", level: 4, type: "mcq", marks: 2, q: "T(n) = 2T(n/2) + n log n solves to", options: ["Θ(n log² n)", "Θ(n)", "Θ(n log n)", "Θ(n²)"], answer: 0,
      why: "f(n) = n^(log₂ 2) · log n: the logarithmic extension of case 2 adds one more log." },
    { id: "s4t05-L4-4", level: 4, type: "nat", marks: 2, q: "The maximum number of comparisons mergesort can make when sorting 16 elements is ______.", answer: 49, tol: 0.001,
      why: "n⌈log₂ n⌉ − 2^⌈log₂ n⌉ + 1 = 64 − 16 + 1 = 49 (eight merges of 1+1: 8; four of 2+2: 12; two of 4+4: 14; one of 8+8: 15)." },
    { id: "s4t05-L4-5", level: 4, type: "mcq", marks: 2, q: "Quicksort is modified to recurse on the smaller partition first and handle the larger one iteratively (tail-call elimination). Its worst-case stack depth becomes", options: ["O(n)", "O(1)", "O(log n)", "O(n log n)"], answer: 2,
      why: "Each recursive call is on at most half the elements." },
    { id: "s4t05-L4-6", level: 4, type: "nat", marks: 2, q: "Quickselect (Lomuto partition, pivot = last element) is run on [9, 2, 7, 4, 8, 5] to find the 3rd smallest element. The pivot's index after the first partition is ______.", answer: 2, tol: 0.001,
      why: "Elements ≤ 5: 2, 4 → pivot 5 lands at index 2, which is exactly the 3rd smallest — no further recursion needed." },
    { id: "s4t05-L4-7", level: 4, type: "mcq", marks: 2, q: "Which recurrence has the LARGEST asymptotic solution?", options: ["T(n) = 4T(n/2) + n²", "T(n) = 2T(n/2) + n²", "T(n) = T(n − 1) + n", "T(n) = 8T(n/2) + n²"], answer: 3,
      why: "Θ(n³) vs Θ(n² log n), Θ(n²), Θ(n²)." },
    { id: "s4t05-L4-8", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Any comparison-based sort needs Ω(n log n) comparisons in the worst case", "Heapsort has Θ(n log n) worst-case time and is in place", "Randomised quicksort has Θ(n log n) worst-case time", "Mergesort's number of comparisons on 16 elements can be as low as 32"], answer: [0, 1, 3],
      why: "Randomisation improves the expected time, not the worst case. Best case for 16 (already sorted): 8·1 + 4·2 + 2·4 + 1·8 = 32." },

    // ---------- Level 5 boss (9) ----------
    { id: "s4t05-L5-1", level: 5, type: "nat", marks: 1, q: "The maximum number of comparisons needed to merge two sorted lists of 12 and 9 elements is ______.", answer: 20, tol: 0.001,
      why: "Worst case is p + q − 1 = 12 + 9 − 1 = 20 (the lists interleave until one is exhausted)." },
    { id: "s4t05-L5-2", level: 5, type: "mcq", marks: 1, q: "T(n) = 5T(n/2) + n² solves to", options: ["Θ(n³)", "Θ(n^(log₂ 5))", "Θ(n²)", "Θ(n² log n)"], answer: 1,
      why: "log₂ 5 ≈ 2.32 > 2, so the recursion leaves dominate the n² combine work." },
    { id: "s4t05-L5-3", level: 5, type: "nat", marks: 2, q: "Output of:\n\ndef msort(a):\n    global comps\n    if len(a) <= 1:\n        return a\n    m = len(a) // 2\n    L, R = msort(a[:m]), msort(a[m:])\n    out, i, j = [], 0, 0\n    while i < len(L) and j < len(R):\n        comps += 1\n        if L[i] <= R[j]:\n            out.append(L[i]); i += 1\n        else:\n            out.append(R[j]); j += 1\n    return out + L[i:] + R[j:]\n\ncomps = 0\nmsort([5, 1, 4, 2, 8, 7, 3, 6])\nprint(comps)", answer: 14, tol: 0.001,
      why: "Level 1 (pairs): 4 comparisons. Level 2: merge [1,5]+[2,4] → 3; [7,8]+[3,6] → 2. Level 3: merge [1,2,4,5]+[3,6,7,8]: 1–3, 2–3, 4–3, 4–6, 5–6, then the left run is exhausted → 5. Total 4 + 5 + 5 = 14." },
    { id: "s4t05-L5-4", level: 5, type: "mcq", marks: 2, q: "Hoare-style quicksort uses the MIDDLE element as pivot. Which input still forces Θ(n²) behaviour?", options: ["An adversarially constructed permutation (such inputs always exist for a fixed deterministic pivot rule)", "A reverse-sorted array", "An already sorted array", "No input: the middle pivot guarantees Θ(n log n)"], answer: 0,
      why: "Sorted input is actually the BEST case for a middle pivot, but any fixed pivot rule has killer inputs; only random pivots make them negligible." },
    { id: "s4t05-L5-5", level: 5, type: "nat", marks: 2, q: "T(n) = 2T(n/4) + √n·log n, T(1) = 1. Its solution is Θ(√n · (log n)^k). The value of k is ______.", answer: 2, tol: 0.001,
      why: "n^(log₄ 2) = √n, and f(n) = √n·log n is that times log n: the case-2 extension gives Θ(√n log² n)." },
    { id: "s4t05-L5-6", level: 5, type: "nat", marks: 2, q: "Quicksort (Lomuto, pivot = last element) is run on [3, 1, 2, 5, 4]. The total number of element comparisons with pivots over the whole run is ______. (A partition of m elements makes m − 1 comparisons; sub-arrays of size ≤ 1 make none.)", answer: 6, tol: 0.001,
      why: "Partition on 4: 4 comparisons → [3, 1, 2, 4, 5], pivot index 3; left [3, 1, 2] pivot 2: 2 comparisons → [1, 2, 3]; sub-arrays [1] and [3] make none; right [5] makes none. 4 + 2 = 6." },
    { id: "s4t05-L5-7", level: 5, type: "mcq", marks: 2, q: "An algorithm splits a problem of size n into 5 subproblems of size n/3 and combines them in Θ(n) time. Its running time is", options: ["Θ(n log n)", "Θ(n^(log₃ 5))", "Θ(n)", "Θ(n²)"], answer: 1,
      why: "log₃ 5 ≈ 1.465 > 1, so the recursion leaves dominate the linear combine." },
    { id: "s4t05-L5-8", level: 5, type: "nat", marks: 2, q: "The number of inversions in [4, 3, 2, 1, 8, 7, 6, 5] — the count mergesort would report — is ______.", answer: 12, tol: 0.001,
      why: "Each reversed block of 4 has 6 inversions and no element of the first block exceeds any of the second: 6 + 6 = 12." },
    { id: "s4t05-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Quickselect finds the median in O(n) expected time", "Counting inversions can be done in O(n log n) via mergesort", "Mergesort can be implemented in place with O(1) extra space without changing its O(n log n) time (standard textbook version)", "The recurrence T(n) = T(n − 1) + log n solves to Θ(n log n)"], answer: [0, 1, 3],
      why: "Standard in-place merging is not O(n) — textbook mergesort needs Θ(n) extra space. Σ log k = log n! = Θ(n log n)." }
  ]
};

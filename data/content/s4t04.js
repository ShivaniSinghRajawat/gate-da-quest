// Topic pack: s4t04 Linear & binary search; selection, bubble and insertion sort  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s4t04"] = {
  id: "s4t04",
  title: "Searching and simple sorts",
  whyItMatters: "Binary search is the first algorithm whose correctness depends on an invariant, and the three quadratic sorts are where comparison counts, swap counts, stability and best/worst cases are tested. GATE DA asks: how many comparisons does binary search make for this n, how many swaps does bubble sort do on this array, which sort is stable, what is the state after k passes.",

  surveyQuestions: [
    "How many comparisons does binary search need in the worst case for n elements, and what are its preconditions?",
    "What does each pass of selection, bubble and insertion sort guarantee, and how many comparisons/swaps does each use?",
    "Which of the three sorts is adaptive (fast on nearly sorted input), and which is stable?",
    "What is an inversion, and why does bubble/insertion sort do exactly that many swaps?",
    "What do the lower-bound / upper-bound variants of binary search return on duplicates?",
    "How is Python's sorted() related to these (Timsort, stable, O(n log n))?"
  ],

  mindmap: {
    label: "Search & simple sorts",
    children: [
      { label: "Linear search", children: [
        { label: "O(n); avg (n+1)/2 comparisons if present" },
        { label: "works on unsorted data" },
        { label: "sentinel trick" }
      ]},
      { label: "Binary search", children: [
        { label: "sorted + random access required" },
        { label: "worst ⌊log₂ n⌋ + 1 comparisons" },
        { label: "mid = lo + (hi − lo)//2" },
        { label: "lower/upper bound on duplicates (bisect)" },
        { label: "search on answer (monotone predicate)" }
      ]},
      { label: "Selection sort", children: [
        { label: "pass i: pick min of unsorted part, swap into place" },
        { label: "always n(n−1)/2 comparisons" },
        { label: "≤ n − 1 swaps; not stable; not adaptive" }
      ]},
      { label: "Bubble sort", children: [
        { label: "adjacent swaps; largest bubbles to the end" },
        { label: "swaps = #inversions" },
        { label: "early-exit flag ⇒ O(n) on sorted input" },
        { label: "stable" }
      ]},
      { label: "Insertion sort", children: [
        { label: "insert a[i] into sorted a[0..i−1]" },
        { label: "comparisons ≈ inversions + (n − 1)" },
        { label: "O(n) best, O(n²) worst; stable; adaptive" },
        { label: "best for small or nearly sorted inputs" }
      ]},
      { label: "Cross-cutting", children: [
        { label: "inversions: pairs i<j with a[i] > a[j]; max n(n−1)/2" },
        { label: "stability: equal keys keep order" },
        { label: "in-place: O(1) extra space" },
        { label: "Python sorted/list.sort: Timsort, stable, O(n log n)" }
      ]}
    ]
  },

  notes: [
    { cue: "Linear and binary search", items: [
      { t: "def", x: "Linear search scans a[0..n−1] and stops at the first match: worst case n comparisons, average (n + 1)/2 when the key is present and equally likely anywhere, exactly n when absent. It needs no ordering and works on linked lists. Binary search needs a SORTED array with O(1) indexing: compare with the middle, discard half, repeat." },
      { t: "formula", x: "Binary search makes at most ⌊log₂ n⌋ + 1 comparisons (iterations): n = 1000 ⇒ 10, n = 1024 ⇒ 11, n = 100 ⇒ 7, n = 32 ⇒ 6. A successful search can stop early; the unsuccessful case always runs the full ⌊log₂ n⌋ + 1 (or +1 more depending on the loop form). Cost O(log n) time, O(1) space iteratively, O(log n) stack recursively." },
      { t: "example", x: "Iterative lower_bound (first index with a[i] ≥ x; returns n if none):\nlo, hi = 0, len(a)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if a[mid] < x:\n        lo = mid + 1\n    else:\n        hi = mid\nreturn lo\nOn a = [1, 3, 3, 3, 7, 9] with x = 3 it returns 1; upper_bound (first a[i] > x) returns 4; count of 3s = 4 − 1 = 3. Python: bisect.bisect_left / bisect_right." },
      { t: "trap", x: "A classic standard binary search with lo = 0, hi = n − 1 and loop 'while lo <= hi' on a = [2, 4, 6, 8, 10, 12, 14] searching for 14 visits mids 3 (8), 5 (12), 6 (14): 3 comparisons. Searching for 1: mids 3, 1, 0 then lo > hi — 3 comparisons and 'not found'. Using mid = (lo + hi) // 2 is fine in Python (no overflow); the invariant is 'the key, if present, lies in a[lo..hi]'. Binary search also applies to any monotone predicate ('smallest k such that f(k) is true'), e.g. integer square roots." }
    ]},
    { cue: "Selection sort", items: [
      { t: "def", x: "Pass i (0-based) finds the minimum of a[i..n−1] and swaps it into position i. After k passes the first k positions hold the k smallest elements in sorted order. It performs exactly n(n − 1)/2 comparisons on EVERY input (not adaptive) and at most n − 1 swaps — the fewest swaps of the three, which matters when writes are expensive." },
      { t: "example", x: "[29, 10, 14, 37, 13]: pass 1 min 10 → [10, 29, 14, 37, 13]; pass 2 min 13 → [10, 13, 14, 37, 29]; pass 3 min 14 already in place (no swap) → same; pass 4 min 29 → [10, 13, 14, 29, 37]. Comparisons 4 + 3 + 2 + 1 = 10, swaps 3." },
      { t: "trap", x: "Selection sort is NOT stable: on [(2,a), (2,b), (1,c)] the first pass swaps (2,a) with (1,c), putting (2,b) before (2,a). Best, average and worst case are all Θ(n²) comparisons." }
    ]},
    { cue: "Bubble sort", items: [
      { t: "def", x: "Each pass compares adjacent pairs left to right and swaps when out of order, so the largest remaining element 'bubbles' to the end: after pass k the last k positions are final. Pass k (1-based) does n − k comparisons; a full run does n(n − 1)/2 comparisons. With a 'no swaps this pass ⇒ stop' flag, a sorted input finishes in one pass with n − 1 comparisons and 0 swaps." },
      { t: "formula", x: "Every swap removes exactly one inversion (a pair i < j with a[i] > a[j]), so bubble sort's swap count equals the number of inversions. A reversed array of n elements has n(n − 1)/2 inversions (worst case); with a 'while swapped' loop the number of passes is 1 + (max over elements of how far an element must move LEFT) — e.g. [2, 3, 4, 5, 1] needs 4 swap passes + 1 check pass; with the usual 'for i in range(n − 1)' loop the check pass is skipped when the n − 1 limit is reached first." },
      { t: "example", x: "[5, 1, 4, 2, 8]: pass 1 → [1, 4, 2, 5, 8] (3 swaps); pass 2 → [1, 2, 4, 5, 8] (1 swap); pass 3 → no swaps, stop. Total 4 swaps = 4 inversions ((5,1), (5,4), (5,2), (4,2)). Bubble sort is stable (equal elements are never swapped) and in place." }
    ]},
    { cue: "Insertion sort", items: [
      { t: "def", x: "For i = 1..n−1, take key = a[i] and shift larger elements of the sorted prefix a[0..i−1] one step right until the key's place is found. After k iterations the first k + 1 elements are sorted (but are not necessarily the k + 1 smallest overall — unlike selection sort)." },
      { t: "formula", x: "Shifts (element moves) = number of inversions; comparisons = inversions + (number of keys that did not reach the front), at most inversions + n − 1. Best case (sorted): n − 1 comparisons, 0 shifts, O(n). Worst case (reversed): n(n − 1)/2 comparisons and shifts. Average Θ(n²), but O(n + I) for I inversions, so it is the fastest of the three on nearly sorted data and is used as the base case inside Timsort/introsort for small runs." },
      { t: "example", x: "[8, 3, 6, 1]: i=1 key 3 shifts 8 → [3, 8, 6, 1] (1 shift, 1 comparison); i=2 key 6 shifts 8 → [3, 6, 8, 1] (1 shift, 2 comparisons); i=3 key 1 shifts 8, 6, 3 → [1, 3, 6, 8] (3 shifts, 3 comparisons). Total 5 shifts = 5 inversions; 6 comparisons. Stable and in place." },
      { t: "trap", x: "Binary insertion sort cuts comparisons to O(n log n) but shifts remain Θ(n²). Insertion sort on a linked list avoids shifting but loses the ability to binary-search the prefix. Python's sorted() and list.sort() are Timsort: stable, O(n log n) worst, O(n) on already-sorted input, not in place for sorted() (returns a new list)." }
    ]}
  ],

  summary: "Linear search: ≤ n comparisons, (n+1)/2 on average if present; no order needed. Binary search: sorted array, ⌊log₂ n⌋ + 1 comparisons worst (1000 → 10, 1024 → 11), invariant 'key in a[lo..hi]', lower/upper bound via bisect, works on any monotone predicate. Selection: always n(n−1)/2 comparisons, ≤ n−1 swaps, not stable, not adaptive, first k positions final after k passes. Bubble: swaps = inversions, last k positions final after k passes, early exit gives O(n) best, stable. Insertion: shifts = inversions, comparisons ≤ inversions + n − 1, O(n) best / O(n²) worst, stable, adaptive, best for small or nearly sorted input. Reversed array has n(n−1)/2 inversions. Timsort: stable O(n log n).",

  examples: [
    { q: "Binary search for 43 in [5, 11, 19, 27, 35, 43, 51, 60, 72] (lo = 0, hi = 8, mid = (lo+hi)//2, loop while lo ≤ hi). Which elements are compared, in order?",
      a: "mid 4 → 35 < 43, lo = 5; mid 6 → 51 > 43, hi = 5; mid 5 → 43 found. Compared: 35, 51, 43 (3 comparisons)." },
    { q: "How many swaps does bubble sort perform on [4, 3, 2, 1, 5, 7, 6]? How many passes with the early-exit flag?",
      a: "Inversions: among 4,3,2,1 there are 6; (7,6) adds 1 → 7 swaps. Element 1 must move left 3 places, so 3 swap passes are needed, plus 1 pass confirming no swaps: 4 passes." },
    { q: "Insertion sort runs on [2, 5, 1, 4, 3]. Show the array after each iteration and count the shifts.",
      a: "i=1 key 5: [2, 5, 1, 4, 3] (0 shifts); i=2 key 1: [1, 2, 5, 4, 3] (2 shifts); i=3 key 4: [1, 2, 4, 5, 3] (1 shift); i=4 key 3: [1, 2, 3, 4, 5] (2 shifts). Total 5 shifts = 5 inversions." }
  ],

  videos: [
    { title: "MIT OCW 6.006 (Spring 2020) — Lecture 3: Sorting (insertion/selection sort, invariants) and Lecture 1 (binary search in the sequence interface)", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", note: "Clean invariant-based explanations." },
    { title: "NPTEL — Programming, Data Structures and Algorithms using Python (Mukund): weeks on searching and sorting", url: "https://onlinecourses.nptel.ac.in/noc24_cs45/preview", note: "Python code for all three sorts and binary search, in the GATE DA style." },
    { title: "Python docs — bisect module", url: "https://docs.python.org/3/library/bisect.html", note: "bisect_left/bisect_right = lower/upper bound." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'search algorithms, sorting'." }
  ],

  flashcards: [
    { f: "Linear search: average comparisons (key present, uniform)", b: "(n + 1)/2; n when absent" },
    { f: "Binary search preconditions", b: "sorted data with O(1) random access" },
    { f: "Binary search worst-case comparisons", b: "⌊log₂ n⌋ + 1 (n = 1000 → 10; 1024 → 11)" },
    { f: "Binary search invariant", b: "if the key is present it lies in a[lo..hi]" },
    { f: "bisect_left vs bisect_right", b: "first index with a[i] ≥ x vs first index with a[i] > x" },
    { f: "Selection sort comparisons", b: "always n(n − 1)/2, regardless of input" },
    { f: "Selection sort swaps", b: "at most n − 1 — fewest of the simple sorts" },
    { f: "Which simple sorts are stable?", b: "bubble and insertion; selection is not" },
    { f: "Which simple sorts are adaptive (O(n) on sorted input)?", b: "insertion sort, and bubble sort with an early-exit flag" },
    { f: "Bubble sort swap count", b: "= number of inversions" },
    { f: "Insertion sort shift count", b: "= number of inversions; comparisons ≤ inversions + n − 1" },
    { f: "Inversions in a reversed array of n", b: "n(n − 1)/2" },
    { f: "After k passes of selection sort", b: "first k positions hold the k smallest, sorted" },
    { f: "After k passes of bubble sort", b: "last k positions are final (k largest, sorted)" },
    { f: "After k iterations of insertion sort", b: "first k + 1 elements sorted among themselves (not necessarily the smallest overall)" },
    { f: "Best sort for a nearly sorted array", b: "insertion sort: O(n + inversions)" },
    { f: "Python sorted() algorithm", b: "Timsort — stable, O(n log n) worst, O(n) on sorted input" },
    { f: "Binary search on a monotone predicate", b: "find the smallest k with f(k) true, e.g. integer sqrt" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s4t04-L1-1", level: 1, type: "mcq", marks: 1, q: "Binary search requires the input array to be", options: ["free of duplicates", "stored as a linked list", "of even length", "sorted"], answer: 3,
      why: "Discarding half the array only works if order tells you which half." },
    { id: "s4t04-L1-2", level: 1, type: "nat", marks: 1, q: "The worst-case number of comparisons for binary search on a sorted array of 64 elements is ______.", answer: 7, tol: 0.001,
      why: "⌊log₂ 64⌋ + 1 = 7." },
    { id: "s4t04-L1-3", level: 1, type: "mcq", marks: 1, q: "Which sort always performs n(n − 1)/2 comparisons, whatever the input?", options: ["Insertion sort", "Binary search", "Selection sort", "Bubble sort with early exit"], answer: 2,
      why: "Selection sort scans the whole unsorted part on every pass." },
    { id: "s4t04-L1-4", level: 1, type: "nat", marks: 1, q: "The array [10, 20, 30, 40, 50] has ______ inversions.", answer: 0, tol: 0.001,
      why: "It is already sorted." },
    { id: "s4t04-L1-5", level: 1, type: "mcq", marks: 1, q: "After the first pass of bubble sort (ascending), which element is guaranteed to be in its final position?", options: ["The first element", "The largest", "The median", "The smallest"], answer: 1,
      why: "The largest element bubbles to the end." },
    { id: "s4t04-L1-6", level: 1, type: "mcq", marks: 1, q: "The best-case running time of insertion sort (already sorted input) is", options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"], answer: 0,
      why: "Each key needs one comparison and no shift." },
    { id: "s4t04-L1-7", level: 1, type: "nat", marks: 1, q: "Linear search for a key that is NOT present in an unsorted array of 90 elements makes ______ comparisons.", answer: 90, tol: 0.001,
      why: "Every element must be examined." },

    // ---------- Level 2 (8) ----------
    { id: "s4t04-L2-1", level: 2, type: "nat", marks: 1, q: "The array [3, 1, 4, 2] has ______ inversions.", answer: 3, tol: 0.001,
      why: "(3,1), (3,2), (4,2)." },
    { id: "s4t04-L2-2", level: 2, type: "mcq", marks: 1, q: "After TWO passes of selection sort (ascending) on [9, 4, 7, 1, 6, 3], the array is", options: ["[4, 7, 1, 6, 3, 9]", "[1, 4, 7, 9, 6, 3]", "[1, 3, 4, 9, 6, 7]", "[1, 3, 7, 9, 6, 4]"], answer: 3,
      why: "Pass 1 swaps 9↔1 → [1, 4, 7, 9, 6, 3]; pass 2 swaps 4↔3 → [1, 3, 7, 9, 6, 4]." },
    { id: "s4t04-L2-3", level: 2, type: "nat", marks: 1, q: "Bubble sort (ascending) runs on [6, 2, 5, 1]. The total number of swaps performed is ______.", answer: 5, tol: 0.001,
      why: "Inversions: (6,2), (6,5), (6,1), (2,1), (5,1) = 5." },
    { id: "s4t04-L2-4", level: 2, type: "mcq", marks: 1, q: "Which of the following sorts is NOT stable?", options: ["Python's sorted()", "Insertion sort", "Selection sort", "Bubble sort"], answer: 2,
      why: "The long-range swap in selection sort can jump an element past an equal one." },
    { id: "s4t04-L2-5", level: 2, type: "nat", marks: 1, q: "Binary search for 72 in [8, 15, 23, 31, 46, 58, 72, 90] with lo = 0, hi = 7 and mid = (lo + hi)//2 (loop while lo ≤ hi). The number of array elements examined (probes) before 72 is found, counting the probe that finds it, is ______.", answer: 3, tol: 0.001,
      why: "mid 3 (31) < 72 → lo 4; mid 5 (58) < 72 → lo 6; mid 6 (72) found." },
    { id: "s4t04-L2-6", level: 2, type: "mcq", marks: 1, q: "After the first iteration of insertion sort (i = 1) on [7, 2, 9, 4], the array is", options: ["[2, 7, 9, 4]", "[2, 4, 7, 9]", "[2, 9, 7, 4]", "[7, 2, 4, 9]"], answer: 0,
      why: "Key 2 is inserted before 7; nothing else moves yet." },
    { id: "s4t04-L2-7", level: 2, type: "nat", marks: 1, q: "The maximum possible number of inversions in an array of 12 distinct elements is ______.", answer: 66, tol: 0.001,
      why: "12·11/2 = 66 (fully reversed array)." },
    { id: "s4t04-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Insertion sort is adaptive", "Bubble sort with an early-exit flag runs in O(n) on sorted input", "Selection sort runs in O(n) on sorted input", "Binary search can be applied to an unsorted linked list"], answer: [0, 1],
      why: "Selection sort never detects sortedness; binary search needs order and random access." },

    // ---------- Level 3 (8) ----------
    { id: "s4t04-L3-1", level: 3, type: "nat", marks: 2, q: "Bubble sort (ascending, with an early-exit flag, at most n − 1 passes) runs on [2, 3, 1, 5, 6, 4]. The number of passes executed, INCLUDING the final pass that makes no swaps, is ______.", answer: 3, tol: 0.001,
      why: "Pass 1 → [2, 1, 3, 5, 4, 6]; pass 2 → [1, 2, 3, 4, 5, 6]; pass 3 makes no swaps and stops the loop." },
    { id: "s4t04-L3-2", level: 3, type: "nat", marks: 2, q: "Insertion sort runs on [5, 2, 4, 6, 1, 3]. The total number of element shifts (moves of elements one place right) is ______.", answer: 9, tol: 0.001,
      why: "Shifts = inversions: 5>2, 5>4, 5>1, 5>3 (4); 2>1 (1); 4>1, 4>3 (2); 6>1, 6>3 (2). Total 9." },
    { id: "s4t04-L3-3", level: 3, type: "mcq", marks: 2, q: "Output of:\n\nimport bisect\na = [2, 4, 4, 4, 7, 9, 9]\nprint(bisect.bisect_left(a, 4), bisect.bisect_right(a, 4), bisect.bisect_left(a, 8))", options: ["1 3 5", "1 4 5", "2 4 6", "1 4 6"], answer: 1,
      why: "First index with a[i] ≥ 4 is 1; first with a[i] > 4 is 4; first with a[i] ≥ 8 is 5." },
    { id: "s4t04-L3-4", level: 3, type: "nat", marks: 2, q: "Selection sort (ascending) runs on [4, 3, 2, 1]. The number of swaps actually performed (a pass whose minimum is already in place does not swap) is ______.", answer: 2, tol: 0.001,
      why: "Pass 1: 4↔1 → [1, 3, 2, 4]; pass 2: 3↔2 → [1, 2, 3, 4]; pass 3: 3 already in place." },
    { id: "s4t04-L3-5", level: 3, type: "mcq", marks: 2, q: "Binary search on a sorted array of 2000 elements. The maximum number of iterations (comparisons) is", options: ["10", "12", "11", "2000"], answer: 2,
      why: "⌊log₂ 2000⌋ + 1 = 10 + 1 = 11 (2¹⁰ = 1024 ≤ 2000 < 2048)." },
    { id: "s4t04-L3-6", level: 3, type: "nat", marks: 2, q: "Bubble sort (ascending, early-exit) is run on [1, 2, 3, 5, 4, 6, 7]. The total number of comparisons performed is ______. (Pass k compares n − k adjacent pairs.)", answer: 11, tol: 0.001,
      why: "Pass 1: 6 comparisons, one swap (5,4). Pass 2: 5 comparisons, no swaps → stop. 6 + 5 = 11." },
    { id: "s4t04-L3-7", level: 3, type: "mcq", marks: 2, q: "Which array, when sorted ascending by insertion sort, needs the MOST comparisons?", options: ["[2, 1, 4, 3, 5]", "[1, 2, 3, 4, 5]", "[1, 3, 2, 5, 4]", "[5, 4, 3, 2, 1]"], answer: 3,
      why: "Reversed input: every key is compared with and shifted past the whole prefix — 10 comparisons; the others need 4, 6 and 5." },
    { id: "s4t04-L3-8", level: 3, type: "msq", marks: 2, q: "Records with equal keys are sorted. Which algorithms are guaranteed to keep equal keys in their original relative order?", options: ["Insertion sort (shifting only while a[j] > key)", "Bubble sort (swapping only when a[j] > a[j+1])", "Selection sort", "Python's list.sort()"], answer: [0, 1, 3],
      why: "Strict comparisons in insertion/bubble sort never move an element past an equal one; Timsort is stable by design; selection sort is not." },

    // ---------- Level 4 (8) ----------
    { id: "s4t04-L4-1", level: 4, type: "nat", marks: 2, q: "Output of:\n\ndef bs(a, x):\n    lo, hi, c = 0, len(a) - 1, 0\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        c += 1\n        if a[mid] == x:\n            return c\n        if a[mid] < x:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -c\n\na = list(range(3, 100, 4))\nprint(bs(a, 51) * 100 + abs(bs(a, 52)))", answer: 104, tol: 0.001,
      why: "a has 25 elements 3, 7, …, 99. Searching 51: the first mid is 12 and a[12] = 51, found after 1 comparison → 100. Searching 52: mids 12 (51 <), 18 (75 >), 15 (63 >), 13 (55 >), then lo > hi — 4 comparisons → −4, abs 4. Total 104." },
    { id: "s4t04-L4-2", level: 4, type: "nat", marks: 2, q: "Insertion sort (ascending) runs on [9, 8, 7, 1, 2, 3]. The number of comparisons performed is ______. (A comparison happens each time the key is checked against an element of the sorted prefix; the check that stops the inner loop also counts.)", answer: 14, tol: 0.001,
      why: "Key 8: 1 comparison (shift 9). Key 7: 2 (shift 8, 9). Key 1: 3 (shifts 3; reaches the front, so no stopping check). Key 2: 4 (shift 9, 8, 7; stop at 1). Key 3: 4 (shift 9, 8, 7; stop at 2). Total 1 + 2 + 3 + 4 + 4 = 14." },
    { id: "s4t04-L4-3", level: 4, type: "mcq", marks: 2, q: "A sorted array has 1,000,000 elements. Comparing linear search (unsuccessful) with binary search (unsuccessful), the ratio of comparisons is roughly", options: ["1,000 : 1", "50,000 : 1", "20 : 1", "500 : 1"], answer: 1,
      why: "10⁶ vs ⌊log₂ 10⁶⌋ + 1 = 20 → 50,000 : 1." },
    { id: "s4t04-L4-4", level: 4, type: "nat", marks: 2, q: "Bubble sort (ascending) runs on [3, 6, 1, 8, 2, 7]. The number of swaps in the FIRST pass only is ______.", answer: 3, tol: 0.001,
      why: "(3,6) no; (6,1) swap → [3,1,6,8,2,7]; (6,8) no; (8,2) swap → [3,1,6,2,8,7]; (8,7) swap → [3,1,6,2,7,8]. Three swaps." },
    { id: "s4t04-L4-5", level: 4, type: "mcq", marks: 2, q: "After THREE iterations (i = 1, 2, 3) of insertion sort on [6, 5, 3, 1, 8, 7, 2], the array is", options: ["[1, 3, 5, 6, 8, 7, 2]", "[1, 2, 3, 6, 5, 8, 7]", "[1, 3, 5, 6, 2, 7, 8]", "[3, 5, 6, 1, 8, 7, 2]"], answer: 0,
      why: "The first four elements are sorted among themselves; the tail is untouched." },
    { id: "s4t04-L4-6", level: 4, type: "nat", marks: 2, q: "Output of:\n\ndef lower(a, x):\n    lo, hi = 0, len(a)\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if a[mid] < x:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n\na = [1, 2, 2, 2, 5, 5, 8, 8, 8, 8, 10]\nprint(lower(a, 8) * 10 + lower(a, 3))", answer: 64, tol: 0.001,
      why: "First index with a[i] ≥ 8 is 6; first with a[i] ≥ 3 is 4 (the element 5). 60 + 4." },
    { id: "s4t04-L4-7", level: 4, type: "mcq", marks: 2, q: "f(k) is false for k < 37 and true for k ≥ 37, on integers 0 ≤ k ≤ 999. Binary search for the smallest k with f(k) true needs at most", options: ["37 evaluations of f", "5 evaluations of f", "10 evaluations of f", "1000 evaluations of f"], answer: 2,
      why: "A monotone predicate over 1000 candidates: ⌈log₂ 1000⌉ = 10 halvings." },
    { id: "s4t04-L4-8", level: 4, type: "msq", marks: 2, q: "An array of n distinct elements has exactly n − 1 inversions. Which statements are TRUE?", options: ["Bubble sort performs exactly n − 1 swaps", "Insertion sort performs exactly n − 1 shifts", "Insertion sort runs in O(n) time on this input", "Selection sort performs fewer than n(n − 1)/2 comparisons on this input"], answer: [0, 1, 2],
      why: "Swaps/shifts equal inversions; O(n + I) with I = n − 1 is linear; selection sort's comparison count never changes." },

    // ---------- Level 5 boss (9) ----------
    { id: "s4t04-L5-1", level: 5, type: "nat", marks: 1, q: "The worst-case number of comparisons for binary search on 300 sorted elements is ______.", answer: 9, tol: 0.001,
      why: "⌊log₂ 300⌋ + 1 = 8 + 1 = 9." },
    { id: "s4t04-L5-2", level: 5, type: "mcq", marks: 1, q: "Which sort moves the FEWEST elements (swaps) in the worst case?", options: ["Selection sort", "All three are equal", "Insertion sort", "Bubble sort"], answer: 0,
      why: "At most n − 1 swaps versus Θ(n²) for the others." },
    { id: "s4t04-L5-3", level: 5, type: "nat", marks: 2, q: "The array [7, 3, 9, 1, 8, 2] has ______ inversions.", answer: 9, tol: 0.001,
      why: "7>3, 7>1, 7>2 (3); 3>1, 3>2 (2); 9>1, 9>8, 9>2 (3); 8>2 (1). Total 9." },
    { id: "s4t04-L5-4", level: 5, type: "mcq", marks: 2, q: "Selection sort (ascending) runs on the list of records [(5,'a'), (2,'b'), (5,'c'), (1,'d')] by key. After sorting, the order of the two key-5 records is", options: ["they are merged", "(5,'c') before (5,'a')", "either, chosen at random", "(5,'a') before (5,'c')"], answer: 1,
      why: "Pass 1 swaps (5,'a') with the minimum (1,'d') → [(1,d), (2,b), (5,c), (5,a)]; later passes find each minimum already in place. The equal keys have been reordered — selection sort is not stable." },
    { id: "s4t04-L5-5", level: 5, type: "nat", marks: 2, q: "Output of:\n\ndef bubble(a):\n    n, swaps, passes = len(a), 0, 0\n    for i in range(n - 1):\n        passes += 1\n        changed = False\n        for j in range(n - 1 - i):\n            if a[j] > a[j + 1]:\n                a[j], a[j + 1] = a[j + 1], a[j]\n                swaps += 1\n                changed = True\n        if not changed:\n            break\n    return passes * 100 + swaps\n\nprint(bubble([4, 1, 3, 2, 6, 5]))", answer: 305, tol: 0.001,
      why: "Inversions (swaps): (4,1), (4,3), (4,2), (3,2), (6,5) = 5. Pass 1 → [1,3,2,4,5,6]; pass 2 → [1,2,3,4,5,6]; pass 3 no swaps → stop. 3 passes, 5 swaps → 305." },
    { id: "s4t04-L5-6", level: 5, type: "mcq", marks: 2, q: "Binary search for 20 in [10, 20, 20, 20, 30] with lo = 0, hi = 4, mid = (lo + hi)//2, stopping at the first a[mid] == 20. The index returned is", options: ["1", "0", "3", "2"], answer: 3,
      why: "The first mid is 2 and a[2] = 20 — a plain binary search returns whichever duplicate it hits first, not necessarily the leftmost." },
    { id: "s4t04-L5-7", level: 5, type: "nat", marks: 2, q: "Insertion sort runs on an array of 100 distinct elements that is sorted except that the last element is the smallest of all. The number of shifts performed is ______.", answer: 99, tol: 0.001,
      why: "Only the last key moves, past all 99 others; inversions = 99." },
    { id: "s4t04-L5-8", level: 5, type: "mcq", marks: 2, q: "An algorithm must sort 10⁵ records that arrive almost sorted (each record is at most 3 positions from its final place). The best choice among the following is", options: ["Selection sort, about 5·10⁹ comparisons", "Binary search", "Bubble sort without early exit, about 5·10⁹ comparisons", "Insertion sort, about 3·10⁵ shifts"], answer: 3,
      why: "Inversions ≤ 3n, so insertion sort is O(n); selection sort and plain bubble sort stay quadratic." },
    { id: "s4t04-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Bubble sort and insertion sort perform the same number of element exchanges/shifts on any input (= inversions)", "Binary search on a sorted linked list of n nodes still takes O(n) time", "Selection sort is adaptive", "After k passes of bubble sort the k largest elements are in their final positions"], answer: [0, 1, 3],
      why: "Both counts equal the inversion count; walking to the middle of a linked list is O(n) per step; selection sort never speeds up." }
  ]
};

// Topic pack: s6t07 Clustering: k-means, k-medoids, hierarchical (single/complete linkage)  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s6t07"] = {
  id: "s6t07",
  title: "Clustering: k-means, k-medoids, hierarchical",
  whyItMatters: "Clustering questions in GATE DA are hand simulations: run two iterations of k-means on six numbers, compute the SSE, decide which pair merges next under single or complete linkage, or pick medoids by cost. The algorithms are short; the marks go to careful arithmetic and knowing exactly what each linkage measures.",

  surveyQuestions: [
    "What objective does k-means minimise, and what are its two alternating steps?",
    "Why does k-means always converge, and why only to a local optimum?",
    "How do k-medoids (PAM) differ from k-means in centre choice, cost and robustness?",
    "How does agglomerative clustering proceed, and how do single, complete and average linkage define inter-cluster distance?",
    "What shapes of clusters does each linkage find, and what is chaining?",
    "How are k and clustering quality chosen or judged (elbow, silhouette, dendrogram cut)?"
  ],

  mindmap: {
    label: "Clustering",
    children: [
      { label: "k-means", children: [
        { label: "minimise SSE = Σ_k Σ_{x∈C_k} ‖x − μ_k‖²" },
        { label: "assign to nearest centroid; recompute means" },
        { label: "SSE never increases ⇒ converges (finite partitions)" },
        { label: "local optimum; depends on init; k-means++" },
        { label: "spherical, similar-size clusters; sensitive to outliers & scale" },
        { label: "cost O(n·k·d) per iteration; k fixed in advance" },
        { label: "empty cluster handling" }
      ]},
      { label: "k-medoids (PAM)", children: [
        { label: "centres are actual data points" },
        { label: "cost Σ d(x, medoid); any dissimilarity" },
        { label: "swap medoid ↔ non-medoid if cost drops" },
        { label: "robust to outliers; O(k(n−k)²) per iteration" }
      ]},
      { label: "Hierarchical (agglomerative)", children: [
        { label: "start: n singletons; merge closest pair; repeat" },
        { label: "single: min pairwise distance (chaining, elongated)" },
        { label: "complete: max pairwise (compact, spherical)" },
        { label: "average: mean pairwise; centroid; Ward (SSE increase)" },
        { label: "dendrogram; cut at height h ⇒ clusters" },
        { label: "n − 1 merges; O(n² log n) or O(n³)" },
        { label: "no k needed; no undo of merges" }
      ]},
      { label: "Choosing k / quality", children: [
        { label: "elbow on SSE vs k" },
        { label: "silhouette s = (b − a)/max(a, b) ∈ [−1, 1]" },
        { label: "SSE decreases monotonically with k (k = n ⇒ 0)" },
        { label: "external: purity, Rand index" }
      ]},
      { label: "Distances", children: [
        { label: "Euclidean, Manhattan, cosine" },
        { label: "standardise features first" }
      ]}
    ]
  },

  notes: [
    { cue: "k-means", items: [
      { t: "def", x: "k-means partitions n points into k clusters to minimise the within-cluster sum of squares SSE = Σ_k Σ_{x ∈ C_k} ‖x − μ_k‖², where μ_k is the cluster mean. Lloyd's algorithm: choose k initial centroids; (1) assignment step — assign each point to the nearest centroid (Euclidean); (2) update step — set each centroid to the mean of its points; repeat until assignments stop changing. Both steps can only lower (or keep) SSE and there are finitely many partitions, so it converges — but to a local optimum that depends on the initialisation; run several random starts or use k-means++ and keep the lowest SSE." },
      { t: "example", x: "1-D points 2, 3, 4, 10, 11, 12, 20, 25, 30 with initial centroids 2 and 20 (ties go to the first centroid). Iteration 1: 11 is equidistant (9 each) and stays with 2; 12 is nearer 20 (8 < 10): clusters {2, 3, 4, 10, 11} and {12, 20, 25, 30}, means 6 and 21.75. Iteration 2: 12 is now nearer 6 (6 < 9.75): clusters {2, 3, 4, 10, 11, 12} and {20, 25, 30}, means 7 and 25. Iteration 3: no change — converged. Final SSE = (25 + 16 + 9 + 9 + 16 + 25) + (25 + 0 + 25) = 100 + 50 = 150." },
      { t: "trap", x: "SSE always decreases as k grows (k = n gives SSE 0), so SSE cannot choose k by itself — use the elbow or the silhouette. k-means assumes roughly spherical clusters of similar size; it splits elongated or ring-shaped clusters badly, is pulled by outliers (means are not robust) and by unscaled features (standardise first). The mean minimises squared Euclidean distance, which is why k-means is tied to that metric; with Manhattan distance the right centre is the median (k-medians)." }
    ]},
    { cue: "k-medoids (PAM)", items: [
      { t: "def", x: "k-medoids chooses k actual data points (medoids) as centres and minimises the total dissimilarity Σᵢ d(xᵢ, medoid of its cluster) — any distance works, not only squared Euclidean. PAM (partitioning around medoids): start with k medoids; for each (medoid, non-medoid) pair, compute the cost if they were swapped; perform the best swap if it lowers the cost; repeat until no swap helps. Each iteration costs O(k(n − k)²) distance evaluations, far more than k-means, but medoids are robust to outliers and interpretable (they are real objects)." },
      { t: "example", x: "1-D points 1, 2, 3, 8, 9, 10, 40 (40 is an outlier), k = 2, Manhattan cost. Medoids {2, 9}: cost = (1 + 0 + 1) + (1 + 0 + 1 + 31) = 35. Swapping 9 → 10: (1 + 0 + 1) + (2 + 1 + 0 + 30) = 35 — no gain. k-means with k = 2 would instead be dragged: the outlier 40 can end up as its own cluster or pull a centroid far from the data." },
      { t: "trap", x: "A medoid is the cluster member with the smallest total distance to the others — not necessarily close to the mean. CLARA/CLARANS sample to make PAM scale. k-medoids still needs k, and like k-means it finds local optima." }
    ]},
    { cue: "Hierarchical agglomerative clustering", items: [
      { t: "def", x: "Agglomerative clustering starts with every point as its own cluster and repeatedly merges the two closest clusters until one remains (n − 1 merges), recording the merge heights in a dendrogram; cutting the dendrogram at height h (or at the level with k clusters) gives a flat clustering. Merges are never undone. The inter-cluster distance is defined by the linkage: SINGLE = minimum distance between any member of A and any of B; COMPLETE = maximum such distance; AVERAGE = mean of all pairwise distances; CENTROID = distance between means; WARD = increase in SSE caused by merging." },
      { t: "example", x: "1-D points 1, 2, 5, 9, 10. Both linkages first merge (1, 2) at height 1 and (9, 10) at height 1. Single linkage: 5 joins {1, 2} at d = min(|5 − 1|, |5 − 2|) = 3 (versus 4 to {9, 10}); final merge {1, 2, 5} with {9, 10} at min = |9 − 5| = 4. Complete linkage: 5 joins {1, 2} at max(|5 − 1|, |5 − 2|) = 4 (versus max to {9, 10} = 5); final merge at max = |10 − 1| = 9. Cutting the single-linkage dendrogram at height 3.5 gives {1, 2, 5}, {9, 10}." },
      { t: "trap", x: "Single linkage follows nearest-neighbour chains, so it finds elongated/irregular clusters but suffers from CHAINING (two dense groups joined by a thin bridge of points become one cluster) and is sensitive to noise. Complete linkage prefers compact, roughly equal-diameter clusters and breaks large true clusters; it is less affected by chaining. Average and Ward sit between. Hierarchical clustering needs no k but costs O(n²) memory and O(n² log n)–O(n³) time, so it suits small-to-medium n. The dendrogram height of a merge under single linkage is non-decreasing along the sequence; centroid linkage can produce inversions." }
    ]},
    { cue: "Choosing k and judging quality", items: [
      { t: "formula", x: "Elbow method: plot SSE against k and pick the k where the decrease flattens. Silhouette of a point i: a = mean distance to the other members of its own cluster, b = smallest mean distance to the members of any other cluster, s = (b − a)/max(a, b) ∈ [−1, 1]; s near 1 = well placed, near 0 = on a boundary, negative = probably misassigned. The average silhouette over all points scores a clustering; choose the k with the largest average silhouette. External measures (when labels exist): purity, Rand index, mutual information." },
      { t: "example", x: "A point has mean intra-cluster distance a = 2 and the nearest other cluster at mean distance b = 6: s = (6 − 2)/6 = 0.667. Another has a = 5, b = 4: s = (4 − 5)/5 = −0.2 — it would fit better in the neighbouring cluster. SSE values for k = 1..5: 400, 150, 60, 50, 45: the elbow is at k = 3 (the drop from 3 to 4 is small)." }
    ]}
  ],

  summary: "k-means: minimise SSE = Σ‖x − μ_k‖²; assign nearest centroid, recompute means; SSE non-increasing ⇒ converges to a local optimum (init matters, k-means++); spherical equal-size clusters, outlier- and scale-sensitive, O(nkd)/iteration; SSE falls with k (k = n ⇒ 0). k-medoids/PAM: centres are data points, any distance, swap if cost drops, robust, O(k(n−k)²). Agglomerative: n − 1 merges, dendrogram, cut for k; single = min pairwise (chaining, elongated), complete = max pairwise (compact), average/centroid/Ward; no k needed, O(n²) memory. Choose k by elbow or silhouette s = (b − a)/max(a, b) ∈ [−1, 1]. Standardise features first.",

  examples: [
    { q: "Run k-means (k = 2) on 2, 3, 6, 8, 9, 15 with initial centroids 2 and 15 until convergence. Report the final clusters and SSE.",
      a: "Iteration 1: 8 is nearer 2 (6 < 7), 9 nearer 15 (6 < 7): {2, 3, 6, 8} mean 4.75, {9, 15} mean 12. Iteration 2: 8 → 3.25 vs 4 stays; 9 → 4.25 vs 3 stays; converged. SSE = (7.5625 + 3.0625 + 1.5625 + 10.5625) + (9 + 9) = 22.75 + 18 = 40.75." },
    { q: "Five points in the plane: (0,0), (1,0), (4,0), (4,3), (9,0), with Euclidean distance. Give the sequence of merges under single and complete linkage.",
      a: "Pairwise: (0,0)–(1,0) 1; (4,0)–(4,3) 3; (1,0)–(4,0) 3; (4,0)–(9,0) 5; (4,3)–(9,0) 5.83. Single: merge A = {(0,0),(1,0)} at 1; then (4,0) with (4,3) at 3 (tie with A–(4,0) at 3; either order); then A with {(4,0),(4,3)} at 3; finally (9,0) at 5. Complete: A at 1; {(4,0),(4,3)} at 3; A ∪ {(4,·)} at max = dist((0,0),(4,3)) = 5; (9,0) joins at max = 9." },
    { q: "k-medoids with Manhattan cost on 1, 2, 3, 8, 9, 10, 25 and k = 2. Compare the medoid sets {2, 9} and {3, 9}.",
      a: "{2, 9}: (1 + 0 + 1) + (1 + 0 + 1 + 16) = 20. {3, 9}: (2 + 1 + 0) + 18 = 21. {2, 9} is better; the outlier 25 contributes 16 either way instead of dragging a mean." }
  ],

  videos: [
    { title: "StatQuest — K-means clustering; Hierarchical clustering", url: "https://www.youtube.com/c/joshstarmer", note: "Step-by-step k-means and dendrogram building." },
    { title: "NPTEL — Introduction to Machine Learning (Ravindran): clustering week (k-means, hierarchical, evaluation)", url: "https://onlinecourses.nptel.ac.in/noc23_cs18/preview", note: "Linkage definitions and the SSE argument for convergence." },
    { title: "NPTEL — Data Mining (Pabitra Mitra): clustering lectures (k-means, k-medoids/PAM, agglomerative)", url: "https://onlinecourses.nptel.ac.in/noc21_cs06/preview", note: "PAM swap cost worked by hand." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'clustering algorithms: k-means/k-medoid, hierarchical clustering, top-down, bottom-up: single-linkage, multiple-linkage'." }
  ],

  flashcards: [
    { f: "k-means objective", b: "minimise SSE = Σ_k Σ_{x∈C_k} ‖x − μ_k‖²" },
    { f: "k-means two steps", b: "assign each point to the nearest centroid; recompute centroids as means" },
    { f: "Why does k-means converge?", b: "each step is non-increasing in SSE and there are finitely many partitions" },
    { f: "Does k-means find the global optimum?", b: "no — a local optimum depending on initialisation (use k-means++ / restarts)" },
    { f: "SSE as k increases", b: "monotonically non-increasing; k = n gives 0 — so SSE alone cannot pick k" },
    { f: "k-means cluster shape assumption", b: "spherical, similar size and density; Euclidean metric" },
    { f: "k-means weaknesses", b: "outliers, unscaled features, non-convex clusters, must fix k" },
    { f: "k-medoids centre", b: "an actual data point minimising total dissimilarity to its cluster" },
    { f: "PAM step", b: "swap a medoid with a non-medoid if total cost decreases" },
    { f: "k-medoids vs k-means", b: "robust to outliers, any distance, much more expensive (O(k(n−k)²))" },
    { f: "Agglomerative clustering procedure", b: "start with n singletons; merge the closest pair; n − 1 merges; dendrogram" },
    { f: "Single linkage distance", b: "minimum distance between any two members of the two clusters" },
    { f: "Complete linkage distance", b: "maximum distance between any two members" },
    { f: "Average / Ward linkage", b: "mean pairwise distance / increase in SSE from merging" },
    { f: "Chaining effect", b: "single linkage joins clusters through a thin bridge of points" },
    { f: "Which linkage gives compact clusters?", b: "complete linkage (single gives elongated ones)" },
    { f: "Silhouette of a point", b: "s = (b − a)/max(a, b): a = mean intra-cluster distance, b = nearest other cluster's mean distance" },
    { f: "Elbow method", b: "plot SSE vs k; pick k where the decrease flattens" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s6t07-L1-1", level: 1, type: "mcq", marks: 1, q: "The k-means algorithm minimises", options: ["the maximum distance between any two points in a cluster", "the silhouette score", "the within-cluster sum of squared distances to centroids", "the number of clusters"], answer: 2,
      why: "SSE = Σ‖x − μ_k‖²." },
    { id: "s6t07-L1-2", level: 1, type: "nat", marks: 1, q: "A k-means cluster contains the 1-D points 4, 6, 11. Its centroid is ______.", answer: 7, tol: 0.001,
      why: "The k-means centroid is the mean: (4 + 6 + 11)/3 = 7." },
    { id: "s6t07-L1-3", level: 1, type: "mcq", marks: 1, q: "In single-linkage clustering, the distance between two clusters is", options: ["the distance between their centroids", "the average such distance", "the maximum such distance", "the minimum distance between any member of one and any member of the other"], answer: 3,
      why: "Single linkage uses the closest pair of points across the two clusters (nearest-neighbour distance)." },
    { id: "s6t07-L1-4", level: 1, type: "nat", marks: 1, q: "Agglomerative clustering of 12 points into a single cluster performs ______ merges.", answer: 11, tol: 0.001,
      why: "Each merge reduces the number of clusters by one, from 12 down to 1: 11 merges." },
    { id: "s6t07-L1-5", level: 1, type: "mcq", marks: 1, q: "In k-medoids, each cluster centre is", options: ["a random point in space", "an actual data point in the cluster", "the median of each coordinate", "the mean of the cluster"], answer: 1,
      why: "Medoids are members of the dataset." },
    { id: "s6t07-L1-6", level: 1, type: "nat", marks: 1, q: "The SSE of a k-means clustering with k = n (each point its own cluster) is ______.", answer: 0, tol: 0.001,
      why: "Every point coincides with its centroid." },
    { id: "s6t07-L1-7", level: 1, type: "mcq", marks: 1, q: "A silhouette value near −1 for a point means", options: ["it probably belongs to a neighbouring cluster", "it is well inside its cluster", "its cluster is empty", "it is a centroid"], answer: 0,
      why: "b < a: another cluster is closer on average than its own." },

    // ---------- Level 2 (8) ----------
    { id: "s6t07-L2-1", level: 2, type: "nat", marks: 1, q: "A cluster contains the 1-D points 3, 5, 10. Its contribution to the k-means SSE is ______.", answer: 26, tol: 0.001,
      why: "Mean 6; (9 + 1 + 16) = 26." },
    { id: "s6t07-L2-2", level: 2, type: "mcq", marks: 1, q: "k-means with k = 2 on 1, 2, 4, 7, 9, 11, 30 starts with centroids 1 and 30. After the first assignment step, the clusters are", options: ["{1, 2, 4, 7, 9, 11} and {30}", "{1, 2, 4, 7} and {9, 11, 30}", "{1, 2, 4} and {7, 9, 11, 30}", "{1} and the rest"], answer: 0,
      why: "11 is 10 from centroid 1 and 19 from 30, so every point except 30 joins the first cluster." },
    { id: "s6t07-L2-3", level: 2, type: "mcq", marks: 1, q: "Which linkage is most prone to the chaining effect?", options: ["Ward", "complete", "single", "average"], answer: 2,
      why: "It merges through any single close pair." },
    { id: "s6t07-L2-4", level: 2, type: "nat", marks: 1, q: "Clusters A = {1, 2} and B = {6, 9} on a line. The complete-linkage distance between A and B is ______.", answer: 8, tol: 0.001,
      why: "max |a − b| = |9 − 1| = 8 (single would be 4)." },
    { id: "s6t07-L2-5", level: 2, type: "mcq", marks: 1, q: "k-means is guaranteed to", options: ["produce equal-size clusters", "be unaffected by the initial centroids", "find the global minimum of SSE", "converge in a finite number of iterations"], answer: 3,
      why: "SSE is non-increasing and partitions are finite." },
    { id: "s6t07-L2-6", level: 2, type: "nat", marks: 1, q: "A point has mean intra-cluster distance a = 2 and mean distance b = 8 to the nearest other cluster. Its silhouette is ______. (2 decimal places)", answer: 0.75, tol: 0.002,
      why: "s = (b − a)/max(a, b) = 6/8 = 0.75: well inside its own cluster." },
    { id: "s6t07-L2-7", level: 2, type: "mcq", marks: 1, q: "Which method does NOT require the number of clusters to be fixed in advance?", options: ["k-medoids", "agglomerative hierarchical clustering", "k-means++", "k-means"], answer: 1,
      why: "The dendrogram can be cut at any level afterwards." },
    { id: "s6t07-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements about k-means are TRUE?", options: ["It is sensitive to outliers", "Features should be standardised before clustering", "Different initialisations can give different final clusterings", "It can discover ring-shaped clusters"], answer: [0, 1, 2],
      why: "Nearest-centroid assignment produces convex (Voronoi) regions." },

    // ---------- Level 3 (8) ----------
    { id: "s6t07-L3-1", level: 3, type: "nat", marks: 2, q: "k-means (k = 2) on 1, 4, 5, 9, 12, 14 with initial centroids 1 and 14. At convergence, the smaller centroid is ______. (3 decimal places)", answer: 3.333, tol: 0.01,
      why: "Iteration 1: 5 goes to 1 (4 < 9), 9 goes to 14 (5 < 8): {1, 4, 5} mean 3.333 and {9, 12, 14} mean 11.667; iteration 2 changes nothing." },
    { id: "s6t07-L3-2", level: 3, type: "nat", marks: 2, q: "Same run (1, 4, 5, 9, 12, 14; initial centroids 1 and 14). At convergence the SSE is ______. (2 decimal places)", answer: 21.33, tol: 0.03,
      why: "{1, 4, 5}: (2.333² + 0.667² + 1.667²) = 8.667; {9, 12, 14}: (2.667² + 0.333² + 2.333²) = 12.667; total 21.33." },
    { id: "s6t07-L3-3", level: 3, type: "mcq", marks: 2, q: "1-D points 2, 3, 7, 12, 14 under SINGLE linkage. The height (distance) at which the final merge happens is", options: ["4", "7", "12", "5"], answer: 3,
      why: "Merges: (2, 3) at 1, (12, 14) at 2, 7 joins {2, 3} at 4; the final merge joins {2, 3, 7} and {12, 14} by their closest pair 7–12 = 5." },
    { id: "s6t07-L3-4", level: 3, type: "mcq", marks: 2, q: "Same points (2, 3, 7, 12, 14) under COMPLETE linkage. The final merge height is", options: ["7", "5", "12", "4"], answer: 2,
      why: "The farthest pair 2–14 defines the complete-linkage distance of the last merge: 12." },
    { id: "s6t07-L3-5", level: 3, type: "nat", marks: 2, q: "k-medoids (Manhattan cost) on 1, 2, 4, 7, 9, 11, 30 with medoids {2, 9}. The total cost is ______.", answer: 28, tol: 0.001,
      why: "(1 + 0 + 2) + (2 + 0 + 2 + 21) = 28." },
    { id: "s6t07-L3-6", level: 3, type: "mcq", marks: 1, q: "SSE for k = 1..5 is 500, 180, 90, 80, 75. The elbow method suggests k =", options: ["3", "2", "1", "5"], answer: 0,
      why: "The drop flattens after k = 3." },
    { id: "s6t07-L3-7", level: 3, type: "nat", marks: 2, q: "Two 2-D clusters: A = {(0, 0), (0, 2)}, B = {(3, 0), (5, 0)}. The AVERAGE-linkage distance (mean of all 4 pairwise Euclidean distances) is ______. (3 decimal places)", answer: 4.248, tol: 0.01,
      why: "Distances: (0,0)–(3,0) 3; (0,0)–(5,0) 5; (0,2)–(3,0) √13 = 3.606; (0,2)–(5,0) √29 = 5.385. Mean = 16.991/4 = 4.248." },
    { id: "s6t07-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements about hierarchical clustering are TRUE?", options: ["Merges cannot be undone", "Complete linkage tends to produce elongated, chain-like clusters", "It requires O(n²) memory for the distance matrix", "The number of clusters must be specified before the merging starts"], answer: [0, 2],
      why: "Complete linkage gives compact clusters (single linkage chains); k is chosen afterwards by cutting the dendrogram." },

    // ---------- Level 4 (8) ----------
    { id: "s6t07-L4-1", level: 4, type: "nat", marks: 2, q: "k-means (k = 2) on the 2-D points (1,1), (1,2), (2,1), (8,8), (9,8), (8,9) with initial centroids (1,1) and (8,8). At convergence, the x-coordinate of the smaller centroid is ______. (3 decimal places)", answer: 1.333, tol: 0.003,
      why: "Cluster {(1,1), (1,2), (2,1)} has mean (4/3, 4/3)." },
    { id: "s6t07-L4-2", level: 4, type: "nat", marks: 2, q: "Same clustering (clusters {(1,1), (1,2), (2,1)} and {(8,8), (9,8), (8,9)}). The total SSE is ______. (3 decimal places)", answer: 2.667, tol: 0.005,
      why: "Each cluster: distances² to (4/3, 4/3): (1/9 + 1/9) + (1/9 + 4/9) + (4/9 + 1/9) = 12/9 = 1.333; two clusters: 2.667." },
    { id: "s6t07-L4-3", level: 4, type: "mcq", marks: 2, q: "Points (0,0), (2,0), (5,0), (5,4), (11,0) are clustered with COMPLETE linkage. After merging {(0,0),(2,0)} at 2 and {(5,0),(5,4)} at 4, the next merge happens at height", options: ["11", "√41 ≈ 6.40", "6", "5"], answer: 1,
      why: "Complete distance between the two pairs is the farthest pair (0,0)–(5,4) = √41 = 6.40; (11,0) is at complete distance 7.21 from {(5,0),(5,4)} and 11 from {(0,0),(2,0)}." },
    { id: "s6t07-L4-4", level: 4, type: "mcq", marks: 2, q: "The same five points under SINGLE linkage. After {(0,0),(2,0)} merges at 2, the next merge is", options: ["(5,4) joins (5,0) at distance 4", "(11,0) joins (5,0) at distance 6", "(5,0) joins {(0,0),(2,0)} at distance 3", "all remaining points at once"], answer: 2,
      why: "dist((2,0),(5,0)) = 3 is the smallest remaining inter-cluster distance (the (5,0)–(5,4) pair is at 4)." },
    { id: "s6t07-L4-5", level: 4, type: "nat", marks: 2, q: "PAM considers swapping medoid 9 for non-medoid 11 in the clustering of 1, 2, 4, 7, 9, 11, 30 with medoids {2, 9} (Manhattan cost 28). The cost with medoids {2, 11} is ______.", answer: 28, tol: 0.001,
      why: "With medoids 2 and 11: 1→2 (1), 2 (0), 4→2 (2), 7→11 (4), 9→11 (2), 11 (0), 30→11 (19); total 28 — no improvement over the current cost, so the swap is rejected." },
    { id: "s6t07-L4-6", level: 4, type: "mcq", marks: 2, q: "Two well-separated dense groups are connected by a sparse line of points. Which linkage is most likely to merge them into ONE cluster early?", options: ["complete", "average", "Ward", "single"], answer: 3,
      why: "Chaining: every consecutive pair along the bridge is close." },
    { id: "s6t07-L4-7", level: 4, type: "nat", marks: 2, q: "A point has a = 6 (mean intra-cluster distance) and b = 4 (nearest other cluster). Its silhouette is ______. (3 decimal places)", answer: -0.333, tol: 0.001,
      why: "(4 − 6)/max(6, 4) = −0.333: another cluster fits it better." },
    { id: "s6t07-L4-8", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["k-medoids can use any dissimilarity measure", "k-medoids is more expensive per iteration than k-means", "k-means with Manhattan distance should use the median as the centre (k-medians)", "k-means SSE can increase between successive iterations"], answer: [0, 1, 2],
      why: "Both k-means steps are non-increasing in SSE." },

    // ---------- Level 5 boss (9) ----------
    { id: "s6t07-L5-1", level: 5, type: "nat", marks: 1, q: "A cluster has the 1-D points 2, 4, 9. Its k-means centroid is ______.", answer: 5, tol: 0.001,
      why: "Mean of 2, 4, 9 = 15/3 = 5." },
    { id: "s6t07-L5-2", level: 5, type: "mcq", marks: 1, q: "Cutting a dendrogram at a lower height gives", options: ["more clusters", "the same clusters", "exactly two clusters", "fewer clusters"], answer: 0,
      why: "Fewer merges have happened below a lower cut." },
    { id: "s6t07-L5-3", level: 5, type: "nat", marks: 2, q: "k-means (k = 2) on (0,0), (0,1), (1,0), (5,5), (5,6), (6,5), (3,3) with initial centroids (0,0) and (5,5). At convergence the cluster containing (3,3) has ______ points.", answer: 4, tol: 0.001,
      why: "(3,3) is at squared distance 18 from (0,0) and 8 from (5,5): it joins the second cluster {(5,5), (5,6), (6,5), (3,3)}; the recomputed centroids (1/3, 1/3) and (4.75, 4.75) keep it there." },
    { id: "s6t07-L5-4", level: 5, type: "mcq", marks: 2, q: "1-D points 2, 3, 7, 12, 14 clustered by single linkage. Cutting the dendrogram at height 4.5 gives", options: ["{2, 3}, {7}, {12, 14}", "{2, 3, 7}, {12, 14}", "{2, 3, 7, 12, 14}", "{2, 3}, {7, 12, 14}"], answer: 1,
      why: "Merges at 1, 2 and 4 have happened; the final merge at 5 has not." },
    { id: "s6t07-L5-5", level: 5, type: "nat", marks: 2, q: "k-medoids (Manhattan cost) on 1, 2, 4, 7, 9, 11, 30 with medoids {4, 9}. The total cost is ______.", answer: 30, tol: 0.001,
      why: "(3 + 2 + 0 + 2) + (0 + 2 + 21) = 30." },
    { id: "s6t07-L5-6", level: 5, type: "mcq", marks: 2, q: "After a k-means assignment step one centroid has no points assigned. A standard remedy is", options: ["stop the algorithm and report k − 1 clusters as the global optimum", "assign all points to it", "double k", "reinitialise that centroid (e.g. at the point farthest from its centroid)"], answer: 3,
      why: "Empty clusters are handled by re-seeding; stopping would not minimise SSE." },
    { id: "s6t07-L5-7", level: 5, type: "nat", marks: 2, q: "Average silhouette for k = 2, 3, 4, 5 is 0.41, 0.58, 0.52, 0.37. The chosen k is ______.", answer: 3, tol: 0.001,
      why: "Largest average silhouette." },
    { id: "s6t07-L5-8", level: 5, type: "mcq", marks: 2, q: "Complete-linkage clustering is run on points lying on a long thin curve. The result is most likely", options: ["the curve broken into several compact pieces", "clusters identical to single linkage's", "exactly two clusters at the ends", "one cluster following the whole curve"], answer: 0,
      why: "Complete linkage penalises large diameters; single linkage would follow the curve." },
    { id: "s6t07-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["k-means++ chooses initial centroids far apart with probability proportional to squared distance", "The medoid of a cluster is always its point closest to the mean", "The k-means assignment step partitions space into convex Voronoi cells", "Ward's linkage merges the pair whose union increases SSE the least"], answer: [0, 2, 3],
      why: "The medoid minimises total within-cluster dissimilarity; with non-Euclidean metrics it can differ from the point nearest the mean." }
  ]
};

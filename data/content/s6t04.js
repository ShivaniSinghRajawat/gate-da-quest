// Topic pack: s6t04 Decision trees  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s6t04"] = {
  id: "s6t04",
  title: "Decision trees",
  whyItMatters: "Decision trees are the most computation-heavy ML topic in GATE DA: compute entropy, information gain, Gini and gain ratio on a 10–14 row table, pick the root split, count leaves, reason about pruning and overfitting. Every number comes from three formulas; the marks go to whoever applies them without slips.",

  surveyQuestions: [
    "What are entropy, Gini impurity and classification error, and what are their maximum values for 2 and k classes?",
    "How is information gain computed for a split, and why does it favour many-valued attributes?",
    "What does gain ratio divide by, and when is it preferred (C4.5) over plain gain (ID3)?",
    "How are continuous attributes split, and how many candidate thresholds are there?",
    "Why do unpruned trees overfit, and how do pre-pruning and post-pruning (reduced-error, cost-complexity) address it?",
    "What are the decision boundaries of a tree, and how do regression trees choose splits?"
  ],

  mindmap: {
    label: "Decision trees",
    children: [
      { label: "Impurity measures", children: [
        { label: "entropy H = −Σ pᵢ log₂ pᵢ; max log₂ k (1 bit for 2 classes)" },
        { label: "Gini = 1 − Σ pᵢ²; max 1 − 1/k (0.5 for 2)" },
        { label: "misclassification 1 − max pᵢ" },
        { label: "pure node: all zero" }
      ]},
      { label: "Choosing a split", children: [
        { label: "gain = H(parent) − Σ (nᵥ/n) H(child v)" },
        { label: "ID3: max information gain" },
        { label: "C4.5: gain ratio = gain / split info" },
        { label: "split info = −Σ (nᵥ/n) log₂(nᵥ/n)" },
        { label: "CART: min weighted Gini; binary splits" },
        { label: "continuous: sort, midpoints between class changes" },
        { label: "gain is never negative" }
      ]},
      { label: "Growing & stopping", children: [
        { label: "recursive partitioning; greedy" },
        { label: "stop: pure, no attributes, min samples, max depth" },
        { label: "leaf label: majority class" },
        { label: "ID3 attributes used once per path" }
      ]},
      { label: "Overfitting & pruning", children: [
        { label: "full tree: training error 0 (if no conflicting rows)" },
        { label: "pre-pruning: depth / min samples / min gain" },
        { label: "post-pruning: reduced-error (validation set)" },
        { label: "cost-complexity: error + α·#leaves" },
        { label: "deep tree: low bias, high variance" }
      ]},
      { label: "Properties", children: [
        { label: "axis-parallel rectangular boundaries" },
        { label: "no scaling needed; handles mixed types" },
        { label: "unstable (high variance) ⇒ bagging / random forests" },
        { label: "regression trees: split on SSE, leaf = mean" },
        { label: "a tree with L leaves has L − 1 internal nodes (binary)" }
      ]}
    ]
  },

  notes: [
    { cue: "Impurity measures", items: [
      { t: "formula", x: "For class proportions p₁..p_k at a node: entropy H = −Σ pᵢ log₂ pᵢ (bits), maximum log₂ k when classes are equally likely (1 bit for two classes), 0 for a pure node. Gini impurity G = 1 − Σ pᵢ², maximum 1 − 1/k (0.5 for two classes). Misclassification error E = 1 − max pᵢ, maximum 1 − 1/k. Entropy and Gini are strictly concave, so they reward splits that make children purer even when the majority class does not change; misclassification error can give zero gain for such splits." },
      { t: "example", x: "Node with 5 positive, 3 negative: H = −(5/8)log₂(5/8) − (3/8)log₂(3/8) = 0.424 + 0.531 = 0.954; Gini = 1 − (25 + 9)/64 = 0.469; error = 3/8. Node with 7 : 1 → H = 0.544, Gini = 0.219. Node 4 : 4 → H = 1, Gini = 0.5. Three classes 1 : 1 : 2 → H = 1.5, Gini = 0.625." },
      { t: "trap", x: "Use log base 2 for entropy in bits (base e gives nats — GATE says which). H(p) is symmetric: 3 : 1 and 1 : 3 have the same entropy 0.811 — and so do 6 : 2, 12 : 4 and 2 : 6 (only the proportions matter). 0·log 0 is taken as 0." }
    ]},
    { cue: "Information gain, gain ratio, Gini split", items: [
      { t: "formula", x: "For attribute A with values v splitting n examples into subsets of size nᵥ: Gain(A) = H(parent) − Σᵥ (nᵥ/n)·H(child v). ID3 chooses the attribute with the largest gain. Gain is ≥ 0 always (concavity) and equals 0 when every child has the same class distribution as the parent. CART uses the same weighted average with Gini and picks the split with the smallest weighted child Gini (largest Gini decrease)." },
      { t: "example", x: "8 examples, 5+ 3−, H = 0.954. Attribute A: value a₁ → (3+, 0−), value a₂ → (2+, 3−). Weighted child entropy = (3/8)·0 + (5/8)·H(2/5) = 0.625 × 0.971 = 0.607; Gain(A) = 0.954 − 0.607 = 0.348. Gini version: parent 0.469; children 0 and 1 − (4 + 9)/25 = 0.48; weighted 0.3; Gini decrease 0.169." },
      { t: "formula", x: "Information gain is biased towards attributes with many distinct values (an ID attribute gives pure singletons and maximal gain but no generalisation). C4.5 corrects with Gain ratio = Gain / SplitInfo, where SplitInfo(A) = −Σᵥ (nᵥ/n) log₂(nᵥ/n) is the entropy of the split itself (log₂ of the number of values when the split is uniform). A 3-way split into 5/4/5 of 14 has SplitInfo = 1.577; a binary 7/7 split has 1." },
      { t: "trap", x: "Gain ratio can over-favour attributes with very uneven splits (tiny SplitInfo); C4.5 therefore considers gain ratio only among attributes with above-average gain. Gain is computed on the examples reaching the node, not the whole dataset. For a continuous attribute, sort the values and test the midpoints between consecutive examples of different classes — at most n − 1 thresholds, each a binary split." }
    ]},
    { cue: "Growing the tree", items: [
      { t: "def", x: "Top-down recursive partitioning (greedy): at each node choose the best split by the impurity criterion, partition the examples, recurse on each child. Stop when the node is pure, no attributes remain, the examples are fewer than a minimum, the depth limit is reached, or no split improves impurity; the leaf predicts the majority class (or the mean for regression). ID3 uses each categorical attribute at most once along a path; continuous attributes may be reused with different thresholds." },
      { t: "example", x: "A continuous attribute with sorted (value, class): (1, −), (3, −), (4, +), (6, +), (8, −). Class changes at 3→4 and 6→8, so candidate thresholds are 3.5 and 7. Threshold 3.5 gives children (2−) and (2+, 1−): weighted H = 0 + (3/5)(0.918) = 0.551; threshold 7 gives (2−, 2+) and (1−): weighted H = (4/5)(1) = 0.8. The split at 3.5 wins." },
      { t: "formula", x: "A binary tree with L leaves has L − 1 internal (decision) nodes and 2L − 1 nodes in total; its depth is at least ⌈log₂ L⌉. A fully grown tree on n distinct training examples can reach training error 0 (one leaf per example in the worst case) — unless two examples with identical attributes have different labels, which no tree can separate." }
    ]},
    { cue: "Overfitting, pruning, properties", items: [
      { t: "def", x: "Unpruned trees have low bias and high variance: small changes in the data give a different tree. Pre-pruning (early stopping) limits depth, requires a minimum number of samples per leaf, or demands a minimum gain — cheap but can stop before a useful later split (the XOR problem: no single attribute has gain, but two together do). Post-pruning grows the full tree then removes subtrees: reduced-error pruning replaces a subtree by a leaf if validation accuracy does not fall; cost-complexity pruning (CART) minimises error + α·(number of leaves), choosing α by cross-validation." },
      { t: "example", x: "A subtree with 3 leaves makes 4 errors on 40 validation examples reaching it; replacing it by a single majority leaf would make 5 errors. Reduced-error pruning keeps the subtree (accuracy would fall). With cost-complexity and α = 0.03 (per-leaf penalty on the error RATE): subtree cost 4/40 + 3α = 0.19, leaf cost 5/40 + α = 0.155 — prune." },
      { t: "trap", x: "Trees are invariant to monotone feature transformations (no scaling needed) and handle mixed categorical/numeric data and missing values (surrogate splits), but their boundaries are axis-parallel rectangles — a diagonal boundary needs many splits. Trees are unstable, which is exactly why averaging many of them (bagging, random forests with random feature subsets per split) works so well. A regression tree splits to minimise the within-child sum of squared errors and predicts the child mean; its prediction surface is piecewise constant." }
    ]}
  ],

  summary: "Entropy H = −Σ p log₂ p (max 1 bit for 2 classes, log₂ k for k); Gini 1 − Σ p² (max 0.5 / 1 − 1/k); error 1 − max p. Gain = H(parent) − Σ (nᵥ/n)H(child) ≥ 0; ID3 maximises gain, biased to many-valued attributes; C4.5 gain ratio = gain / SplitInfo (entropy of the split sizes); CART minimises weighted Gini with binary splits. Continuous: midpoints between class changes. Grow greedily; stop when pure / no attributes / min samples / max depth; leaf = majority. Full tree ⇒ training error 0 unless conflicting rows; deep ⇒ low bias, high variance. Pre-pruning vs post-pruning (reduced-error on validation; cost-complexity error + α·leaves). Axis-parallel boundaries, no scaling, unstable ⇒ random forests; regression trees minimise SSE, predict means; L leaves ⇒ L − 1 internal nodes.",

  examples: [
    { q: "14 examples: 9 Yes, 5 No. Outlook splits them Sunny (2Y, 3N), Overcast (4Y, 0N), Rain (3Y, 2N). Wind splits Weak (6Y, 2N), Strong (3Y, 3N). Compute both gains and pick the root.",
      a: "H(parent) = 0.940. Outlook: (5/14)(0.971) + (4/14)(0) + (5/14)(0.971) = 0.694 → gain 0.247. Wind: (8/14)(0.811) + (6/14)(1) = 0.892 → gain 0.048. Outlook is the root. Gain ratio of Outlook: SplitInfo = 1.577 → 0.156." },
    { q: "10 examples, 6+ 4−. Attribute X splits into (4+, 0−) and (2+, 4−); attribute Y splits into (3+, 2−) and (3+, 2−). Compute the information gains and the Gini decrease for X.",
      a: "H(parent) = 0.971. X: (4/10)(0) + (6/10)(0.918) = 0.551 → gain 0.420. Y: both children have the parent's 3 : 2 ratio → weighted H = 0.971 → gain 0. Gini: parent 0.48; X children 0 and 1 − (4 + 16)/36 = 0.444; weighted 0.267; decrease 0.213." },
    { q: "A tree is grown without pruning on 200 training rows, two of which have identical attributes but different labels. What training error can it achieve, and what does the leaf containing those two rows predict?",
      a: "Every other row can be isolated, but the conflicting pair must share a leaf, so the minimum training error is 1/200 = 0.5%. That leaf predicts the majority — a tie between the two, broken arbitrarily or by the parent's majority." }
  ],

  videos: [
    { title: "StatQuest — Decision and Classification Trees, Regression Trees, Pruning (cost-complexity)", url: "https://www.youtube.com/c/joshstarmer", note: "Gini-based CART walkthroughs with full arithmetic." },
    { title: "NPTEL — Introduction to Machine Learning (Ravindran): decision trees week", url: "https://onlinecourses.nptel.ac.in/noc23_cs18/preview", note: "ID3/C4.5 with entropy and gain ratio, as GATE asks." },
    { title: "MIT OCW 6.034 — Lecture 11: Learning: Identification Trees, Disorder (Winston)", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/", note: "The 'disorder' (entropy) view of choosing tests." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'decision trees'." }
  ],

  flashcards: [
    { f: "Entropy formula and maximum", b: "H = −Σ pᵢ log₂ pᵢ; max log₂ k (1 bit for two equally likely classes)" },
    { f: "Gini impurity formula and maximum", b: "1 − Σ pᵢ²; max 1 − 1/k (0.5 for two classes)" },
    { f: "Misclassification impurity", b: "1 − max pᵢ" },
    { f: "Information gain", b: "H(parent) − Σᵥ (nᵥ/n)·H(child v); never negative" },
    { f: "When is gain zero?", b: "every child has the same class proportions as the parent" },
    { f: "Why gain prefers many-valued attributes", b: "many small pure children (e.g. an ID column) ⇒ maximal gain, no generalisation" },
    { f: "Gain ratio", b: "gain / SplitInfo, SplitInfo = −Σ (nᵥ/n) log₂(nᵥ/n)" },
    { f: "SplitInfo of a uniform m-way split", b: "log₂ m" },
    { f: "CART split criterion", b: "minimise weighted child Gini; binary splits only" },
    { f: "Candidate thresholds for a continuous attribute", b: "midpoints between consecutive sorted values of different classes" },
    { f: "Entropy of 3 : 1 vs 1 : 3 vs 6 : 2", b: "all 0.811 bits — only proportions matter" },
    { f: "Training error of a fully grown tree", b: "0 unless identical attribute rows carry different labels" },
    { f: "Deep tree bias/variance", b: "low bias, high variance (unstable)" },
    { f: "Pre-pruning vs post-pruning", b: "stop early (depth/min samples/min gain) vs grow fully then cut back" },
    { f: "Reduced-error pruning rule", b: "replace a subtree by a leaf if validation accuracy does not decrease" },
    { f: "Cost-complexity pruning objective", b: "error + α × (number of leaves); α by CV" },
    { f: "Shape of tree decision boundaries", b: "axis-parallel (rectangular) regions" },
    { f: "Regression tree leaf prediction and split criterion", b: "mean of the leaf's targets; minimise within-child SSE" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s6t04-L1-1", level: 1, type: "nat", marks: 1, q: "A node contains 10 positive and 10 negative examples. Its entropy in bits is ______.", answer: 1, tol: 0.001,
      why: "Equal proportions give the maximum, log₂ 2 = 1." },
    { id: "s6t04-L1-2", level: 1, type: "mcq", marks: 1, q: "The Gini impurity of a node with class proportions (0.5, 0.5) is", options: ["0", "1", "0.5", "0.25"], answer: 2,
      why: "1 − (0.25 + 0.25) = 0.5, the maximum for two classes." },
    { id: "s6t04-L1-3", level: 1, type: "nat", marks: 1, q: "The entropy of a pure node (all examples of one class) is ______.", answer: 0, tol: 0.001,
      why: "All probability mass is on one class: −1·log₂ 1 = 0 (and 0·log 0 is taken as 0)." },
    { id: "s6t04-L1-4", level: 1, type: "mcq", marks: 1, q: "ID3 chooses the attribute at each node that", options: ["maximises Gini impurity", "maximises information gain", "minimises information gain", "has the fewest distinct values"], answer: 1,
      why: "The attribute that most reduces entropy." },
    { id: "s6t04-L1-5", level: 1, type: "nat", marks: 1, q: "A binary decision tree has 9 leaves. It has ______ internal (decision) nodes.", answer: 8, tol: 0.001,
      why: "L − 1 internal nodes for a binary tree." },
    { id: "s6t04-L1-6", level: 1, type: "mcq", marks: 1, q: "The decision boundaries of a tree over two numeric features are", options: ["axis-parallel line segments", "smooth curves", "straight lines of any orientation", "circles"], answer: 0,
      why: "Each split tests one feature against a threshold." },
    { id: "s6t04-L1-7", level: 1, type: "nat", marks: 1, q: "A node has class counts 3, 3, 3 (three classes). Its Gini impurity is ______. (3 decimal places)", answer: 0.667, tol: 0.002,
      why: "1 − 3·(1/3)² = 2/3." },

    // ---------- Level 2 (8) ----------
    { id: "s6t04-L2-1", level: 2, type: "nat", marks: 1, q: "A node has 12 positive and 4 negative examples. Its entropy is ______ bits. (3 decimal places)", answer: 0.811, tol: 0.002,
      why: "−0.75 log₂ 0.75 − 0.25 log₂ 0.25 = 0.311 + 0.5 = 0.811." },
    { id: "s6t04-L2-2", level: 2, type: "nat", marks: 1, q: "A node has 8 positive and 2 negative examples. Its Gini impurity is ______. (2 decimal places)", answer: 0.32, tol: 0.005,
      why: "1 − (0.64 + 0.04) = 0.32." },
    { id: "s6t04-L2-3", level: 2, type: "mcq", marks: 1, q: "An attribute splits a node into children whose class proportions all equal the parent's. Its information gain is", options: ["undefined", "negative", "equal to the parent's entropy", "zero"], answer: 3,
      why: "Weighted child entropy equals the parent entropy." },
    { id: "s6t04-L2-4", level: 2, type: "mcq", marks: 1, q: "A unique 'customer ID' attribute has the largest information gain of all attributes. Using it as the root is bad because", options: ["it creates one pure leaf per example and does not generalise", "entropy is undefined for IDs", "it violates the Gini criterion", "its gain is negative"], answer: 0,
      why: "The classic many-valued-attribute bias; gain ratio penalises it." },
    { id: "s6t04-L2-5", level: 2, type: "nat", marks: 1, q: "A 4-way split divides 20 examples into subsets of size 5, 5, 5, 5. Its SplitInfo is ______ bits.", answer: 2, tol: 0.001,
      why: "A uniform 4-way split has SplitInfo log₂ 4 = 2." },
    { id: "s6t04-L2-6", level: 2, type: "mcq", marks: 1, q: "Sorted values of a continuous attribute with classes: (2, A), (5, A), (7, B), (9, B), (12, A). The candidate split thresholds (midpoints between class changes) are", options: ["7 and 9", "6 only", "6 and 10.5", "3.5, 6, 8, 10.5"], answer: 2,
      why: "Classes change between 5→7 and 9→12." },
    { id: "s6t04-L2-7", level: 2, type: "mcq", marks: 1, q: "Reduced-error pruning replaces a subtree with a leaf when", options: ["training accuracy increases", "the subtree's entropy is zero", "the subtree has more than two leaves", "validation-set accuracy does not decrease"], answer: 3,
      why: "The held-out set guards against overfitting." },
    { id: "s6t04-L2-8", level: 2, type: "msq", marks: 2, q: "Which statements about decision trees are TRUE?", options: ["They require feature scaling", "Their boundaries are axis-parallel", "A deeper tree generally has lower bias and higher variance", "Information gain can be negative for some splits"], answer: [1, 2],
      why: "Trees are invariant to monotone transformations, and gain is never negative." },

    // ---------- Level 3 (8) ----------
    { id: "s6t04-L3-1", level: 3, type: "nat", marks: 2, q: "16 examples: 12 positive, 4 negative. Attribute A splits them into (8+, 0−) and (4+, 4−). The information gain of A is ______ bits. (3 decimal places)", answer: 0.311, tol: 0.003,
      why: "H(parent) = 0.811; children 0 and 1, weighted (8/16)(0) + (8/16)(1) = 0.5; gain 0.311." },
    { id: "s6t04-L3-2", level: 3, type: "nat", marks: 2, q: "A node with 7 positive and 5 negative examples is split into (5+, 0−) and (2+, 5−). The weighted Gini of the children is ______. (3 decimal places)", answer: 0.238, tol: 0.003,
      why: "(5/12)(0) + (7/12)(1 − (4/49 + 25/49)) = (7/12)(20/49) = 0.238." },
    { id: "s6t04-L3-3", level: 3, type: "mcq", marks: 2, q: "Attribute P has gain 0.30 and SplitInfo 1.5; attribute Q has gain 0.25 and SplitInfo 1.0. C4.5 (gain ratio) prefers", options: ["P (higher gain)", "Q (ratio 0.25)", "P (ratio 0.20)", "neither; they tie"], answer: 1,
      why: "0.30/1.5 = 0.20 < 0.25/1.0." },
    { id: "s6t04-L3-4", level: 3, type: "nat", marks: 2, q: "A node has class counts 2, 2, 4 (three classes). Its entropy is ______ bits.", answer: 1.5, tol: 0.001,
      why: "−2·(0.25 log₂ 0.25) − 0.5 log₂ 0.5 = 1 + 0.5." },
    { id: "s6t04-L3-5", level: 3, type: "mcq", marks: 1, q: "A training set contains two rows with identical attribute values and different labels. A fully grown tree", options: ["must misclassify at least one of them", "can still reach training error 0", "will place them in different leaves", "cannot be built"], answer: 0,
      why: "No test can separate identical inputs." },
    { id: "s6t04-L3-6", level: 3, type: "nat", marks: 2, q: "A 3-way split divides 12 examples into subsets of size 6, 3, 3. Its SplitInfo is ______ bits.", answer: 1.5, tol: 0.001,
      why: "−0.5 log₂ 0.5 − 2·(0.25 log₂ 0.25) = 0.5 + 1 = 1.5." },
    { id: "s6t04-L3-7", level: 3, type: "mcq", marks: 2, q: "Sorted (value, class): (2, −), (4, −), (5, +), (7, +), (9, +), (11, −). Of the candidate thresholds 4.5 and 10, the one with the larger information gain is", options: ["4.5", "10", "both equal", "neither gives positive gain"], answer: 0,
      why: "4.5: children (2−) pure and (3+, 1−) → weighted H = (4/6)(0.811) = 0.541. 10: (2−, 3+) and (1−) → weighted H = (5/6)(0.971) = 0.809. Lower child entropy = higher gain." },
    { id: "s6t04-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements about pruning are TRUE?", options: ["Pre-pruning can miss a good split that only becomes useful after a poor one (XOR-type interactions)", "Post-pruning grows the full tree first", "Cost-complexity pruning penalises the number of leaves", "Pruning always increases training accuracy"], answer: [0, 1, 2],
      why: "Pruning trades training accuracy for generalisation." },

    // ---------- Level 4 (8) ----------
    { id: "s6t04-L4-1", level: 4, type: "nat", marks: 2, q: "20 examples: 10 positive, 10 negative. Attribute B splits them into (9+, 1−) and (1+, 9−). The information gain of B is ______ bits. (3 decimal places)", answer: 0.531, tol: 0.003,
      why: "Parent H = 1; each child H(0.9, 0.1) = 0.469; weighted 0.469; gain 0.531." },
    { id: "s6t04-L4-2", level: 4, type: "mcq", marks: 2, q: "A node with 50 examples (25+, 25−) is split by attribute R into (25+, 0−) and (0+, 25−), and by attribute S into (20+, 5−) and (5+, 20−). Which statement is TRUE?", options: ["S has higher gain than R", "R has gain 1 bit, the maximum possible here", "Both have gain 0", "R's Gini decrease is 0.25"], answer: 1,
      why: "R yields two pure children: gain = H(parent) = 1. (Its Gini decrease is 0.5.)" },
    { id: "s6t04-L4-3", level: 4, type: "nat", marks: 2, q: "A subtree with 4 leaves makes 6 errors on the 50 validation examples reaching it; replacing it by a single majority leaf would make 8 errors. With cost-complexity cost = error rate + α·(leaves) and α = 0.02, the cost of the SUBTREE is ______. (2 decimal places)", answer: 0.2, tol: 0.005,
      why: "6/50 + 4 × 0.02 = 0.12 + 0.08 = 0.20 (the leaf: 0.16 + 0.02 = 0.18, so prune)." },
    { id: "s6t04-L4-4", level: 4, type: "mcq", marks: 2, q: "For the same subtree (6/50 errors, 4 leaves) versus leaf (8/50 errors), reduced-error pruning on this validation set would", options: ["prune, since 6 > 4", "prune, since the leaf is simpler", "keep the subtree, since the leaf has more validation errors", "need the training set to decide"], answer: 2,
      why: "Reduced-error pruning prunes only when validation accuracy does not drop; 8 errors > 6." },
    { id: "s6t04-L4-5", level: 4, type: "nat", marks: 2, q: "A regression tree leaf contains the targets 4, 6, 8, 10. Its prediction and its SSE (sum of squared errors) are p and s respectively. The value of p + s is ______.", answer: 27, tol: 0.001,
      why: "Mean 7; SSE = 9 + 1 + 1 + 9 = 20; 7 + 20 = 27." },
    { id: "s6t04-L4-6", level: 4, type: "mcq", marks: 2, q: "Misclassification error is used as the split criterion. A node (4+, 4−) is split into (3+, 1−) and (1+, 3−). The error-based 'gain' is", options: ["0.25", "0.811", "0.5", "0"], answer: 0,
      why: "Parent error 0.5; each child misclassifies 1 of 4, weighted error 0.25; gain 0.25." },
    { id: "s6t04-L4-7", level: 4, type: "nat", marks: 2, q: "A binary tree classifier is complete with every leaf at depth 4 (the root is at depth 0). It has ______ leaves.", answer: 16, tol: 0.001,
      why: "2⁴ leaves (and 15 internal nodes)." },
    { id: "s6t04-L4-8", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Gain ratio divides the gain by the entropy of the split's branch sizes", "CART uses only binary splits", "Random forests reduce the variance of single trees", "A regression tree's prediction surface is smooth"], answer: [0, 1, 2],
      why: "Regression trees predict a constant per leaf: piecewise constant, not smooth." },

    // ---------- Level 5 boss (9) ----------
    { id: "s6t04-L5-1", level: 5, type: "nat", marks: 1, q: "A node has 1 positive and 3 negative examples. Its entropy is ______ bits. (3 decimal places)", answer: 0.811, tol: 0.002,
      why: "Same proportions as 3 : 1." },
    { id: "s6t04-L5-2", level: 5, type: "mcq", marks: 1, q: "The maximum Gini impurity for a 4-class node is", options: ["0.5", "1", "2", "0.75"], answer: 3,
      why: "1 − 1/k = 1 − 0.25." },
    { id: "s6t04-L5-3", level: 5, type: "nat", marks: 2, q: "12 examples: 4 positive, 8 negative. Attribute T splits them into (4+, 2−) and (0+, 6−). The information gain of T is ______ bits. (3 decimal places)", answer: 0.459, tol: 0.003,
      why: "H(parent) = H(1/3) = 0.918; children H(2/3) = 0.918 and 0, weighted (6/12)(0.918) = 0.459; gain 0.459." },
    { id: "s6t04-L5-4", level: 5, type: "mcq", marks: 2, q: "Attribute U splits 12 examples (3+, 9−) into three children (1+, 3−), (1+, 3−), (1+, 3−). Its information gain is", options: ["1.585", "0.311", "0", "0.811"], answer: 2,
      why: "Every child keeps the parent's 1 : 3 ratio." },
    { id: "s6t04-L5-5", level: 5, type: "nat", marks: 2, q: "A 3-way split divides 15 examples into subsets of size 6, 4, 5. Its SplitInfo is ______ bits. (3 decimal places)", answer: 1.566, tol: 0.003,
      why: "−(6/15)log₂(6/15) − (4/15)log₂(4/15) − (5/15)log₂(5/15) = 0.529 + 0.509 + 0.528 = 1.566." },
    { id: "s6t04-L5-6", level: 5, type: "mcq", marks: 2, q: "Attribute V has gain 0.40 with a 2-way 50/50 split; attribute W has gain 0.45 with an 8-way uniform split. By gain ratio, the chosen attribute is", options: ["a tie", "V (0.40 vs 0.15)", "W (0.45/1 = 0.45)", "W (0.45 > 0.40)"], answer: 1,
      why: "V: 0.40/1 = 0.40; W: 0.45/log₂ 8 = 0.15." },
    { id: "s6t04-L5-7", level: 5, type: "nat", marks: 2, q: "A node has class counts 5, 5, 10 (three classes). Its misclassification impurity 1 − max pᵢ is ______.", answer: 0.5, tol: 0.001,
      why: "The largest class holds 10 of 20 examples, so 1 − max pᵢ = 1 − 0.5 = 0.5." },
    { id: "s6t04-L5-8", level: 5, type: "mcq", marks: 2, q: "A node (8+, 4−) is split into (6+, 2−) and (2+, 2−). Which statement is TRUE?", options: ["Both gains are 0", "Entropy gain is 0 but error gain is positive", "Entropy gain is positive but misclassification-error gain is 0", "Both gains are positive and equal"], answer: 2,
      why: "Error: parent 4/12; children 2/8 and 2/4 ⇒ 4 errors in total, weighted 4/12 → gain 0. Entropy: parent 0.918; children 0.811 and 1, weighted 0.874 → gain 0.044 > 0. Concave measures reward purer children even when the majority does not change." },
    { id: "s6t04-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Entropy and Gini are concave, so splitting never increases weighted impurity", "A tree grown to purity has zero training error on consistent data", "Bagging many deep trees mainly reduces bias", "Trees can handle categorical and numeric features without encoding to a common scale"], answer: [0, 1, 3],
      why: "Bagging reduces variance; deep trees already have low bias." }
  ]
};

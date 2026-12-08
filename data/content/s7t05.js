// Topic pack: s7t05 Reasoning under uncertainty: Bayesian networks, variable elimination, sampling  (Standard tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s7t05"] = {
  id: "s7t05",
  title: "Reasoning under uncertainty: Bayesian networks, variable elimination, sampling",
  whyItMatters: "Bayesian networks bring the probability section into AI: a DAG plus conditional probability tables defines a joint distribution compactly. GATE DA asks you to read the factorisation, count parameters, compute a posterior by summing out variables, recognise conditional independence (common cause, chain, v-structure/explaining away), and know what rejection sampling and likelihood weighting do.",

  surveyQuestions: [
    "How does a Bayesian network factorise the joint, and how many parameters does it need versus the full joint?",
    "What independence does the DAG assert (local Markov property), and what do chains, forks and colliders imply?",
    "How is an exact query P(X | e) computed by enumeration, and how does variable elimination avoid repeated work?",
    "What is 'explaining away', and why do colliders behave differently when observed?",
    "How do prior sampling, rejection sampling, likelihood weighting and Gibbs sampling estimate probabilities?",
    "Why is rejection sampling wasteful with unlikely evidence, and how does likelihood weighting fix it?"
  ],

  mindmap: {
    label: "Bayesian networks",
    children: [
      { label: "Structure", children: [
        { label: "DAG; node = variable; edges = direct influence" },
        { label: "CPT P(Xᵢ | Parents(Xᵢ)) per node" },
        { label: "joint = Π P(Xᵢ | Parents(Xᵢ))" },
        { label: "boolean node with k parents: 2^k parameters" },
        { label: "full joint of n booleans: 2ⁿ − 1" }
      ]},
      { label: "Independence", children: [
        { label: "node ⊥ non-descendants | parents" },
        { label: "chain A → B → C: A ⊥ C | B" },
        { label: "fork A ← B → C: A ⊥ C | B" },
        { label: "collider A → B ← C: A ⊥ C, but NOT given B (explaining away)" },
        { label: "Markov blanket: parents, children, children's parents" },
        { label: "d-separation" }
      ]},
      { label: "Exact inference", children: [
        { label: "P(X | e) = α Σ_hidden P(X, e, hidden)" },
        { label: "enumeration: O(2ⁿ)" },
        { label: "variable elimination: factors, sum out, multiply; order matters" },
        { label: "polytrees: linear; general: NP-hard" }
      ]},
      { label: "Approximate inference", children: [
        { label: "prior sampling: topological order" },
        { label: "rejection sampling: discard samples inconsistent with e" },
        { label: "likelihood weighting: fix evidence, weight by Π P(eᵢ | parents)" },
        { label: "Gibbs (MCMC): resample one non-evidence variable given Markov blanket" },
        { label: "estimates converge as N → ∞" }
      ]}
    ]
  },

  notes: [
    { cue: "Structure and factorisation", items: [
      { t: "def", x: "A Bayesian network is a directed acyclic graph whose nodes are random variables; each node carries a conditional probability table P(Xᵢ | Parents(Xᵢ)). The network asserts that the joint distribution factorises as P(X₁, …, Xₙ) = Πᵢ P(Xᵢ | Parents(Xᵢ)). A boolean node with k boolean parents needs 2^k independent numbers (one per parent configuration); the full joint over n boolean variables needs 2ⁿ − 1. Any joint can be represented by some network (chain-rule ordering), but a good ordering (causes before effects) keeps the tables small." },
      { t: "example", x: "Network: Cloudy → Sprinkler, Cloudy → Rain, Sprinkler → WetGrass ← Rain. Joint: P(C)P(S | C)P(R | C)P(W | S, R). Parameters: 1 + 2 + 2 + 4 = 9 versus 2⁴ − 1 = 15 for the full joint. With P(C) = 0.5, P(S | c) = 0.1, P(S | ¬c) = 0.5, P(R | c) = 0.8, P(R | ¬c) = 0.2, P(W | s, r) = 0.99, P(W | s, ¬r) = 0.9, P(W | ¬s, r) = 0.9, P(W | ¬s, ¬r) = 0: P(c, ¬s, r, w) = 0.5 × 0.9 × 0.8 × 0.9 = 0.324." },
      { t: "trap", x: "An edge means 'direct probabilistic dependence', not necessarily causation, and a missing edge is the strong claim — it asserts conditional independence. Reversing all edges gives a network that can represent the same joint but usually needs bigger tables. The CPT rows must each sum to 1 over the child's values, which is why a boolean child stores one number per parent configuration." }
    ]},
    { cue: "Conditional independence patterns", items: [
      { t: "formula", x: "Local Markov property: each variable is independent of its non-descendants given its parents. Three building blocks for a path A – B – C: CHAIN A → B → C and FORK A ← B → C (common cause): A and C are dependent, but independent given B (observing B blocks the path). COLLIDER (v-structure) A → B ← C (common effect): A and C are independent a priori, but become DEPENDENT once B (or any descendant of B) is observed — 'explaining away'. A path is d-separated (blocked) if some non-collider on it is observed or some collider on it has neither itself nor a descendant observed." },
      { t: "example", x: "Burglary → Alarm ← Earthquake. P(B) = 0.1, P(E) = 0.2, P(A | b, e) = 0.9, P(A | b, ¬e) = 0.8, P(A | ¬b, e) = 0.5, P(A | ¬b, ¬e) = 0.1. Before any observation B and E are independent. P(a) = 0.1(0.2·0.9 + 0.8·0.8) + 0.9(0.2·0.5 + 0.8·0.1) = 0.082 + 0.162 = 0.244. P(b | a) = 0.082/0.244 = 0.336. Now also learn e: P(b | a, e) = P(b, e, a)/P(e, a) = 0.018/(0.018 + 0.09) = 0.167 — the earthquake explains the alarm away, lowering the burglary posterior below 0.336." },
      { t: "trap", x: "The Markov blanket of X (parents, children, and the children's other parents) shields X from everything else — that is the set Gibbs sampling conditions on. 'A ⊥ C' and 'A ⊥ C | B' are different claims; a collider is the only pattern where observing the middle variable CREATES dependence." }
    ]},
    { cue: "Exact inference", items: [
      { t: "formula", x: "Query P(X | e) = α P(X, e) = α Σ_y P(X, e, y) summing over all hidden variables y, with α the normaliser 1/P(e). Inference by enumeration expands the product of CPTs for every hidden assignment: O(n·2ⁿ) time. Variable elimination computes the same sum by working with FACTORS: eliminate hidden variables one at a time, multiplying together only the factors that mention the variable and summing it out; irrelevant variables (not ancestors of query or evidence) can be pruned first. Cost depends on the elimination order (choosing it optimally is NP-hard); on polytrees (singly connected DAGs) inference is linear in the network size, in general it is NP-hard." },
      { t: "example", x: "Chain X → Y → Z with P(x) = 0.4, P(y | x) = 0.7, P(y | ¬x) = 0.2, P(z | y) = 0.9, P(z | ¬y) = 0.3. Eliminate X: P(y) = 0.4·0.7 + 0.6·0.2 = 0.4. Eliminate Y: P(z) = 0.4·0.9 + 0.6·0.3 = 0.54. Query P(x | z) = P(x)·P(z | x)/P(z) with P(z | x) = 0.7·0.9 + 0.3·0.3 = 0.72: 0.4·0.72/0.54 = 0.533." },
      { t: "example", x: "Fork A → B, A → C with P(a) = 0.3, P(b | a) = 0.8, P(b | ¬a) = 0.2, P(c | a) = 0.6, P(c | ¬a) = 0.1. P(b) = 0.3·0.8 + 0.7·0.2 = 0.38; P(c) = 0.18 + 0.07 = 0.25. P(b, c) = 0.3·0.8·0.6 + 0.7·0.2·0.1 = 0.144 + 0.014 = 0.158 ≠ P(b)P(c) = 0.095 — B and C are dependent (common cause). P(a | b) = 0.24/0.38 = 0.632; P(a | b, c) = 0.144/0.158 = 0.911." }
    ]},
    { cue: "Approximate inference by sampling", items: [
      { t: "def", x: "PRIOR SAMPLING generates full assignments by sampling each variable from its CPT in topological order; the fraction of samples with a given property estimates its probability. REJECTION SAMPLING estimates P(X | e) by prior sampling and throwing away samples inconsistent with e — exact in the limit but wasteful: the acceptance rate is P(e), tiny for rare evidence. LIKELIHOOD WEIGHTING fixes evidence variables to their observed values and samples only the others, weighting each sample by w = Π over evidence nodes of P(eᵢ | parents(eᵢ)); the estimate is the weighted fraction. GIBBS SAMPLING (MCMC) starts from any assignment consistent with e and repeatedly resamples one non-evidence variable given its Markov blanket; the long-run fraction of states converges to the posterior." },
      { t: "example", x: "Chain X → Y → Z (tables above), evidence y = true, z = true. Likelihood weighting samples X from P(X); if X = true the weight is P(y | x)·P(z | y) = 0.7 × 0.9 = 0.63; if X = false the weight is 0.2 × 0.9 = 0.18. The estimate of P(x | y, z) is Σ weights of samples with X = true over Σ all weights; in the limit (0.4·0.63)/(0.4·0.63 + 0.6·0.18) = 0.252/0.36 = 0.7 — the exact posterior P(x | y) (Z adds nothing given Y). Rejection sampling with evidence of probability P(y, z) = 0.36 keeps only 36 % of its samples." },
      { t: "trap", x: "Likelihood weighting never rejects, but if evidence sits downstream of many sampled variables most weights are tiny and a few samples dominate; evidence upstream is used well. Gibbs needs a 'burn-in' and its samples are correlated. All sampling methods are consistent (converge with N → ∞) but their error shrinks only like 1/√N." }
    ]}
  ],

  summary: "BN: DAG + CPTs; joint = Π P(Xᵢ | Parents); boolean node with k parents: 2^k parameters vs 2ⁿ − 1 for the joint; node ⊥ non-descendants | parents. Chain and fork: ends independent given the middle; collider: ends independent until the middle (or a descendant) is observed — explaining away. Markov blanket = parents + children + children's parents. Exact: P(X | e) = α Σ_hidden P(X, e, hidden); enumeration O(2ⁿ); variable elimination sums out factors (order matters, prune irrelevant variables); polytrees linear, general NP-hard. Sampling: prior; rejection (acceptance P(e), wasteful); likelihood weighting (fix evidence, weight Π P(eᵢ | parents)); Gibbs (resample given Markov blanket); all consistent, error ~ 1/√N.",

  examples: [
    { q: "Network A → B, A → C with P(a) = 0.3, P(b | a) = 0.8, P(b | ¬a) = 0.2, P(c | a) = 0.6, P(c | ¬a) = 0.1. Compute P(c | b).",
      a: "P(b, c) = 0.3·0.8·0.6 + 0.7·0.2·0.1 = 0.158; P(b) = 0.38; P(c | b) = 0.158/0.38 = 0.416 (versus the prior P(c) = 0.25 — B raises C through their common cause)." },
    { q: "Five boolean variables V₁..V₅ with parent sets ∅, ∅, {V₁, V₂}, {V₃}, {V₃}. How many CPT parameters, versus the full joint?",
      a: "1 + 1 + 4 + 2 + 2 = 10 versus 2⁵ − 1 = 31." },
    { q: "Evidence e has probability 0.02. Rejection sampling draws 10,000 prior samples. How many are kept on average, and why is likelihood weighting preferable?",
      a: "About 200 are consistent with e (2 %); the other 9,800 are wasted. Likelihood weighting keeps all 10,000, clamping e and weighting each by P(e | parents), so no sample is discarded." }
  ],

  videos: [
    { title: "UC Berkeley CS188 — Bayes' Nets lectures (representation, independence/d-separation, inference, sampling)", url: "https://inst.eecs.berkeley.edu/~cs188/", note: "Four lectures that match this topic one-to-one." },
    { title: "NPTEL — Artificial Intelligence: Knowledge Representation and Reasoning (Khemani): probabilistic reasoning, Bayesian networks", url: "https://onlinecourses.nptel.ac.in/noc21_cs45/preview", note: "Factorisation and variable elimination worked out." },
    { title: "MIT OCW 6.034 — Lectures 21–22: Probabilistic Inference I & II (Winston)", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/", note: "Building a network from a joint; explaining away." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'reasoning under uncertainty: conditional independence representation, exact inference through variable elimination, approximate inference through sampling'." }
  ],

  flashcards: [
    { f: "Joint distribution of a Bayesian network", b: "Π P(Xᵢ | Parents(Xᵢ))" },
    { f: "Parameters of a boolean node with k boolean parents", b: "2^k" },
    { f: "Parameters of the full joint over n booleans", b: "2ⁿ − 1" },
    { f: "Local Markov property", b: "each node ⊥ its non-descendants given its parents" },
    { f: "Chain A → B → C and fork A ← B → C", b: "A ⊥ C given B (observing B blocks the path)" },
    { f: "Collider A → B ← C", b: "A ⊥ C a priori; dependent once B or a descendant of B is observed" },
    { f: "Explaining away", b: "with the effect observed, learning one cause lowers belief in the other" },
    { f: "Markov blanket", b: "parents, children and the children's other parents" },
    { f: "Query formula", b: "P(X | e) = α Σ_hidden P(X, e, hidden)" },
    { f: "Variable elimination idea", b: "multiply the factors mentioning a hidden variable, sum it out; order affects cost" },
    { f: "Exact inference complexity", b: "linear on polytrees; NP-hard in general" },
    { f: "Rejection sampling", b: "prior-sample, discard samples inconsistent with evidence; acceptance rate P(e)" },
    { f: "Likelihood weighting weight", b: "Π over evidence variables of P(eᵢ | parents(eᵢ)); evidence is clamped, not sampled" },
    { f: "Gibbs sampling step", b: "resample one non-evidence variable from P(X | Markov blanket)" },
    { f: "Sampling error rate", b: "shrinks like 1/√N; all methods consistent as N → ∞" }
  ],

  questions: [
    // ---------- Level 1 (6) ----------
    { id: "s7t05-L1-1", level: 1, type: "mcq", marks: 1, q: "A Bayesian network represents the joint distribution as", options: ["the sum of the CPTs", "the product of P(Xᵢ | Parents(Xᵢ)) over all nodes", "a single table over all variables", "the product of the marginals P(Xᵢ)"], answer: 1,
      why: "The chain-rule factorisation restricted to parents." },
    { id: "s7t05-L1-2", level: 1, type: "nat", marks: 1, q: "A boolean node has 3 boolean parents. Its CPT has ______ independent parameters.", answer: 8, tol: 0.001,
      why: "2³ parent configurations, one probability each." },
    { id: "s7t05-L1-3", level: 1, type: "mcq", marks: 1, q: "In the chain X → Y → Z, X and Z are", options: ["independent given Y", "dependent given Y", "always independent", "independent only if Y is unobserved"], answer: 0,
      why: "Observing the middle of a chain blocks the path." },
    { id: "s7t05-L1-4", level: 1, type: "mcq", marks: 1, q: "In the v-structure A → B ← C, A and C are", options: ["always independent", "always dependent", "dependent a priori but independent given B", "independent a priori but dependent given B"], answer: 3,
      why: "Observing the common effect couples the causes (explaining away)." },
    { id: "s7t05-L1-5", level: 1, type: "nat", marks: 1, q: "The full joint over 6 boolean variables needs ______ independent parameters.", answer: 63, tol: 0.001,
      why: "A joint over 6 booleans has 2⁶ = 64 entries that must sum to 1: 63 free parameters." },
    { id: "s7t05-L1-6", level: 1, type: "mcq", marks: 1, q: "Rejection sampling estimates P(X | e) by", options: ["resampling one variable at a time", "exact summation", "keeping only prior samples that agree with e", "weighting samples by P(e | parents)"], answer: 2,
      why: "Samples inconsistent with the evidence are discarded." },

    // ---------- Level 2 (7) ----------
    { id: "s7t05-L2-1", level: 2, type: "nat", marks: 1, q: "Network A → B, A → C with P(a) = 0.4, P(b | a) = 0.9, P(b | ¬a) = 0.3, P(c | a) = 0.5, P(c | ¬a) = 0.2. P(b) = ______.", answer: 0.54, tol: 0.001,
      why: "0.4·0.9 + 0.6·0.3 = 0.36 + 0.18." },
    { id: "s7t05-L2-2", level: 2, type: "nat", marks: 1, q: "Same network. P(a, b, c) = ______. (3 decimal places)", answer: 0.18, tol: 0.001,
      why: "0.4 × 0.9 × 0.5." },
    { id: "s7t05-L2-3", level: 2, type: "mcq", marks: 1, q: "Boolean variables with parent sets ∅, {V₁}, {V₁}, {V₂, V₃}, {V₄}. The total number of CPT parameters is", options: ["5", "31", "16", "11"], answer: 3,
      why: "1 + 2 + 2 + 4 + 2 = 11." },
    { id: "s7t05-L2-4", level: 2, type: "mcq", marks: 1, q: "The Markov blanket of a node consists of its", options: ["parents, children and children's other parents", "parents only", "all ancestors", "children only"], answer: 0,
      why: "Given these, the node is independent of everything else." },
    { id: "s7t05-L2-5", level: 2, type: "nat", marks: 1, q: "Chain X → Y → Z with P(x) = 0.6, P(y | x) = 0.8, P(y | ¬x) = 0.1. P(y) = ______.", answer: 0.52, tol: 0.001,
      why: "0.6·0.8 + 0.4·0.1 = 0.48 + 0.04." },
    { id: "s7t05-L2-6", level: 2, type: "mcq", marks: 1, q: "Likelihood weighting differs from rejection sampling in that it", options: ["requires an elimination order", "fixes the evidence variables and weights each sample instead of discarding", "is exact", "discards samples more aggressively"], answer: 1,
      why: "No sample is wasted." },
    { id: "s7t05-L2-7", level: 2, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Every node is independent of its non-descendants given its parents", "A Bayesian network may contain a directed cycle", "A missing edge asserts a conditional independence", "A network with more edges always needs fewer parameters"], answer: [0, 2],
      why: "Networks must be acyclic, and more parents mean larger tables." },

    // ---------- Level 3 (7) ----------
    { id: "s7t05-L3-1", level: 3, type: "nat", marks: 2, q: "Network A → B, A → C (P(a) = 0.4, P(b | a) = 0.9, P(b | ¬a) = 0.3, P(c | a) = 0.5, P(c | ¬a) = 0.2). P(a | b) = ______. (3 decimal places)", answer: 0.667, tol: 0.003,
      why: "P(a, b) = 0.4 × 0.9 = 0.36 and P(b) = 0.54, so P(a | b) = 0.36/0.54 = 0.667." },
    { id: "s7t05-L3-2", level: 3, type: "nat", marks: 2, q: "Same network. P(c | b) = ______. (3 decimal places)", answer: 0.4, tol: 0.003,
      why: "P(c | b) = P(b, c)/P(b): sum the two joint terms P(a, b, c) + P(¬a, b, c), then divide by P(b)." },
    { id: "s7t05-L3-3", level: 3, type: "nat", marks: 2, q: "Chain X → Y → Z with P(x) = 0.6, P(y | x) = 0.8, P(y | ¬x) = 0.1, P(z | y) = 0.7, P(z | ¬y) = 0.2. P(z) = ______. (2 decimal places)", answer: 0.46, tol: 0.005,
      why: "P(y) = 0.52; 0.52·0.7 + 0.48·0.2 = 0.364 + 0.096." },
    { id: "s7t05-L3-4", level: 3, type: "mcq", marks: 2, q: "Burglary → Alarm ← Earthquake with P(B) = 0.05, P(E) = 0.1, P(A | b, e) = 0.95, P(A | b, ¬e) = 0.9, P(A | ¬b, e) = 0.3, P(A | ¬b, ¬e) = 0.02. P(a) equals", options: ["0.05", "0.498", "0.091", "0.1"], answer: 2,
      why: "Sum P(b)·P(e)·P(a | b, e) over the four (b, e) combinations: 0.00475 + 0.0405 + 0.0285 + 0.0171 = 0.0909." },
    { id: "s7t05-L3-5", level: 3, type: "mcq", marks: 1, q: "Evidence e has P(e) = 0.01. Of 50,000 prior samples, rejection sampling keeps on average", options: ["about 500", "all 50,000", "about 5,000", "about 50"], answer: 0,
      why: "Acceptance rate P(e)." },
    { id: "s7t05-L3-6", level: 3, type: "nat", marks: 2, q: "Chain X → Y → Z (P(y | x) = 0.8, P(y | ¬x) = 0.1, P(z | y) = 0.7, P(z | ¬y) = 0.2). Likelihood weighting with evidence y = true, z = true draws a sample with X = true. Its weight is ______. (2 decimal places)", answer: 0.56, tol: 0.005,
      why: "The weight multiplies the evidence likelihoods given the sampled parents: P(y | x)·P(z | y) = 0.8 × 0.7." },
    { id: "s7t05-L3-7", level: 3, type: "msq", marks: 2, q: "In the network A → B, A → C, which statements are TRUE?", options: ["B and C are not guaranteed to be independent a priori", "B and C are independent given A", "A and B are independent", "A is the common cause of B and C"], answer: [0, 1, 3],
      why: "The fork makes B and C dependent in general (independent only once A is known); A is a parent of B, so A and B are dependent." },

    // ---------- Level 4 (7) ----------
    { id: "s7t05-L4-1", level: 4, type: "nat", marks: 2, q: "Burglary → Alarm ← Earthquake (P(B) = 0.05, P(E) = 0.1, P(A | b, e) = 0.95, P(A | b, ¬e) = 0.9, P(A | ¬b, e) = 0.3, P(A | ¬b, ¬e) = 0.02). P(b | a) = ______. (3 decimal places)", answer: 0.498, tol: 0.003,
      why: "P(b, a) = 0.05(0.1·0.95 + 0.9·0.9) = 0.04525; P(a) = 0.0909; 0.04525/0.0909 = 0.498." },
    { id: "s7t05-L4-2", level: 4, type: "nat", marks: 2, q: "Same network. P(b | a, e) = ______. (3 decimal places)", answer: 0.143, tol: 0.003,
      why: "P(b | a, e) = P(b, e, a)/(P(b, e, a) + P(¬b, e, a)): compute the two joint terms and divide — explaining away pulls it far below P(b | a)." },
    { id: "s7t05-L4-3", level: 4, type: "mcq", marks: 2, q: "Chain X → Y → Z (P(x) = 0.6, P(y | x) = 0.8, P(y | ¬x) = 0.1, P(z | y) = 0.7, P(z | ¬y) = 0.2). P(x | z) is", options: ["0.46", "0.60", "0.783", "0.56"], answer: 2,
      why: "P(z | x) = 0.8·0.7 + 0.2·0.2 = 0.60; P(x | z) = 0.6 × 0.60/0.46 = 0.783." },
    { id: "s7t05-L4-4", level: 4, type: "mcq", marks: 2, q: "In variable elimination for P(X | e), a hidden variable that is not an ancestor of X or of any evidence variable", options: ["must be eliminated first", "can be removed before inference without changing the answer", "must be eliminated last", "makes the query intractable"], answer: 1,
      why: "It sums to 1 and contributes nothing." },
    { id: "s7t05-L4-5", level: 4, type: "nat", marks: 2, q: "Chain X → Y → Z with evidence y = true, z = true. Likelihood weighting gives weight 0.56 to samples with X = true and 0.07 to samples with X = false; X is sampled from P(x) = 0.6. In the limit, the estimate of P(x | y, z) is ______. (2 decimal places)", answer: 0.92, tol: 0.005,
      why: "(0.6·0.56)/(0.6·0.56 + 0.4·0.07) = 0.336/0.364 = 0.923." },
    { id: "s7t05-L4-6", level: 4, type: "mcq", marks: 2, q: "Gibbs sampling resamples a non-evidence variable X from", options: ["the prior P(X)", "P(X | parents of X) only", "P(X | all evidence) computed exactly", "P(X | Markov blanket of X)"], answer: 3,
      why: "The Markov blanket makes X independent of the rest." },
    { id: "s7t05-L4-7", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Exact inference in general Bayesian networks is NP-hard", "On a polytree, variable elimination runs in time linear in the network size", "The elimination order never affects the cost", "Likelihood weighting performs poorly when evidence is far downstream of the sampled variables"], answer: [0, 1, 3],
      why: "A bad order can create huge intermediate factors." },

    // ---------- Level 5 boss (8) ----------
    { id: "s7t05-L5-1", level: 5, type: "nat", marks: 1, q: "A network has 4 boolean nodes with parent counts 0, 0, 2, 3. Its total number of CPT parameters is ______.", answer: 14, tol: 0.001,
      why: "Boolean nodes with 0, 0, 2, 3 parents need 2⁰ + 2⁰ + 2² + 2³ = 1 + 1 + 4 + 8 = 14 parameters." },
    { id: "s7t05-L5-2", level: 5, type: "mcq", marks: 1, q: "In the fork A ← B → C, observing B makes A and C", options: ["deterministic", "independent", "identical", "dependent"], answer: 1,
      why: "The common cause screens them off." },
    { id: "s7t05-L5-3", level: 5, type: "nat", marks: 2, q: "Network A → B, A → C (P(a) = 0.4, P(b | a) = 0.9, P(b | ¬a) = 0.3, P(c | a) = 0.5, P(c | ¬a) = 0.2). P(a | b, c) = ______. (3 decimal places)", answer: 0.833, tol: 0.003,
      why: "P(a, b, c) = 0.18 and P(¬a, b, c) = 0.6 × 0.3 × 0.2 = 0.036, so P(b, c) = 0.216 and P(a | b, c) = 0.18/0.216 = 0.833." },
    { id: "s7t05-L5-4", level: 5, type: "mcq", marks: 2, q: "Network: Cloudy → Sprinkler, Cloudy → Rain, Sprinkler → WetGrass ← Rain. Which pair is INDEPENDENT given Cloudy?", options: ["Rain and WetGrass", "Cloudy and Sprinkler", "Sprinkler and WetGrass", "Sprinkler and Rain"], answer: 3,
      why: "Cloudy is the common cause of Sprinkler and Rain; conditioning on it blocks the fork. The other pairs are joined by a direct edge, which no conditioning can block." },
    { id: "s7t05-L5-5", level: 5, type: "nat", marks: 2, q: "Same network with P(C) = 0.5, P(S | ¬c) = 0.5, P(R | ¬c) = 0.2, P(W | s, ¬r) = 0.9. The joint probability P(¬c, s, ¬r, w) = ______. (3 decimal places)", answer: 0.18, tol: 0.002,
      why: "0.5 × 0.5 × (1 − 0.2) × 0.9 = 0.18." },
    { id: "s7t05-L5-6", level: 5, type: "mcq", marks: 2, q: "Burglary → Alarm ← Earthquake (P(B) = 0.05, P(E) = 0.1, P(A | b, e) = 0.95, P(A | b, ¬e) = 0.9, P(A | ¬b, e) = 0.3, P(A | ¬b, ¬e) = 0.02). P(e | a) equals", options: ["0.1", "0.091", "0.366", "0.498"], answer: 2,
      why: "P(e, a) = 0.1(0.05·0.95 + 0.95·0.3) = 0.03325; P(a) = 0.0909; 0.03325/0.0909 = 0.366." },
    { id: "s7t05-L5-7", level: 5, type: "nat", marks: 2, q: "Rejection sampling with evidence of probability 0.05 needs, on average, ______ prior samples to obtain 400 accepted ones.", answer: 8000, tol: 0.001,
      why: "Each prior sample is accepted with probability 0.05, so 400 accepted samples need 400/0.05 = 8,000 draws." },
    { id: "s7t05-L5-8", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Prior sampling generates variables in topological order", "Likelihood-weighting weights multiply P(eᵢ | parents) over evidence nodes only", "Gibbs sampling can start from any assignment consistent with the evidence", "Rejection sampling's estimate is biased even as N → ∞"], answer: [0, 1, 2],
      why: "Rejection sampling is consistent — unbiased in the limit, merely inefficient." }
  ]
};

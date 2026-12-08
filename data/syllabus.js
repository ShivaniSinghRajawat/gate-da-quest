// GATE DA 2027 route. Order = the sequence the game enforces.
// Section marks are approximate shares of the 85 core marks seen in the 2024-2026 DA papers; GA is a fixed 15 marks.
// `hours` is the planned learn + practice time per topic at ~3 h/day.
window.GATE_SYLLABUS = {
  examDateDefault: "2027-02-06",      // earliest GATE 2027 day; set your actual DA slot in Settings once the admit card is out
  learnDeadlineDefault: "2027-01-15",  // everything after this is revision + mocks
  sections: [
    { id: "s1", name: "Probability and Statistics", marks: "~12-15", color: "#e8b86d",
      topics: [
        { id: "s1t01", name: "Counting: permutations and combinations", hours: 3 },
        { id: "s1t02", name: "Probability axioms, sample space, events, independence, mutual exclusivity", hours: 3 },
        { id: "s1t03", name: "Conditional, joint and marginal probability; Bayes theorem", hours: 3 },
        { id: "s1t04", name: "Random variables, PMF, expectation and variance, conditional expectation", hours: 3.5 },
        { id: "s1t05", name: "Descriptive statistics: mean, median, mode, SD, covariance, correlation", hours: 2.5 },
        { id: "s1t06", name: "Discrete distributions: uniform, Bernoulli, binomial, Poisson", hours: 3 },
        { id: "s1t07", name: "Continuous RVs: PDF, CDF, uniform, exponential, conditional PDF", hours: 3 },
        { id: "s1t08", name: "Normal, standard normal, t and chi-squared distributions", hours: 3 },
        { id: "s1t09", name: "Central limit theorem and confidence intervals", hours: 2.5 },
        { id: "s1t10", name: "Hypothesis testing: z-test, t-test, chi-squared test", hours: 3 }
      ] },
    { id: "s2", name: "Linear Algebra", marks: "~10-12", color: "#8fb8de",
      topics: [
        { id: "s2t01", name: "Vector spaces, subspaces, linear independence, basis, dimension", hours: 3 },
        { id: "s2t02", name: "Matrices: determinant, orthogonal, idempotent, projection and partitioned matrices", hours: 3 },
        { id: "s2t03", name: "Systems of equations, Gaussian elimination, rank, nullity, LU decomposition", hours: 3.5 },
        { id: "s2t04", name: "Eigenvalues, eigenvectors, quadratic forms", hours: 3.5 },
        { id: "s2t05", name: "Projections and singular value decomposition", hours: 3 }
      ] },
    { id: "s3", name: "Calculus and Optimization", marks: "~6-8", color: "#b7a4de",
      topics: [
        { id: "s3t01", name: "Limits, continuity and differentiability", hours: 2.5 },
        { id: "s3t02", name: "Taylor series", hours: 2 },
        { id: "s3t03", name: "Maxima, minima and single-variable optimization", hours: 2.5 }
      ] },
    { id: "s4", name: "Programming, Data Structures and Algorithms", marks: "~10-12", color: "#7bc47f",
      topics: [
        { id: "s4t01", name: "Python: semantics, output prediction, mutability, comprehensions", hours: 3 },
        { id: "s4t02", name: "Stacks, queues, linked lists", hours: 2.5 },
        { id: "s4t03", name: "Trees and hash tables", hours: 3 },
        { id: "s4t04", name: "Linear and binary search; selection, bubble, insertion sort", hours: 2.5 },
        { id: "s4t05", name: "Divide and conquer: mergesort, quicksort, recurrences", hours: 3 },
        { id: "s4t06", name: "Graph theory basics, BFS/DFS traversals, shortest paths", hours: 3.5 }
      ] },
    { id: "s5", name: "Database Management and Warehousing", marks: "~7-9", color: "#de9f8f",
      topics: [
        { id: "s5t01", name: "ER model, relational model, relational algebra, tuple calculus", hours: 3 },
        { id: "s5t02", name: "SQL and integrity constraints", hours: 3 },
        { id: "s5t03", name: "Functional dependencies and normal forms", hours: 3 },
        { id: "s5t04", name: "File organization and indexing", hours: 2 },
        { id: "s5t05", name: "Data transformation: normalization, discretization, sampling, compression", hours: 2 },
        { id: "s5t06", name: "Data warehousing: multidimensional schemas, concept hierarchies, measures", hours: 2 }
      ] },
    { id: "s6", name: "Machine Learning", marks: "~18-22", color: "#f0d78c",
      topics: [
        { id: "s6t01", name: "Simple, multiple and ridge linear regression", hours: 3.5 },
        { id: "s6t02", name: "Logistic regression, k-nearest neighbour, naive Bayes", hours: 3.5 },
        { id: "s6t03", name: "Linear discriminant analysis and support vector machines", hours: 3.5 },
        { id: "s6t04", name: "Decision trees", hours: 2.5 },
        { id: "s6t05", name: "Bias-variance trade-off and cross-validation (LOO, k-fold)", hours: 2.5 },
        { id: "s6t06", name: "Multi-layer perceptron and feed-forward neural networks", hours: 3 },
        { id: "s6t07", name: "Clustering: k-means, k-medoids, hierarchical (single/complete linkage)", hours: 3 },
        { id: "s6t08", name: "Dimensionality reduction and PCA", hours: 2.5 }
      ] },
    { id: "s7", name: "Artificial Intelligence", marks: "~8-10", color: "#9fd6d2",
      topics: [
        { id: "s7t01", name: "Uninformed search: BFS, DFS, UCS, iterative deepening", hours: 2.5 },
        { id: "s7t02", name: "Informed search: heuristics, greedy, A*, admissibility", hours: 2.5 },
        { id: "s7t03", name: "Adversarial search: minimax, alpha-beta pruning", hours: 2 },
        { id: "s7t04", name: "Propositional and predicate logic", hours: 3 },
        { id: "s7t05", name: "Reasoning under uncertainty: Bayesian networks, variable elimination, sampling", hours: 3.5 }
      ] },
    { id: "s8", name: "General Aptitude (15 marks, fixed)", marks: "15", color: "#cfcfcf",
      topics: [
        { id: "s8t01", name: "Verbal aptitude: grammar, vocabulary, reading comprehension", hours: 2 },
        { id: "s8t02", name: "Quantitative aptitude: ratios, percentages, time-work, number systems", hours: 3 },
        { id: "s8t03", name: "Analytical and spatial aptitude: puzzles, data interpretation, figures", hours: 2 }
      ] }
  ]
};

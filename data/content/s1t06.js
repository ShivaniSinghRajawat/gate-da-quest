// Topic pack: s1t06 Discrete distributions: uniform, Bernoulli, binomial, Poisson (+ geometric, which GATE also uses)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s1t06"] = {
  id: "s1t06",
  title: "Discrete distributions: uniform, Bernoulli, binomial, Poisson",
  whyItMatters: "Binomial and Poisson computations are near-guaranteed 1- or 2-mark questions, and the naive Bayes classifier, A/B tests and count models all sit on them. Knowing mean and variance by heart saves two minutes per question.",

  surveyQuestions: [
    "What are the mean and variance of each of: discrete uniform, Bernoulli, binomial, Poisson, geometric?",
    "When is a binomial well approximated by a Poisson, and with what parameter?",
    "Why do independent Poissons add, and how do independent binomials add?",
    "How do I find the most likely value (mode) of a binomial without computing every term?",
    "What does 'memoryless' mean for the geometric distribution?"
  ],

  mindmap: {
    label: "Discrete distributions",
    children: [
      { label: "Discrete uniform {1..n}", children: [
        { label: "P(X=k) = 1/n" },
        { label: "mean (n+1)/2, var (n²−1)/12" }
      ]},
      { label: "Bernoulli(p)", children: [
        { label: "X ∈ {0,1}, P(1) = p" },
        { label: "mean p, var p(1−p)" },
        { label: "indicator of an event" }
      ]},
      { label: "Binomial(n, p)", children: [
        { label: "P(X=k) = C(n,k) p^k (1−p)^(n−k)" },
        { label: "mean np, var np(1−p)" },
        { label: "sum of n iid Bernoulli(p)" },
        { label: "mode ⌊(n+1)p⌋" },
        { label: "Bin(n,p)+Bin(m,p) = Bin(n+m,p)" },
        { label: "symmetric iff p = 0.5" }
      ]},
      { label: "Poisson(λ)", children: [
        { label: "P(X=k) = e^(−λ) λ^k / k!" },
        { label: "mean = var = λ" },
        { label: "P(X=0) = e^(−λ)" },
        { label: "Poi(λ1)+Poi(λ2) = Poi(λ1+λ2)" },
        { label: "rate × time: λ scales with interval" },
        { label: "≈ Bin(n,p) when n large, p small, λ = np" }
      ]},
      { label: "Geometric(p) (trials to 1st success)", children: [
        { label: "P(X=k) = (1−p)^(k−1) p" },
        { label: "mean 1/p, var (1−p)/p²" },
        { label: "P(X>k) = (1−p)^k; memoryless" }
      ]},
      { label: "Useful constants", children: [
        { label: "e^−1 ≈ 0.368, e^−2 ≈ 0.135, e^−3 ≈ 0.050" },
        { label: "e^−0.5 ≈ 0.607, e^−4 ≈ 0.018" }
      ]}
    ]
  },

  notes: [
    { cue: "Uniform & Bernoulli", items: [
      { t: "def", x: "Discrete uniform on {1, …, n}: every value has probability 1/n; mean (n+1)/2, variance (n²−1)/12 (a fair die: 3.5 and 35/12)." },
      { t: "def", x: "Bernoulli(p): a single trial, X = 1 with probability p. Mean p, variance p(1−p), maximised at p = 0.5. It is exactly the indicator variable of the previous topic." }
    ]},
    { cue: "Binomial", items: [
      { t: "formula", x: "X ~ Bin(n, p) counts successes in n independent trials with the same p: P(X = k) = C(n,k) p^k (1−p)^(n−k), k = 0..n. Mean np, variance np(1−p) (sum of n independent Bernoullis)." },
      { t: "formula", x: "Mode = ⌊(n+1)p⌋ (if (n+1)p is an integer, both (n+1)p − 1 and (n+1)p are modes). Independent binomials with the SAME p add: Bin(n,p) + Bin(m,p) ~ Bin(n+m, p)." },
      { t: "example", x: "Bin(5, 0.5): P(X = 2) = 10/32 = 0.3125. Bin(4, 0.5): P(X ≥ 1) = 1 − 1/16 = 0.9375. Bin(3, 0.2): P(X = 1) = 3(0.2)(0.8)² = 0.384." },
      { t: "trap", x: "Given mean and variance you can recover p and n: p = 1 − var/mean, n = mean/p. Mean 6, var 4.2 ⇒ p = 0.3, n = 20." },
      { t: "trap", x: "Bin(n, 0.5) is symmetric: P(X = k) = P(X = n − k). For p ≠ 0.5 it is skewed; do not assume symmetry." }
    ]},
    { cue: "Poisson", items: [
      { t: "formula", x: "X ~ Poisson(λ): P(X = k) = e^(−λ) λ^k / k!, k = 0, 1, 2, …; mean = variance = λ. P(X = 0) = e^(−λ) is the most asked single value." },
      { t: "formula", x: "Rates scale with time: 3 calls/hour ⇒ λ = 1 for 20 minutes, λ = 6 for two hours. Independent Poissons add: Poi(λ₁) + Poi(λ₂) ~ Poi(λ₁ + λ₂). Given the total, each count is binomial: X | X+Y = n ~ Bin(n, λ₁/(λ₁+λ₂))." },
      { t: "formula", x: "Poisson approximation: Bin(n, p) ≈ Poisson(np) when n is large and p small (rule of thumb n ≥ 20, p ≤ 0.05). 200 items at 1% defect ⇒ P(0 defects) ≈ e^(−2) ≈ 0.135 (exact 0.99^200 = 0.134)." },
      { t: "example", x: "P(X = 2) = P(X = 3) for a Poisson ⇒ λ²/2 = λ³/6 ⇒ λ = 3. Generally P(X=k)/P(X=k−1) = λ/k, so the pmf rises while k < λ and falls after." },
      { t: "trap", x: "'At least 2' = 1 − P(0) − P(1) = 1 − e^(−λ)(1 + λ). Writing 1 − P(1) alone is the usual slip." }
    ]},
    { cue: "Geometric", items: [
      { t: "formula", x: "X = number of trials up to and including the first success: P(X = k) = (1−p)^(k−1) p, mean 1/p, variance (1−p)/p², P(X > k) = (1−p)^k." },
      { t: "def", x: "Memoryless: P(X > s + t | X > s) = P(X > t). Having waited s trials gives no information about the remaining wait. The geometric is the only memoryless discrete distribution (the exponential is its continuous twin)." },
      { t: "example", x: "Fair coin until first head: P(first head on toss 3) = (1/2)²(1/2) = 1/8; expected tosses 2." }
    ]},
    { cue: "Choosing the model", items: [
      { t: "def", x: "Fixed number of trials, count successes → binomial. Count of events in a continuous interval of time/space at a steady rate → Poisson. Trials until the first success → geometric. One trial → Bernoulli. Equally likely integers → uniform." },
      { t: "trap", x: "Sampling WITHOUT replacement from a small population is hypergeometric, not binomial; but the expected count is still n·(fraction), as linearity guarantees." }
    ]}
  ],

  summary: "Uniform{1..n}: mean (n+1)/2, var (n²−1)/12. Bernoulli(p): p, p(1−p). Binomial(n,p): C(n,k)p^k(1−p)^(n−k), mean np, var np(1−p), mode ⌊(n+1)p⌋, same-p binomials add, symmetric only at p = 0.5. Poisson(λ): e^−λ λ^k/k!, mean = var = λ, P(0) = e^−λ, rates scale with the interval, independent Poissons add, and Bin(n,p) ≈ Poisson(np) for large n small p. Geometric(p): (1−p)^(k−1)p, mean 1/p, var (1−p)/p², memoryless. 'At least one' is always 1 − P(0).",

  examples: [
    { q: "Calls arrive at a help desk at 3 per hour (Poisson). Find P(exactly 2 calls in an hour) and P(at least one call in a 20-minute window).",
      a: "Hourly λ = 3: P(2) = e^(−3)·9/2 = 0.0498 × 4.5 ≈ 0.224. For 20 minutes λ = 1: P(≥1) = 1 − e^(−1) ≈ 0.632." },
    { q: "A binomial variable has mean 6 and variance 4.2. Find n and p.",
      a: "np(1−p)/np = 1 − p = 4.2/6 = 0.7 ⇒ p = 0.3; n = 6/0.3 = 20." },
    { q: "X ~ Poisson(1) and Y ~ Poisson(2) are independent. Find P(X + Y = 1) and P(X = 1 | X + Y = 2).",
      a: "X + Y ~ Poisson(3): P(1) = 3e^(−3) ≈ 0.149. Conditioned on the total, X ~ Bin(2, 1/3): P(X = 1) = 2(1/3)(2/3) = 4/9 ≈ 0.444." }
  ],

  videos: [
    { title: "Harvard Stat 110, Lectures 8–11 (Blitzstein): binomial, Poisson, geometric, Poisson approximation", url: "https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo", note: "Lecture 11 is the Poisson lecture; Lecture 10 covers expectation of the geometric and binomial." },
    { title: "NPTEL (IIT Madras) Introduction to Probability and Statistics — week 4: binomial and Poisson distributions", url: "https://onlinecourses.nptel.ac.in/noc21_ma01/preview", note: "Engineering-flavoured examples." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official syllabus-line → lecture index." }
  ],

  flashcards: [
    { f: "Bernoulli(p): mean, variance", b: "p and p(1 − p)" },
    { f: "Binomial(n,p) pmf", b: "C(n,k) p^k (1−p)^(n−k)" },
    { f: "Binomial(n,p): mean, variance", b: "np and np(1 − p)" },
    { f: "Mode of Bin(n,p)", b: "⌊(n+1)p⌋" },
    { f: "Recover p, n from binomial mean m and variance v", b: "p = 1 − v/m, n = m/p" },
    { f: "Bin(n,p) + Bin(m,p), independent", b: "Bin(n+m, p) (same p only)" },
    { f: "Poisson(λ) pmf", b: "e^(−λ) λ^k / k!" },
    { f: "Poisson: mean, variance, P(X=0)", b: "λ, λ, e^(−λ)" },
    { f: "Poi(λ₁) + Poi(λ₂), independent", b: "Poi(λ₁ + λ₂)" },
    { f: "Bin(n,p) ≈ Poisson when…", b: "n large, p small; λ = np" },
    { f: "P(X ≥ 2) for Poisson(λ)", b: "1 − e^(−λ)(1 + λ)" },
    { f: "Geometric(p): pmf, mean, variance", b: "(1−p)^(k−1)p; 1/p; (1−p)/p²" },
    { f: "Memoryless property", b: "P(X > s+t | X > s) = P(X > t) — geometric (discrete), exponential (continuous)" },
    { f: "Discrete uniform {1..n}: mean, variance", b: "(n+1)/2 and (n²−1)/12" },
    { f: "e^−1, e^−2, e^−3, e^−0.5", b: "0.368, 0.135, 0.050, 0.607" },
    { f: "X | X+Y = n for independent Poissons λ₁, λ₂", b: "Bin(n, λ₁/(λ₁+λ₂))" }
  ],

  questions: [
    // ---------- Level 1 ----------
    { id: "s1t06-L1-1", level: 1, type: "mcq", marks: 1, q: "The variance of a Bernoulli(p) random variable is", options: ["p", "p(1 − p)", "p²", "1 − p"], answer: 1,
      why: "E[X²] = E[X] = p, so Var = p − p² = p(1−p)." },
    { id: "s1t06-L1-2", level: 1, type: "nat", marks: 1, q: "X ~ Binomial(10, 0.3). E[X] = ______.", answer: 3, tol: 0.001,
      why: "np = 10 × 0.3 = 3." },
    { id: "s1t06-L1-3", level: 1, type: "mcq", marks: 1, q: "A Poisson(λ) random variable has mean λ and variance", options: ["λ²", "√λ", "λ", "λ(1 − λ)"], answer: 2,
      why: "Mean and variance of a Poisson are both λ." },
    { id: "s1t06-L1-4", level: 1, type: "mcq", marks: 1, q: "X is uniform on {1, 2, 3, 4, 5, 6}. P(X = 3) equals", options: ["1/3", "1/6", "1/2", "1/36"], answer: 1,
      why: "Each of the 6 values has probability 1/6." },
    { id: "s1t06-L1-5", level: 1, type: "nat", marks: 1, q: "X ~ Binomial(10, 0.3). Var(X) = ______.", answer: 2.1, tol: 0.002,
      why: "np(1−p) = 10 × 0.3 × 0.7 = 2.1." },
    { id: "s1t06-L1-6", level: 1, type: "mcq", marks: 1, q: "The number of successes in n independent trials, each with success probability p, follows a", options: ["Poisson distribution", "binomial distribution", "geometric distribution", "uniform distribution"], answer: 1,
      why: "Fixed n, independent trials, constant p: that is the binomial setting." },

    // ---------- Level 2 ----------
    { id: "s1t06-L2-1", level: 2, type: "nat", marks: 1, q: "X ~ Binomial(5, 0.5). P(X = 1) = ______. (4 decimal places)", answer: 0.1563, tol: 0.001,
      why: "C(5,1)/2⁵ = 5/32 = 0.15625." },
    { id: "s1t06-L2-2", level: 2, type: "mcq", marks: 1, q: "X ~ Poisson(2). P(X = 0) is closest to", options: ["0.135", "0.271", "0.5", "0.865"], answer: 0,
      why: "e^(−2) ≈ 0.135." },
    { id: "s1t06-L2-3", level: 2, type: "nat", marks: 1, q: "X ~ Poisson(2). P(X = 1) = ______. (3 decimal places)", answer: 0.271, tol: 0.003,
      why: "2e^(−2) ≈ 2 × 0.1353 = 0.271." },
    { id: "s1t06-L2-4", level: 2, type: "mcq", marks: 1, q: "X ~ Bin(n, p) and Y ~ Bin(m, p) are independent. X + Y follows", options: ["Bin(n + m, p)", "Bin(nm, p)", "Bin(n + m, 2p)", "Poisson((n+m)p)"], answer: 0,
      why: "X + Y counts successes over n + m independent trials with the same p." },
    { id: "s1t06-L2-5", level: 2, type: "nat", marks: 1, q: "X ~ Binomial(3, 0.5). P(X ≥ 1) = ______. (3 decimal places)", answer: 0.875, tol: 0.001,
      why: "1 − P(X = 0) = 1 − (1/2)³ = 7/8." },
    { id: "s1t06-L2-6", level: 2, type: "mcq", marks: 1, q: "The mode (most probable value) of Binomial(10, 0.3) is", options: ["2", "3", "4", "3.3"], answer: 1,
      why: "⌊(n+1)p⌋ = ⌊3.3⌋ = 3. (The mean 3 happens to coincide here.)" },
    { id: "s1t06-L2-7", level: 2, type: "msq", marks: 2, q: "For a Poisson(λ) variable, which statements are TRUE?", options: ["Mean equals variance", "The sum of independent Poisson(λ₁) and Poisson(λ₂) is Poisson(λ₁ + λ₂)", "P(X = k) is decreasing in k for every λ", "It approximates Bin(n, p) well when n is large and p is close to 0.5"], answer: [0, 1],
      why: "The pmf rises until k ≈ λ and falls after, so 'decreasing in k' fails for λ > 1. The Poisson approximation needs p SMALL (λ = np moderate); for p near 0.5 the normal approximation is the right one." },

    // ---------- Level 3 ----------
    { id: "s1t06-L3-1", level: 3, type: "nat", marks: 2, q: "Calls arrive at a rate of 2 per hour (Poisson). P(exactly 3 calls in one hour) = ______. (3 decimal places)", answer: 0.18, tol: 0.004,
      why: "e^(−2) × 2³/3! = 0.1353 × 8/6 ≈ 0.180." },
    { id: "s1t06-L3-2", level: 3, type: "nat", marks: 2, q: "Same rate of 2 calls per hour. P(at least one call in a 45-minute window) = ______. (3 decimal places)", answer: 0.777, tol: 0.003,
      why: "λ for 45 minutes = 1.5; 1 − e^(−1.5) = 1 − 0.2231 ≈ 0.777." },
    { id: "s1t06-L3-3", level: 3, type: "mcq", marks: 1, q: "X ~ Binomial(4, 0.3). P(X = 1) equals", options: ["0.343", "0.412", "0.265", "0.300"], answer: 1,
      why: "4 × 0.3 × 0.7³ = 1.2 × 0.343 = 0.4116." },
    { id: "s1t06-L3-4", level: 3, type: "nat", marks: 2, q: "A binomial random variable has mean 12 and variance 3. The number of trials n = ______.", answer: 16, tol: 0.001,
      why: "1 − p = 3/12 = 0.25 ⇒ p = 0.75; n = 12/0.75 = 16." },
    { id: "s1t06-L3-5", level: 3, type: "mcq", marks: 2, q: "For a Poisson(λ) variable, P(X = 1) = P(X = 2). Then λ equals", options: ["1", "2", "4", "0.5"], answer: 1,
      why: "λ = λ²/2 ⇒ λ = 2. In general P(X=k)/P(X=k−1) = λ/k." },
    { id: "s1t06-L3-6", level: 3, type: "nat", marks: 1, q: "Independent trials succeed with probability 0.3. P(the first success occurs on the 2nd trial) = ______.", answer: 0.21, tol: 0.001,
      why: "Geometric: (1 − 0.3)(0.3) = 0.21." },
    { id: "s1t06-L3-7", level: 3, type: "msq", marks: 2, q: "X ~ Binomial(n, 0.5). Which are TRUE?", options: ["The pmf is symmetric about n/2", "E[X] = n/2", "Var(X) = n/2", "P(X = k) = P(X = n − k)"], answer: [0, 1, 3],
      why: "Var = n(0.5)(0.5) = n/4, not n/2. Symmetry follows from C(n,k) = C(n,n−k) with p = 1−p." },

    // ---------- Level 4 ----------
    { id: "s1t06-L4-1", level: 4, type: "nat", marks: 2, q: "A test has 5 multiple-choice questions with 4 options each. A student guesses every answer. P(at least 4 correct) = ______. (4 decimal places)", answer: 0.0156, tol: 0.0005,
      why: "Bin(5, 0.25): 5(0.25)⁴(0.75) + (0.25)⁵ = 0.01465 + 0.00098 = 0.015625." },
    { id: "s1t06-L4-2", level: 4, type: "mcq", marks: 2, q: "Items are defective independently with probability 0.01. In a batch of 300, the probability of NO defective item is closest to", options: ["0.135", "0.050", "0.368", "0.030"], answer: 1,
      why: "Poisson approximation with λ = 3: e^(−3) ≈ 0.0498 (exact 0.99^300 ≈ 0.049)." },
    { id: "s1t06-L4-3", level: 4, type: "nat", marks: 2, q: "X ~ Poisson(4). P(X ≤ 1) = ______. (3 decimal places)", answer: 0.092, tol: 0.003,
      why: "e^(−4)(1 + 4) = 5 × 0.0183 ≈ 0.092." },
    { id: "s1t06-L4-4", level: 4, type: "nat", marks: 2, q: "X ~ Binomial(2, p) with P(X = 0) = 0.36. P(X = 2) = ______.", answer: 0.16, tol: 0.002,
      why: "(1−p)² = 0.36 ⇒ p = 0.4; P(X = 2) = 0.4² = 0.16." },
    { id: "s1t06-L4-5", level: 4, type: "mcq", marks: 1, q: "The sum of n independent Bernoulli(p) random variables is", options: ["Poisson(np)", "Binomial(n, p)", "Geometric(p)", "Bernoulli(np)"], answer: 1,
      why: "That is the definition of the binomial; Poisson(np) is only an approximation for small p." },
    { id: "s1t06-L4-6", level: 4, type: "nat", marks: 2, q: "Typos per page follow Poisson with mean 0.5. P(a page has at least 2 typos) = ______. (3 decimal places)", answer: 0.09, tol: 0.003,
      why: "1 − e^(−0.5)(1 + 0.5) = 1 − 0.6065 × 1.5 = 1 − 0.910 = 0.090." },
    { id: "s1t06-L4-7", level: 4, type: "msq", marks: 2, q: "X ~ Geometric(p) counts trials up to and including the first success. Which are TRUE?", options: ["E[X] = 1/p", "X is memoryless", "Var(X) = 1/p²", "P(X > k) = (1 − p)^k"], answer: [0, 1, 3],
      why: "Var(X) = (1 − p)/p², not 1/p². The others are the standard geometric facts." },

    // ---------- Level 5 boss ----------
    { id: "s1t06-L5-1", level: 5, type: "mcq", marks: 1, q: "Binomial(100, 0.02) is best approximated by", options: ["Poisson(2)", "Normal with mean 2 and variance 0.02", "Poisson(0.02)", "Uniform on {0, …, 100}"], answer: 0,
      why: "Large n, small p: Poisson with λ = np = 2. (Normal approximation needs np and n(1−p) both large; np = 2 is too small.)" },
    { id: "s1t06-L5-2", level: 5, type: "nat", marks: 1, q: "X ~ Poisson(λ) with P(X = 0) = 0.0498. λ = ______.", answer: 3, tol: 0.05,
      why: "e^(−λ) = 0.0498 ⇒ λ = 3." },
    { id: "s1t06-L5-3", level: 5, type: "nat", marks: 2, q: "A machine produces defective items with probability 0.1, independently. In 6 items, P(exactly 1 defective) = ______. (3 decimal places)", answer: 0.354, tol: 0.004,
      why: "6 × 0.1 × 0.9⁵ = 0.6 × 0.59049 ≈ 0.354." },
    { id: "s1t06-L5-4", level: 5, type: "mcq", marks: 2, q: "A fair die is rolled 12 times; X is the number of sixes. Var(X) equals", options: ["2", "5/3", "10/3", "5/36"], answer: 1,
      why: "np(1−p) = 12 × (1/6)(5/6) = 60/36 = 5/3." },
    { id: "s1t06-L5-5", level: 5, type: "nat", marks: 2, q: "X ~ Poisson(2) and Y ~ Poisson(1) are independent. P(X + Y ≤ 1) = ______. (3 decimal places)", answer: 0.199, tol: 0.004,
      why: "X + Y ~ Poisson(3): e^(−3)(1 + 3) = 4 × 0.0498 ≈ 0.199." },
    { id: "s1t06-L5-6", level: 5, type: "mcq", marks: 1, q: "For fixed n, the variance of Binomial(n, p) is largest when p equals", options: ["0.5", "1", "0", "it depends on n"], answer: 0,
      why: "p(1−p) is maximised at p = 0.5 for any n." },
    { id: "s1t06-L5-7", level: 5, type: "nat", marks: 2, q: "X ~ Poisson(1) and Y ~ Poisson(2) are independent. P(X = 2 | X + Y = 3) = ______. (3 decimal places)", answer: 0.222, tol: 0.004,
      why: "Given the total 3, X ~ Bin(3, 1/3): C(3,2)(1/3)²(2/3) = 2/9 ≈ 0.222." },
    { id: "s1t06-L5-8", level: 5, type: "msq", marks: 2, q: "X ~ Binomial(4, 0.5). Which are TRUE?", options: ["P(X = 2) = 0.375", "P(X ≤ 1) = 0.3125", "E[X²] = 5", "P(X = 4) = 0.125"], answer: [0, 1, 2],
      why: "P(2) = 6/16; P(≤1) = 5/16; E[X²] = Var + mean² = 1 + 4 = 5; P(4) = 1/16 = 0.0625." }
  ]
};

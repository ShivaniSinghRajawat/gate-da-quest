// Topic pack: s1t03 Conditional, joint and marginal probability; Bayes theorem
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s1t03"] = {
  id: "s1t03",
  title: "Conditional, joint and marginal probability; Bayes theorem",
  whyItMatters: "Bayes is the single most repeated idea across the DA paper: naive Bayes classifiers, Bayesian networks, posterior reasoning in AI, and hypothesis-testing intuition all reduce to P(cause | evidence). Expect at least one 2-mark Bayes computation every year.",

  surveyQuestions: [
    "What does P(A | B) mean in words, and what is its formula?",
    "How do I get a marginal probability from a joint table?",
    "What is the law of total probability doing, and what must the 'cases' satisfy?",
    "In Bayes' theorem, which quantity is the prior, the likelihood and the posterior?",
    "Why does a 95%-accurate test for a rare disease give so many false alarms?"
  ],

  mindmap: {
    label: "Conditional probability & Bayes",
    children: [
      { label: "Conditional probability", children: [
        { label: "P(A|B) = P(A∩B) / P(B),  P(B) > 0" },
        { label: "Restrict the sample space to B" },
        { label: "P(A|B) + P(A^c|B) = 1" }
      ]},
      { label: "Multiplication / chain rule", children: [
        { label: "P(A∩B) = P(A|B)P(B) = P(B|A)P(A)" },
        { label: "P(A∩B∩C) = P(A)P(B|A)P(C|A∩B)" },
        { label: "Sampling without replacement" }
      ]},
      { label: "Joint & marginal", children: [
        { label: "Joint table P(X=x, Y=y)" },
        { label: "Marginal = row / column sums" },
        { label: "Conditional = cell ÷ its marginal" },
        { label: "Independent ⇔ every cell = product of marginals" }
      ]},
      { label: "Independence restated", children: [
        { label: "P(A|B) = P(A)  ⇔  P(A∩B) = P(A)P(B)" },
        { label: "P(A|B) = P(A|B^c) also ⇔ independent" }
      ]},
      { label: "Law of total probability", children: [
        { label: "B1..Bn partition S" },
        { label: "P(A) = Σ P(A|Bi) P(Bi)" },
        { label: "Tree diagrams" }
      ]},
      { label: "Bayes' theorem", children: [
        { label: "P(Bi|A) = P(A|Bi)P(Bi) / Σ P(A|Bj)P(Bj)" },
        { label: "prior → likelihood → posterior" },
        { label: "Base-rate fallacy" },
        { label: "Sensitivity, specificity, PPV" }
      ]},
      { label: "Classic puzzles", children: [
        { label: "Monty Hall: switch wins 2/3" },
        { label: "Two-child problem: 1/3" },
        { label: "Two-headed coin: 2/3, then 4/5" }
      ]},
      { label: "Conditional independence (AI preview)", children: [
        { label: "P(A∩B|C) = P(A|C)P(B|C)" }
      ]}
    ]
  },

  notes: [
    { cue: "Conditional probability", items: [
      { t: "def", x: "P(A | B) = P(A ∩ B) / P(B) for P(B) > 0: the probability of A once we know B happened. Geometrically, B becomes the new sample space and we ask what fraction of it is also in A." },
      { t: "example", x: "Two dice, given the first die is even (18 outcomes), P(sum = 8) = |{(2,6),(4,4),(6,2)}| / 18 = 1/6." },
      { t: "trap", x: "P(A|B) and P(B|A) are different numbers with different denominators. 'Probability of a positive test given disease' is NOT 'probability of disease given a positive test'." },
      { t: "formula", x: "For fixed B, P(·|B) is itself a probability measure: P(A|B) + P(A^c|B) = 1, union rule holds, etc. But P(A|B) + P(A|B^c) need not be 1." }
    ]},
    { cue: "Multiplication & chain rule", items: [
      { t: "formula", x: "P(A ∩ B) = P(B)·P(A|B) = P(A)·P(B|A).  Chain: P(A1 ∩ A2 ∩ A3) = P(A1)·P(A2|A1)·P(A3|A1∩A2)." },
      { t: "example", x: "Two aces without replacement: (4/52)(3/51) = 1/221. Three hearts: (13/52)(12/51)(11/50) ≈ 0.0129." },
      { t: "trap", x: "'Without replacement' ⇒ use conditional probabilities that update the counts. 'With replacement' ⇒ independent draws, multiply the same probability." }
    ]},
    { cue: "Joint, marginal, conditional tables", items: [
      { t: "def", x: "A joint distribution table lists P(X = x, Y = y) for every pair; all cells sum to 1. The marginal of X is the row sum: P(X = x) = Σ_y P(X = x, Y = y)." },
      { t: "formula", x: "Conditional from the table: P(Y = y | X = x) = P(X = x, Y = y) / P(X = x) — divide the cell by its row total." },
      { t: "formula", x: "X and Y are independent iff EVERY cell equals the product of its two marginals. One failing cell is enough to break independence." },
      { t: "example", x: "Cells 0.12, 0.28 / 0.18, 0.42: row sums 0.4, 0.6; column sums 0.3, 0.7; every cell = row × column ⇒ independent." }
    ]},
    { cue: "Law of total probability", items: [
      { t: "def", x: "If B1, …, Bn are mutually exclusive and exhaustive (a partition of S), then P(A) = Σ P(A | Bi)·P(Bi). Think of a tree: branch on the case, then on A." },
      { t: "example", x: "Machine A makes 60% of items with 2% defective, machine B makes 40% with 5% defective: P(defective) = 0.6(0.02) + 0.4(0.05) = 0.032." },
      { t: "trap", x: "The cases must cover everything and not overlap. P(A) = P(A|B)P(B) + P(A|B^c)P(B^c) is the two-case version." }
    ]},
    { cue: "Bayes' theorem", items: [
      { t: "formula", x: "P(Bi | A) = P(A | Bi) P(Bi) / Σ_j P(A | Bj) P(Bj).  Posterior = likelihood × prior / evidence." },
      { t: "example", x: "Defective item from above: P(A | defective) = 0.012 / 0.032 = 0.375. The machine that makes more items AND fewer defects is still the source 37.5% of the time." },
      { t: "def", x: "Medical-test vocabulary: sensitivity = P(+ | disease), specificity = P(− | no disease), prevalence = P(disease) = the prior, PPV = P(disease | +) = the posterior." },
      { t: "trap", x: "Base-rate fallacy: prevalence 1%, sensitivity 95%, false-positive rate 5% ⇒ P(disease | +) = 0.0095 / (0.0095 + 0.0495) ≈ 0.16, not 0.95. Rare conditions make false positives dominate." }
    ]},
    { cue: "Classic puzzles (they recur)", items: [
      { t: "example", x: "Monty Hall: 3 doors, 1 car; you pick, host (who knows) opens a goat door, offers a switch. Switching wins with probability 2/3 because your first pick was wrong 2/3 of the time." },
      { t: "example", x: "Two children, at least one boy (genders equally likely, independent): P(both boys) = P(BB) / P(≥1 boy) = (1/4)/(3/4) = 1/3, not 1/2." },
      { t: "example", x: "One fair coin and one two-headed coin; pick one at random, toss: heads. P(two-headed | H) = (1/2·1)/(1/2·1 + 1/2·1/2) = 2/3. After a second head: (1/2·1)/(1/2·1 + 1/2·1/4) = 4/5. Each observation sharpens the posterior." }
    ]},
    { cue: "Independence via conditioning", items: [
      { t: "formula", x: "A and B independent ⇔ P(A|B) = P(A) ⇔ P(A|B^c) = P(A|B) ⇔ P(A∩B) = P(A)P(B) (for 0 < P(B) < 1)." },
      { t: "formula", x: "If P(A|B) > P(A) then P(B|A) > P(B): 'B raises A' is symmetric because both say P(A∩B) > P(A)P(B)." },
      { t: "def", x: "Conditional independence: A ⊥ B | C means P(A ∩ B | C) = P(A|C)·P(B|C). This is the building block of Bayesian networks and naive Bayes (features independent given the class)." }
    ]}
  ],

  summary: "P(A|B) = P(A∩B)/P(B) restricts the world to B. Multiply along a chain for sequential events (update counts when sampling without replacement). In a joint table, marginals are row/column sums, conditionals are cell ÷ marginal, and independence means every cell is a product of marginals. Total probability splits P(A) over a partition; Bayes flips the conditioning: posterior ∝ likelihood × prior. Rare conditions produce mostly false positives (base-rate fallacy). Monty Hall → 2/3; two-child → 1/3; two-headed coin → 2/3 then 4/5.",

  examples: [
    { q: "A disease has prevalence 1%. A test has sensitivity 95% and a 5% false-positive rate. A random person tests positive. What is the probability they have the disease?",
      a: "P(+) = 0.01(0.95) + 0.99(0.05) = 0.0095 + 0.0495 = 0.059. Bayes: P(D | +) = 0.0095 / 0.059 ≈ 0.161. About 16%, because the 99% healthy majority generates far more false positives than the 1% sick generate true positives." },
    { q: "Three urns: U1 has 2 red 1 blue, U2 has 1 red 2 blue, U3 has 1 red 1 blue. An urn is picked uniformly at random and one ball is drawn. (i) P(red)? (ii) Given red, P(U1)?",
      a: "(i) Total probability: (1/3)(2/3) + (1/3)(1/3) + (1/3)(1/2) = (2/3 + 1/3 + 1/2)/3 = 1.5/3 = 0.5. (ii) Bayes: P(U1 | red) = (1/3)(2/3) / 0.5 = (2/9)/0.5 = 4/9." },
    { q: "A box has 4 fair coins and 1 double-headed coin. A coin is picked at random and tossed 3 times; all three are heads. What is the probability that the picked coin is the double-headed one?",
      a: "Prior 1/5 vs 4/5. Likelihood of HHH: 1 for the biased coin, 1/8 for a fair one. Posterior = (1/5)(1) / [(1/5)(1) + (4/5)(1/8)] = 0.2 / (0.2 + 0.1) = 2/3." }
  ],

  videos: [
    { title: "Harvard Stat 110, Lectures 4–6 (Blitzstein): conditional probability, Bayes' rule, law of total probability, Monty Hall, independence", url: "https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo", note: "Lecture 4 = conditional + Bayes; 5 = Monty Hall & more conditioning; 6 = Monty Hall wrap-up, Simpson's paradox." },
    { title: "NPTEL (IIT Kanpur) Essentials of Data Science with R, Lectures 17–19: conditional probability, multiplication theorem, Bayes' theorem", url: "https://archive.nptel.ac.in/courses/111104146", note: "Exam-style derivations in under an hour." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Official syllabus-line → lecture index." }
  ],

  flashcards: [
    { f: "P(A | B) = ?", b: "P(A ∩ B) / P(B),  P(B) > 0" },
    { f: "Multiplication rule", b: "P(A ∩ B) = P(B)·P(A|B) = P(A)·P(B|A)" },
    { f: "Chain rule for three events", b: "P(A∩B∩C) = P(A)·P(B|A)·P(C|A∩B)" },
    { f: "Marginal of X from a joint table", b: "Sum the row: P(X=x) = Σ_y P(X=x, Y=y)" },
    { f: "Conditional from a joint table", b: "cell ÷ marginal: P(Y=y|X=x) = P(x,y)/P(X=x)" },
    { f: "Independence test in a joint table", b: "Every cell equals row-marginal × column-marginal" },
    { f: "Law of total probability", b: "P(A) = Σ P(A|Bi) P(Bi) over a partition {Bi}" },
    { f: "Bayes' theorem", b: "P(Bi|A) = P(A|Bi)P(Bi) / Σ_j P(A|Bj)P(Bj)" },
    { f: "Prior / likelihood / posterior in P(H|E)", b: "prior P(H), likelihood P(E|H), posterior P(H|E)" },
    { f: "Sensitivity, specificity, PPV", b: "P(+|D), P(−|D^c), P(D|+)" },
    { f: "Monty Hall: P(win) if you switch", b: "2/3" },
    { f: "Two children, at least one boy: P(both boys)", b: "1/3" },
    { f: "Fair coin + two-headed coin, one toss = H: P(two-headed)", b: "2/3  (after HH: 4/5)" },
    { f: "Independence in conditional form", b: "P(A|B) = P(A)  ⇔  P(A|B) = P(A|B^c)" },
    { f: "Conditional independence A ⊥ B | C", b: "P(A∩B|C) = P(A|C)·P(B|C)" },
    { f: "Does P(A|B) + P(A|B^c) = 1?", b: "No in general. P(A|B) + P(A^c|B) = 1 does hold." }
  ],

  questions: [
    // ---------- Level 1 ----------
    { id: "s1t03-L1-1", level: 1, type: "mcq", marks: 1, q: "P(A ∩ B) = 0.2 and P(B) = 0.5. P(A | B) equals", options: ["0.1", "0.4", "0.7", "2.5"], answer: 1,
      why: "P(A|B) = P(A∩B)/P(B) = 0.2/0.5 = 0.4." },
    { id: "s1t03-L1-2", level: 1, type: "mcq", marks: 1, q: "Which of the following is Bayes' theorem?", options: ["P(A|B) = P(A ∩ B) + P(B)", "P(A|B) = P(B|A)·P(A) / P(B)", "P(A|B) = P(A)·P(B)", "P(A|B) = P(B|A)"], answer: 1,
      why: "Bayes flips the conditioning using the multiplication rule: P(A|B)P(B) = P(B|A)P(A)." },
    { id: "s1t03-L1-3", level: 1, type: "nat", marks: 1, q: "P(A) = 0.5 and P(B | A) = 0.6. P(A ∩ B) = ______.", answer: 0.3, tol: 0.001,
      why: "Multiplication rule: P(A∩B) = P(A)·P(B|A) = 0.5 × 0.6 = 0.3." },
    { id: "s1t03-L1-4", level: 1, type: "mcq", marks: 1, q: "If A and B are independent (and P(B) > 0), then P(A | B) equals", options: ["P(B)", "P(A)", "P(A)·P(B)", "0"], answer: 1,
      why: "P(A|B) = P(A)P(B)/P(B) = P(A): knowing B changes nothing." },
    { id: "s1t03-L1-5", level: 1, type: "mcq", marks: 1, q: "A joint distribution has P(X=0,Y=0) = 0.1, P(X=0,Y=1) = 0.3, P(X=1,Y=0) = 0.2, P(X=1,Y=1) = 0.4. The marginal probability P(X = 0) is", options: ["0.1", "0.3", "0.4", "0.6"], answer: 2,
      why: "Sum the X = 0 row: 0.1 + 0.3 = 0.4." },
    { id: "s1t03-L1-6", level: 1, type: "nat", marks: 1, q: "Using the same table (P(1,0) = 0.2, P(1,1) = 0.4), P(Y = 1 | X = 1) = ______. (3 decimal places)", answer: 0.667, tol: 0.003,
      why: "P(Y=1|X=1) = P(1,1)/P(X=1) = 0.4/0.6 = 2/3 ≈ 0.667." },

    // ---------- Level 2 ----------
    { id: "s1t03-L2-1", level: 2, type: "mcq", marks: 1, q: "Two cards are drawn without replacement from a standard 52-card deck. The probability that both are aces is", options: ["1/169", "1/221", "1/26", "1/13"], answer: 1,
      why: "(4/52)(3/51) = 12/2652 = 1/221. 1/169 would be with replacement." },
    { id: "s1t03-L2-2", level: 2, type: "nat", marks: 1, q: "A bag has 3 red and 2 blue balls. Two balls are drawn without replacement. P(second is red | first is red) = ______.", answer: 0.5, tol: 0.001,
      why: "After one red is removed, 2 red remain among 4 balls: 2/4 = 0.5." },
    { id: "s1t03-L2-3", level: 2, type: "mcq", marks: 1, q: "Machine A makes 60% of a factory's items with a 2% defect rate; machine B makes 40% with a 5% defect rate. The probability that a random item is defective is", options: ["0.030", "0.032", "0.035", "0.070"], answer: 1,
      why: "Total probability: 0.6(0.02) + 0.4(0.05) = 0.012 + 0.020 = 0.032." },
    { id: "s1t03-L2-4", level: 2, type: "nat", marks: 2, q: "In the same factory, a randomly chosen item is defective. The probability that it came from machine A is ______. (3 decimal places)", answer: 0.375, tol: 0.003,
      why: "Bayes: 0.012 / 0.032 = 0.375." },
    { id: "s1t03-L2-5", level: 2, type: "mcq", marks: 1, q: "If P(A | B) = P(B | A) with P(A), P(B) > 0, then necessarily", options: ["A = B", "P(A) = P(B)", "A and B are independent", "A and B are mutually exclusive"], answer: 1,
      why: "P(A∩B)/P(B) = P(A∩B)/P(A) ⇒ P(A) = P(B) when P(A∩B) > 0 (and if P(A∩B) = 0 the equality is 0 = 0 and says nothing, so the only forced conclusion in general is the equal-probability one)." },
    { id: "s1t03-L2-6", level: 2, type: "nat", marks: 2, q: "P(A) = 0.6, P(B) = 0.5, P(A | B) = 0.8. P(B | A) = ______. (3 decimal places)", answer: 0.667, tol: 0.003,
      why: "P(A∩B) = P(A|B)P(B) = 0.4; P(B|A) = 0.4/0.6 = 2/3." },
    { id: "s1t03-L2-7", level: 2, type: "msq", marks: 2, q: "Assume P(B) > 0. Which of the following are ALWAYS true?", options: ["P(A | B) + P(A^c | B) = 1", "P(A | B) + P(A | B^c) = 1", "P(A ∩ B) ≤ P(A | B)", "P(A | B) = P(B | A)"], answer: [0, 2],
      why: "P(·|B) is a probability measure, so P(A|B) + P(A^c|B) = 1. P(A∩B) = P(A|B)·P(B) ≤ P(A|B). Conditioning on B versus B^c need not sum to 1, and P(A|B) = P(B|A) only when P(A) = P(B)." },

    // ---------- Level 3 ----------
    { id: "s1t03-L3-1", level: 3, type: "nat", marks: 2, q: "A disease has prevalence 1%. A test has sensitivity 95% and a false-positive rate of 5%. The probability that a person who tests positive actually has the disease is ______. (3 decimal places)", answer: 0.161, tol: 0.004,
      why: "0.0095 / (0.0095 + 0.0495) = 0.0095/0.059 ≈ 0.161." },
    { id: "s1t03-L3-2", level: 3, type: "mcq", marks: 2, q: "Two fair dice are rolled. Given that the first die shows an even number, the probability that the sum is 8 is", options: ["5/36", "1/9", "1/6", "1/3"], answer: 2,
      why: "Conditioning space: 18 outcomes with first die even. Sum 8 among them: (2,6), (4,4), (6,2) → 3/18 = 1/6." },
    { id: "s1t03-L3-3", level: 3, type: "nat", marks: 2, q: "Urn 1 has 2 red and 1 blue ball, urn 2 has 1 red and 2 blue, urn 3 has 1 red and 1 blue. An urn is chosen uniformly at random and one ball is drawn. P(red) = ______. (3 decimal places)", answer: 0.5, tol: 0.002,
      why: "(1/3)(2/3 + 1/3 + 1/2) = (1/3)(1.5) = 0.5." },
    { id: "s1t03-L3-4", level: 3, type: "mcq", marks: 2, q: "In the same three-urn experiment, given that the ball is red, the probability that it came from urn 1 is", options: ["2/9", "1/3", "4/9", "2/3"], answer: 2,
      why: "Bayes: (1/3)(2/3) / 0.5 = (2/9)/(1/2) = 4/9." },
    { id: "s1t03-L3-5", level: 3, type: "nat", marks: 2, q: "Three cards are drawn without replacement from a standard deck. The probability that all three are hearts is ______. (4 decimal places)", answer: 0.0129, tol: 0.0006,
      why: "(13/52)(12/51)(11/50) = 1716/132600 ≈ 0.0129." },
    { id: "s1t03-L3-6", level: 3, type: "mcq", marks: 2, q: "40% of emails are spam. The word 'free' appears in 50% of spam and 10% of non-spam emails. The probability that an email containing 'free' is spam is", options: ["5/13", "1/2", "2/3", "10/13"], answer: 3,
      why: "P(spam|free) = 0.4(0.5) / [0.4(0.5) + 0.6(0.1)] = 0.20/0.26 = 10/13." },
    { id: "s1t03-L3-7", level: 3, type: "msq", marks: 2, q: "A and B are independent with P(A) = 0.5 and P(B) = 0.2. Which statements are TRUE?", options: ["P(A | B) = 0.5", "P(A ∪ B) = 0.6", "P(A | B^c) = 0.5", "P(A ∩ B | A ∪ B) = 1/5"], answer: [0, 1, 2],
      why: "Independence gives P(A|B) = P(A|B^c) = P(A) = 0.5 and P(A∪B) = 0.5 + 0.2 − 0.1 = 0.6. P(A∩B|A∪B) = 0.1/0.6 = 1/6, not 1/5." },

    // ---------- Level 4 ----------
    { id: "s1t03-L4-1", level: 4, type: "nat", marks: 2, q: "Monty Hall: three doors hide one car and two goats. You pick a door; the host, who knows where the car is, opens a different door showing a goat and offers you a switch. The probability of winning the car if you switch is ______. (3 decimal places)", answer: 0.667, tol: 0.003,
      why: "Your initial pick is wrong with probability 2/3; in exactly those cases switching lands on the car." },
    { id: "s1t03-L4-2", level: 4, type: "mcq", marks: 2, q: "A family has two children. Each child is equally likely to be a boy or a girl, independently. Given that at least one child is a boy, the probability that both are boys is", options: ["1/2", "1/3", "1/4", "2/3"], answer: 1,
      why: "P(BB | at least one B) = (1/4) / (3/4) = 1/3. The 'at least one' condition keeps BG, GB and BB." },
    { id: "s1t03-L4-3", level: 4, type: "nat", marks: 2, q: "A box contains one fair coin and one two-headed coin. A coin is chosen at random and tossed once, showing heads. The probability that it is the two-headed coin is ______. (3 decimal places)", answer: 0.667, tol: 0.003,
      why: "(1/2)(1) / [(1/2)(1) + (1/2)(1/2)] = 0.5/0.75 = 2/3." },
    { id: "s1t03-L4-4", level: 4, type: "mcq", marks: 2, q: "The same coin is tossed a second time and shows heads again. The probability that it is the two-headed coin is now", options: ["2/3", "3/4", "4/5", "8/9"], answer: 2,
      why: "(1/2)(1) / [(1/2)(1) + (1/2)(1/4)] = 0.5/0.625 = 4/5." },
    { id: "s1t03-L4-5", level: 4, type: "nat", marks: 2, q: "Box A holds 2 gold coins, box B holds 1 gold and 1 silver, box C holds 2 silver. A box is chosen uniformly at random and a coin drawn at random from it is gold. The probability that the box is B is ______. (3 decimal places)", answer: 0.333, tol: 0.003,
      why: "P(gold) = (1/3)(1) + (1/3)(1/2) + 0 = 1/2. P(B | gold) = (1/3)(1/2) / (1/2) = 1/3." },
    { id: "s1t03-L4-6", level: 4, type: "mcq", marks: 1, q: "Events A and B are conditionally independent given C when", options: ["P(A ∩ B) = P(A)P(B)", "P(A ∩ B | C) = P(A | C)·P(B | C)", "P(A | C) = P(B | C)", "P(C | A ∩ B) = P(C)"], answer: 1,
      why: "Conditional independence factorises the joint conditional probability; it says nothing about unconditional independence." },
    { id: "s1t03-L4-7", level: 4, type: "msq", marks: 2, q: "Which of the following conditions imply that A and B are independent (assume all probabilities involved are strictly between 0 and 1)?", options: ["P(A | B) = P(A)", "P(A | B) = P(A | B^c)", "P(A ∪ B) = P(A) + P(B)", "P(A ∩ B) = P(A)·P(B)"], answer: [0, 1, 3],
      why: "P(A ∪ B) = P(A) + P(B) says the events are disjoint, which with positive probabilities means dependent. P(A|B) = P(A|B^c): if A's probability is the same whether or not B occurs, then P(A) is a weighted average of two equal numbers, so P(A|B) = P(A). The other two are the definition of independence." },

    // ---------- Level 5 boss ----------
    { id: "s1t03-L5-1", level: 5, type: "mcq", marks: 1, q: "P(A) = 0.4, P(B | A) = 0.5 and P(B | A^c) = 0.2. P(B) equals", options: ["0.20", "0.30", "0.32", "0.70"], answer: 2,
      why: "Total probability: 0.4(0.5) + 0.6(0.2) = 0.20 + 0.12 = 0.32." },
    { id: "s1t03-L5-2", level: 5, type: "nat", marks: 1, q: "With the same data (P(A) = 0.4, P(B|A) = 0.5, P(B|A^c) = 0.2), P(A | B) = ______. (3 decimal places)", answer: 0.625, tol: 0.003,
      why: "Bayes: 0.20 / 0.32 = 0.625." },
    { id: "s1t03-L5-3", level: 5, type: "nat", marks: 2, q: "A box has 4 fair coins and 1 coin with heads on both sides. A coin is chosen at random and tossed 3 times, giving heads every time. The probability that the chosen coin is the two-headed one is ______. (3 decimal places)", answer: 0.667, tol: 0.003,
      why: "(1/5)(1) / [(1/5)(1) + (4/5)(1/8)] = 0.2 / 0.3 = 2/3." },
    { id: "s1t03-L5-4", level: 5, type: "mcq", marks: 2, q: "Two fair dice are rolled. Given that the sum is 8, the probability that at least one die shows a 6 is", options: ["1/6", "11/36", "1/3", "2/5"], answer: 3,
      why: "Sum-8 outcomes: (2,6),(3,5),(4,4),(5,3),(6,2). Two of the five contain a 6 → 2/5." },
    { id: "s1t03-L5-5", level: 5, type: "nat", marks: 2, q: "70% of emails are legitimate. The word 'urgent' appears in 30% of spam emails and 5% of legitimate emails. The probability that an email containing 'urgent' is spam is ______. (3 decimal places)", answer: 0.72, tol: 0.003,
      why: "P(spam) = 0.3. P(spam | urgent) = 0.3(0.3) / [0.3(0.3) + 0.7(0.05)] = 0.09/0.125 = 0.72." },
    { id: "s1t03-L5-6", level: 5, type: "mcq", marks: 1, q: "If P(A | B) > P(A) (with P(A), P(B) > 0), then", options: ["P(B | A) > P(B)", "P(B | A) < P(B)", "P(B | A) = P(B)", "nothing can be said about P(B | A)"], answer: 0,
      why: "P(A|B) > P(A) ⇔ P(A∩B) > P(A)P(B) ⇔ P(B|A) > P(B). Positive association is symmetric." },
    { id: "s1t03-L5-7", level: 5, type: "nat", marks: 2, q: "An urn has 3 white and 2 black balls. Two balls are drawn one after another without replacement. The probability that the SECOND ball is white is ______. (1 decimal place)", answer: 0.6, tol: 0.002,
      why: "Total probability: (3/5)(2/4) + (2/5)(3/4) = 6/20 + 6/20 = 0.6, the same as the first draw (symmetry)." },
    { id: "s1t03-L5-8", level: 5, type: "msq", marks: 2, q: "The joint pmf of X, Y ∈ {0, 1} is P(0,0) = 0.12, P(0,1) = 0.28, P(1,0) = 0.18, P(1,1) = 0.42. Which statements are TRUE?", options: ["X and Y are independent", "P(Y = 1 | X = 0) = 0.7", "P(X = 1 | Y = 1) = 0.42", "P(X = 0) = 0.4"], answer: [0, 1, 3],
      why: "Marginals: P(X=0)=0.4, P(X=1)=0.6, P(Y=0)=0.3, P(Y=1)=0.7. Every cell equals the product of marginals ⇒ independent. P(Y=1|X=0) = 0.28/0.4 = 0.7. P(X=1|Y=1) = 0.42/0.7 = 0.6, not 0.42." }
  ]
};

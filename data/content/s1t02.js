// Topic pack: s1t02 Probability axioms, sample space, events, independence, mutual exclusivity
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s1t02"] = {
  id: "s1t02",
  title: "Probability axioms, sample space, events, independence, mutual exclusivity",
  whyItMatters: "The three axioms plus the union rule generate every probability identity you will use for distributions, Bayes, hypothesis tests and Bayesian networks. GATE loves the 'independent vs mutually exclusive' trap in 1-mark questions.",

  surveyQuestions: [
    "What exactly are the three axioms, and which familiar rules are consequences rather than axioms?",
    "Why can two events with positive probability never be both independent and mutually exclusive?",
    "How does P(A ∪ B) change between the disjoint case and the general case?",
    "What is the difference between pairwise independence and mutual independence?",
    "When is 'favourable / total' a valid way to compute a probability?"
  ],

  mindmap: {
    label: "Probability basics",
    children: [
      { label: "Sample space & events", children: [
        { label: "S = set of all outcomes; event = subset of S" },
        { label: "Complement A^c, union A∪B (or), intersection A∩B (and)" },
        { label: "De Morgan: (A∪B)^c = A^c ∩ B^c" }
      ]},
      { label: "Kolmogorov axioms", children: [
        { label: "1. P(A) ≥ 0" },
        { label: "2. P(S) = 1" },
        { label: "3. Disjoint A1, A2, …: P(∪Ai) = Σ P(Ai)" }
      ]},
      { label: "Consequences", children: [
        { label: "P(∅) = 0;  P(A^c) = 1 − P(A)" },
        { label: "A ⊆ B ⇒ P(A) ≤ P(B);  P(A) ≤ 1" },
        { label: "P(A∪B) = P(A)+P(B)−P(A∩B)" },
        { label: "P(A∪B∪C): singles − pairs + triple" },
        { label: "Boole: P(∪Ai) ≤ Σ P(Ai)" },
        { label: "Bonferroni: P(A∩B) ≥ P(A)+P(B)−1" }
      ]},
      { label: "Classical probability", children: [
        { label: "Equally likely outcomes: P = |A| / |S|" },
        { label: "Counting rules supply |A| and |S|" }
      ]},
      { label: "Mutually exclusive (disjoint)", children: [
        { label: "A ∩ B = ∅ ⇒ P(A∪B) = P(A) + P(B)" },
        { label: "Both can't happen together" }
      ]},
      { label: "Independent", children: [
        { label: "P(A∩B) = P(A)·P(B)" },
        { label: "Then A,B^c and A^c,B^c are independent too" },
        { label: "Mutual: every sub-collection factorises" },
        { label: "Pairwise ≠ mutual" }
      ]},
      { label: "Traps", children: [
        { label: "Disjoint with P>0 ⇒ dependent" },
        { label: "P(A)=0 doesn't mean A = ∅ (continuous)" },
        { label: "'At least one' → use complement" }
      ]}
    ]
  },

  notes: [
    { cue: "Sample space, events", items: [
      { t: "def", x: "Sample space S: the set of all possible outcomes of an experiment. An event is any subset of S; it 'occurs' if the actual outcome lies in it." },
      { t: "example", x: "Two coins: S = {HH, HT, TH, TT}, |S| = 4. Event 'at least one head' = {HH, HT, TH}." },
      { t: "def", x: "Set language ↔ probability language: union = 'A or B', intersection = 'A and B', complement = 'not A', subset = 'A implies B'." }
    ]},
    { cue: "Axioms vs consequences", items: [
      { t: "def", x: "Axiom 1: P(A) ≥ 0.  Axiom 2: P(S) = 1.  Axiom 3 (countable additivity): for pairwise disjoint events, P(A1 ∪ A2 ∪ …) = P(A1) + P(A2) + …" },
      { t: "trap", x: "P(A^c) = 1 − P(A), P(∅) = 0, P(A) ≤ 1 and the union rule are theorems derived from the axioms, not axioms. A GATE 1-marker can ask exactly this." },
      { t: "formula", x: "Union rule: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Three events: P(A∪B∪C) = P(A)+P(B)+P(C) − P(A∩B) − P(A∩C) − P(B∩C) + P(A∩B∩C)." },
      { t: "formula", x: "Exactly one of A, B: P(A) + P(B) − 2P(A∩B).  Neither: 1 − P(A∪B) = P(A^c ∩ B^c)." }
    ]},
    { cue: "Bounds", items: [
      { t: "formula", x: "P(A ∩ B) ≤ min(P(A), P(B)) ≤ max(P(A), P(B)) ≤ P(A ∪ B) ≤ P(A) + P(B)." },
      { t: "formula", x: "Lower bound on the intersection: P(A ∩ B) ≥ P(A) + P(B) − 1 (because P(A ∪ B) ≤ 1). E.g. P(A)=0.7, P(B)=0.6 ⇒ P(A∩B) ≥ 0.3." },
      { t: "example", x: "'Minimum possible P(A∩B)' questions use P(A)+P(B)−1; 'maximum possible' uses min(P(A), P(B))." }
    ]},
    { cue: "Classical probability", items: [
      { t: "def", x: "If all |S| outcomes are equally likely, P(A) = |A| / |S|. This is where the counting topic plugs in." },
      { t: "trap", x: "Two dice have 36 ordered outcomes, not 21 unordered ones; unordered pairs are NOT equally likely. Always count ordered outcomes for dice and coins." },
      { t: "example", x: "P(sum = 7 with two dice) = 6/36 = 1/6. P(first roll < second roll) = 15/36 = 5/12 (ties are 6/36, the rest splits evenly)." }
    ]},
    { cue: "Mutually exclusive vs independent", items: [
      { t: "def", x: "Mutually exclusive (disjoint): A ∩ B = ∅, so P(A ∩ B) = 0 and P(A ∪ B) = P(A) + P(B). Knowing A happened tells you B did NOT." },
      { t: "def", x: "Independent: P(A ∩ B) = P(A)·P(B). Knowing A happened tells you nothing about B." },
      { t: "trap", x: "If P(A) > 0 and P(B) > 0, disjoint events are always DEPENDENT: P(A∩B) = 0 ≠ P(A)P(B). Independence and exclusivity are not the same idea and are almost opposites." },
      { t: "formula", x: "If A and B are independent then so are (A, B^c), (A^c, B) and (A^c, B^c). Hence P(A^c ∩ B^c) = (1−P(A))(1−P(B))." },
      { t: "example", x: "Independent with P(A)=0.3, P(B)=0.4: P(A∪B) = 0.3 + 0.4 − 0.12 = 0.58; P(neither) = 0.7×0.6 = 0.42." }
    ]},
    { cue: "Pairwise vs mutual", items: [
      { t: "def", x: "A, B, C are mutually independent if P(A∩B)=P(A)P(B), P(A∩C)=P(A)P(C), P(B∩C)=P(B)P(C) AND P(A∩B∩C)=P(A)P(B)P(C). All four conditions are needed." },
      { t: "example", x: "Two fair coins: A = first is H, B = second is H, C = both coins show the same face. Each pair is independent (each has probability 1/2 and each intersection 1/4), but P(A∩B∩C) = 1/4 ≠ 1/8. Pairwise but not mutually independent." },
      { t: "trap", x: "'At least one of n independent events' → 1 − Π(1 − P(Ai)). 'All of them' → Π P(Ai)." }
    ]}
  ],

  summary: "Events are subsets of the sample space. Three axioms (non-negativity, P(S) = 1, additivity over disjoint events) give everything else: complements, monotonicity, the union rule P(A∪B) = P(A)+P(B)−P(A∩B) and the bounds P(A)+P(B)−1 ≤ P(A∩B) ≤ min(P(A),P(B)). With equally likely outcomes, P = favourable/total, counted over ORDERED outcomes. Mutually exclusive means A∩B = ∅; independent means P(A∩B) = P(A)P(B); with positive probabilities they cannot both hold. Independence survives complements; mutual independence needs every sub-collection to factorise.",

  examples: [
    { q: "P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. Find P(A ∪ B), P(exactly one), and decide whether A and B are independent.",
      a: "P(A∪B) = 0.5 + 0.4 − 0.2 = 0.7. Exactly one: 0.5 + 0.4 − 2(0.2) = 0.5. Independence check: P(A)P(B) = 0.20 = P(A∩B), so yes, independent." },
    { q: "Three fair coins are tossed. What is the probability of at least one head?",
      a: "Complement: P(no head) = P(TTT) = (1/2)^3 = 1/8. So P(at least one head) = 1 − 1/8 = 7/8." },
    { q: "Events A, B, C each have probability 0.4; each pairwise intersection has probability 0.1 and P(A∩B∩C) = 0.05. Find P(A ∪ B ∪ C).",
      a: "Inclusion–exclusion: 3(0.4) − 3(0.1) + 0.05 = 1.2 − 0.3 + 0.05 = 0.95." }
  ],

  videos: [
    { title: "Harvard Stat 110, Lectures 1–3 (Blitzstein): probability axioms, naive definition, Bose-Einstein, independence", url: "https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo", note: "Lecture 3 and the start of 4 are the independence material." },
    { title: "NPTEL (IIT Kanpur) Essentials of Data Science with R, Lectures 13–14 and 20: axiomatic definition, rules of probability, independent events", url: "https://archive.nptel.ac.in/courses/111104146", note: "Compact and exam-flavoured." },
    { title: "NPTEL GATE topic-to-lecture map", url: "https://gate.nptel.ac.in/", note: "Find the IIT lecture for any syllabus line." }
  ],

  flashcards: [
    { f: "The three axioms of probability", b: "P(A) ≥ 0;  P(S) = 1;  disjoint events add: P(∪Ai) = Σ P(Ai)" },
    { f: "Is P(A^c) = 1 − P(A) an axiom?", b: "No, a consequence (A and A^c are disjoint and their union is S)" },
    { f: "P(A ∪ B) = ?", b: "P(A) + P(B) − P(A ∩ B)" },
    { f: "P(exactly one of A, B) = ?", b: "P(A) + P(B) − 2 P(A∩B)" },
    { f: "P(neither A nor B) = ?", b: "1 − P(A ∪ B) = P(A^c ∩ B^c)" },
    { f: "Mutually exclusive means…", b: "A ∩ B = ∅ ⇒ P(A∪B) = P(A) + P(B)" },
    { f: "Independent means…", b: "P(A ∩ B) = P(A)·P(B)" },
    { f: "Disjoint events with positive probability are…", b: "Dependent (P(A∩B) = 0 ≠ P(A)P(B))" },
    { f: "If A, B independent, which other pairs are independent?", b: "(A, B^c), (A^c, B), (A^c, B^c)" },
    { f: "Minimum possible P(A ∩ B) given P(A), P(B)", b: "max(0, P(A) + P(B) − 1)" },
    { f: "Maximum possible P(A ∩ B)", b: "min(P(A), P(B))" },
    { f: "Mutual independence of A, B, C requires…", b: "All three pairwise products AND P(A∩B∩C) = P(A)P(B)P(C)" },
    { f: "P(at least one of n independent events)", b: "1 − Π (1 − P(Ai))" },
    { f: "Two dice: number of equally likely outcomes", b: "36 ordered pairs (never 21 unordered)" },
    { f: "Boole's inequality", b: "P(A1 ∪ … ∪ An) ≤ Σ P(Ai)" }
  ],

  questions: [
    // ---------- Level 1 ----------
    { id: "s1t02-L1-1", level: 1, type: "mcq", marks: 1, q: "A fair six-sided die is rolled once. The probability that the result is even is", options: ["1/3", "1/2", "2/3", "1/6"], answer: 1,
      why: "Even outcomes {2, 4, 6}: 3 of 6 equally likely outcomes → 1/2." },
    { id: "s1t02-L1-2", level: 1, type: "mcq", marks: 1, q: "If P(A) = 0.3, then P(A^c) equals", options: ["0.3", "0.7", "0", "1"], answer: 1,
      why: "A and A^c are disjoint with union S, so P(A^c) = 1 − 0.3 = 0.7." },
    { id: "s1t02-L1-3", level: 1, type: "mcq", marks: 1, q: "A and B are mutually exclusive with P(A) = 0.2 and P(B) = 0.5. P(A ∪ B) equals", options: ["0.1", "0.7", "0.6", "0.3"], answer: 1,
      why: "Disjoint events add: 0.2 + 0.5 = 0.7." },
    { id: "s1t02-L1-4", level: 1, type: "mcq", marks: 1, q: "Which of the following is one of the Kolmogorov axioms of probability (not a derived property)?", options: ["P(A ∪ B) = P(A) + P(B) for all events A, B", "P(S) = 1", "P(A^c) = 1 − P(A)", "P(∅) = 0"], answer: 1,
      why: "P(S) = 1 is Axiom 2. The complement and empty-set rules are derived from the axioms; P(A ∪ B) = P(A) + P(B) holds only when A and B are disjoint." },
    { id: "s1t02-L1-5", level: 1, type: "nat", marks: 1, q: "A and B are independent with P(A) = 0.4 and P(B) = 0.5. P(A ∩ B) = ______.", answer: 0.2, tol: 0.001,
      why: "Independence: P(A∩B) = P(A)P(B) = 0.4 × 0.5 = 0.2." },
    { id: "s1t02-L1-6", level: 1, type: "mcq", marks: 1, q: "Two coins are tossed. The number of outcomes in the sample space is", options: ["2", "3", "4", "8"], answer: 2,
      why: "S = {HH, HT, TH, TT}: 4 ordered outcomes. '3' is the unordered count, whose outcomes are not equally likely." },

    // ---------- Level 2 ----------
    { id: "s1t02-L2-1", level: 2, type: "nat", marks: 1, q: "P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. P(A ∪ B) = ______.", answer: 0.7, tol: 0.001,
      why: "Union rule: 0.5 + 0.4 − 0.2 = 0.7." },
    { id: "s1t02-L2-2", level: 2, type: "mcq", marks: 1, q: "With P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2, the events A and B are", options: ["independent", "mutually exclusive", "dependent", "complementary"], answer: 0,
      why: "P(A)P(B) = 0.20 = P(A∩B), so they are independent. They are not disjoint since P(A∩B) ≠ 0." },
    { id: "s1t02-L2-3", level: 2, type: "nat", marks: 1, q: "P(A ∪ B) = 0.8, P(A) = 0.5, P(B) = 0.6. P(A ∩ B) = ______.", answer: 0.3, tol: 0.001,
      why: "P(A∩B) = P(A) + P(B) − P(A∪B) = 0.5 + 0.6 − 0.8 = 0.3." },
    { id: "s1t02-L2-4", level: 2, type: "mcq", marks: 1, q: "Two fair dice are rolled. The probability that the sum is 7 is", options: ["1/12", "1/6", "7/36", "1/9"], answer: 1,
      why: "Pairs summing to 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 of 36 → 1/6." },
    { id: "s1t02-L2-5", level: 2, type: "nat", marks: 1, q: "A and B are independent with P(A) = 0.3 and P(B) = 0.4. P(A ∪ B) = ______.", answer: 0.58, tol: 0.001,
      why: "P(A∩B) = 0.12, so P(A∪B) = 0.3 + 0.4 − 0.12 = 0.58." },
    { id: "s1t02-L2-6", level: 2, type: "mcq", marks: 1, q: "A and B are mutually exclusive, with P(A) > 0 and P(B) > 0. Then A and B are", options: ["independent", "dependent", "both independent and dependent", "neither; cannot be determined"], answer: 1,
      why: "P(A∩B) = 0 but P(A)P(B) > 0, so the independence equation fails: dependent." },
    { id: "s1t02-L2-7", level: 2, type: "msq", marks: 2, q: "Which of the following are TRUE for all events A and B?", options: ["P(A ∩ B) ≤ min(P(A), P(B))", "P(A ∪ B) ≤ P(A) + P(B)", "P(A ∩ B) ≥ P(A) + P(B) − 1", "P(A ∪ B) = P(A) + P(B)"], answer: [0, 1, 2],
      why: "The first three are monotonicity, Boole's inequality and Bonferroni's bound. The last holds only for disjoint events." },

    // ---------- Level 3 ----------
    { id: "s1t02-L3-1", level: 3, type: "nat", marks: 1, q: "Three fair coins are tossed. The probability of getting at least one head is ______. (Answer to 3 decimal places.)", answer: 0.875, tol: 0.002,
      why: "1 − P(all tails) = 1 − 1/8 = 7/8 = 0.875." },
    { id: "s1t02-L3-2", level: 3, type: "mcq", marks: 1, q: "A card is drawn from a standard 52-card deck. The probability that it is a king or a heart is", options: ["17/52", "4/13", "1/4", "15/52"], answer: 1,
      why: "P(K) + P(heart) − P(K of hearts) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13." },
    { id: "s1t02-L3-3", level: 3, type: "nat", marks: 2, q: "P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. The probability that exactly one of A, B occurs is ______.", answer: 0.5, tol: 0.001,
      why: "P(A) + P(B) − 2P(A∩B) = 0.5 + 0.4 − 0.4 = 0.5." },
    { id: "s1t02-L3-4", level: 3, type: "mcq", marks: 2, q: "A and B are independent with P(A) = 0.6 and P(B) = 0.5. P(A^c ∩ B^c) equals", options: ["0.1", "0.2", "0.3", "0.8"], answer: 1,
      why: "Complements of independent events are independent: 0.4 × 0.5 = 0.2. Check: 1 − P(A∪B) = 1 − (0.6+0.5−0.3) = 0.2." },
    { id: "s1t02-L3-5", level: 3, type: "nat", marks: 2, q: "Two fair dice are rolled. The probability that the maximum of the two numbers is exactly 4 is ______. (Answer to 3 decimal places.)", answer: 0.194, tol: 0.003,
      why: "P(max ≤ 4) − P(max ≤ 3) = 16/36 − 9/36 = 7/36 ≈ 0.194." },
    { id: "s1t02-L3-6", level: 3, type: "mcq", marks: 2, q: "Events A, B, C satisfy P(A) = P(B) = P(C) = 0.4, P(A∩B) = P(B∩C) = P(A∩C) = 0.1, and P(A∩B∩C) = 0.05. P(A ∪ B ∪ C) equals", options: ["0.85", "0.90", "0.95", "1.00"], answer: 2,
      why: "Inclusion–exclusion: 1.2 − 0.3 + 0.05 = 0.95." },
    { id: "s1t02-L3-7", level: 3, type: "msq", marks: 2, q: "A fair die is rolled. Let A = {1, 2}, B = {2, 3}, C = {2, 4, 6}. Which pairs of events are independent?", options: ["A and B", "A and C", "B and C", "None of the pairs"], answer: [1, 2],
      why: "P(A) = P(B) = 1/3, P(C) = 1/2. P(A∩B) = 1/6 ≠ 1/9 → dependent. P(A∩C) = P({2}) = 1/6 = (1/3)(1/2) → independent. P(B∩C) = 1/6 = (1/3)(1/2) → independent." },

    // ---------- Level 4 ----------
    { id: "s1t02-L4-1", level: 4, type: "nat", marks: 2, q: "Three people are chosen at random. Assuming birth months are independent and equally likely over 12 months, the probability that at least two of them share a birth month is ______. (3 decimal places)", answer: 0.236, tol: 0.003,
      why: "P(all different) = (12·11·10)/12^3 = 1320/1728 ≈ 0.764. Complement ≈ 0.236." },
    { id: "s1t02-L4-2", level: 4, type: "mcq", marks: 2, q: "Two fair coins are tossed. Let A = 'first coin is heads', B = 'second coin is heads', C = 'both coins show the same face'. Then A, B, C are", options: ["mutually independent", "pairwise independent but not mutually independent", "not even pairwise independent", "mutually exclusive"], answer: 1,
      why: "Each event has probability 1/2 and each pairwise intersection 1/4, but P(A∩B∩C) = P(HH) = 1/4 ≠ 1/8." },
    { id: "s1t02-L4-3", level: 4, type: "nat", marks: 2, q: "A fair coin is tossed 4 times. The probability that no two consecutive tosses are both heads is ______. (3 decimal places)", answer: 0.5, tol: 0.002,
      why: "Strings with no two consecutive H's: 2, 3, 5, 8 for n = 1..4. So 8/16 = 0.5." },
    { id: "s1t02-L4-4", level: 4, type: "mcq", marks: 1, q: "If A and B are independent, which of the following pairs are also independent?", options: ["Only A and B^c", "Only A^c and B^c", "Both (A, B^c) and (A^c, B^c)", "Neither pair"], answer: 2,
      why: "P(A∩B^c) = P(A) − P(A∩B) = P(A)(1 − P(B)); applying the same step again gives P(A^c∩B^c) = P(A^c)P(B^c)." },
    { id: "s1t02-L4-5", level: 4, type: "nat", marks: 2, q: "An urn has 5 red and 3 blue balls. Two balls are drawn without replacement. The probability that both are the same colour is ______. (3 decimal places)", answer: 0.464, tol: 0.003,
      why: "[C(5,2) + C(3,2)] / C(8,2) = (10 + 3)/28 = 13/28 ≈ 0.464." },
    { id: "s1t02-L4-6", level: 4, type: "mcq", marks: 2, q: "P(A) = 0.7 and P(B) = 0.6. The minimum possible value of P(A ∩ B) is", options: ["0", "0.3", "0.42", "0.6"], answer: 1,
      why: "P(A∪B) ≤ 1 ⇒ P(A∩B) ≥ 0.7 + 0.6 − 1 = 0.3. (0.42 is the independent case, not the minimum.)" },
    { id: "s1t02-L4-7", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: [
        "If A ⊆ B then P(A) ≤ P(B)",
        "If P(A) = 0 then A = ∅",
        "If A and B are independent and mutually exclusive, then P(A) = 0 or P(B) = 0",
        "P(A ∪ B ∪ C) ≤ P(A) + P(B) + P(C)"
      ], answer: [0, 2, 3],
      why: "'P(A) = 0 ⇒ A = ∅' is false: a continuous random variable hits any single value with probability 0 though the event is non-empty. Independent and mutually exclusive: P(A)P(B) = P(A∩B) = 0 forces one factor to be 0. A ⊆ B ⇒ P(A) ≤ P(B) is monotonicity; the union bound is Boole's inequality." },

    // ---------- Level 5 boss ----------
    { id: "s1t02-L5-1", level: 5, type: "mcq", marks: 1, q: "A fair die is rolled twice. The probability that the first roll is strictly less than the second is", options: ["1/2", "5/12", "7/12", "1/6"], answer: 1,
      why: "Ties: 6/36. The remaining 30 outcomes split evenly: 15/36 = 5/12." },
    { id: "s1t02-L5-2", level: 5, type: "nat", marks: 1, q: "P(A) = 0.45, P(B) = 0.35, P(A ∩ B) = 0.15. P(A^c ∩ B^c) = ______.", answer: 0.35, tol: 0.002,
      why: "1 − P(A∪B) = 1 − (0.45 + 0.35 − 0.15) = 1 − 0.65 = 0.35." },
    { id: "s1t02-L5-3", level: 5, type: "nat", marks: 2, q: "A system has 3 independent components, each working with probability 0.9. The system works if at least 2 components work. The probability that the system works is ______. (3 decimal places)", answer: 0.972, tol: 0.002,
      why: "Exactly 2: C(3,2)(0.9)^2(0.1) = 0.243. All 3: 0.729. Total 0.972." },
    { id: "s1t02-L5-4", level: 5, type: "mcq", marks: 2, q: "The letters of the word DATA are arranged in a random order. The probability that the two A's are adjacent is", options: ["1/3", "1/2", "1/4", "2/3"], answer: 1,
      why: "Distinct arrangements: 4!/2! = 12. With AA glued: 3! = 6. Probability 6/12 = 1/2." },
    { id: "s1t02-L5-5", level: 5, type: "nat", marks: 2, q: "Two fair dice are rolled. The probability that the sum is a prime number is ______. (3 decimal places)", answer: 0.417, tol: 0.003,
      why: "Prime sums 2, 3, 5, 7, 11 occur in 1 + 2 + 4 + 6 + 2 = 15 ways out of 36 → 15/36 ≈ 0.417." },
    { id: "s1t02-L5-6", level: 5, type: "mcq", marks: 1, q: "P(A) = 0.3, P(B) = 0.6 and P(A ∪ B) = 0.72. The events A and B are", options: ["mutually exclusive", "independent", "dependent", "such that A ⊆ B"], answer: 1,
      why: "P(A∩B) = 0.3 + 0.6 − 0.72 = 0.18 = 0.3 × 0.6, so independent." },
    { id: "s1t02-L5-7", level: 5, type: "nat", marks: 2, q: "A fair coin is tossed until the first head appears, with a maximum of 4 tosses. The probability that the experiment ends within the first 3 tosses is ______. (3 decimal places)", answer: 0.875, tol: 0.002,
      why: "It fails to end in 3 tosses only if the first three are all tails: 1 − (1/2)^3 = 0.875." },
    { id: "s1t02-L5-8", level: 5, type: "msq", marks: 2, q: "A point (x, y) is chosen uniformly at random in the unit square [0,1]×[0,1]. Let A = {x < 0.5}, B = {y < 0.5}, C = {x + y < 1}. Which statements are TRUE?", options: [
        "A and B are independent",
        "A and C are independent",
        "B and C are independent",
        "A, B and C are mutually independent"
      ], answer: [0],
      why: "P(A) = P(B) = P(C) = 1/2. P(A∩B) = 1/4 = P(A)P(B). But P(A∩C) = area under x+y<1 with x<0.5 = 0.375 ≠ 0.25, and by symmetry the same for B and C. So only A, B are independent." }
  ]
};

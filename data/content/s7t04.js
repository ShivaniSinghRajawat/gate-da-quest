// Topic pack: s7t04 Propositional and predicate logic  (Standard tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s7t04"] = {
  id: "s7t04",
  title: "Propositional and predicate logic",
  whyItMatters: "Logic questions in GATE DA are short and exact: is this formula a tautology, how many models does it have, does the knowledge base entail the query, what is the CNF, which first-order sentence says 'every student likes some course'. The tools are truth tables, a dozen equivalences, resolution, and careful quantifier reading.",

  surveyQuestions: [
    "What are the connectives, and how are implication, biconditional and XOR defined by truth tables?",
    "What do satisfiable, valid (tautology), unsatisfiable and entailment (KB ⊨ α) mean, and how are they related?",
    "Which equivalences convert any formula to CNF, and how does resolution refute KB ∧ ¬α?",
    "What are modus ponens, modus tollens and the common fallacies?",
    "How do ∀ and ∃ combine with → and ∧, and why do ∀x(P(x) → Q(x)) and ∃x(P(x) ∧ Q(x)) have the right shape?",
    "How are quantifiers negated, and why does the order ∀x∃y versus ∃y∀x matter?"
  ],

  mindmap: {
    label: "Logic",
    children: [
      { label: "Propositional syntax & semantics", children: [
        { label: "¬ ∧ ∨ → ↔ ⊕; precedence ¬, ∧, ∨, →, ↔" },
        { label: "p → q false only for p = T, q = F" },
        { label: "model = truth assignment making a sentence true" },
        { label: "n variables ⇒ 2ⁿ rows" }
      ]},
      { label: "Properties", children: [
        { label: "valid: true in all models; satisfiable: true in ≥ 1" },
        { label: "unsatisfiable: no model; α valid ⇔ ¬α unsatisfiable" },
        { label: "KB ⊨ α iff every model of KB satisfies α" },
        { label: "deduction theorem: KB ⊨ α iff KB → α valid" },
        { label: "KB ⊨ α iff KB ∧ ¬α unsatisfiable" }
      ]},
      { label: "Equivalences", children: [
        { label: "p → q ≡ ¬p ∨ q ≡ ¬q → ¬p" },
        { label: "De Morgan; distributivity; double negation" },
        { label: "p ↔ q ≡ (p → q) ∧ (q → p)" },
        { label: "¬(p → q) ≡ p ∧ ¬q" },
        { label: "CNF: conjunction of clauses; DNF; Horn clauses" }
      ]},
      { label: "Inference", children: [
        { label: "modus ponens: p, p → q ⊢ q" },
        { label: "modus tollens: ¬q, p → q ⊢ ¬p" },
        { label: "fallacies: affirming the consequent, denying the antecedent" },
        { label: "resolution: (A ∨ p), (B ∨ ¬p) ⊢ A ∨ B; refutation-complete" },
        { label: "forward/backward chaining for Horn KBs" },
        { label: "sound vs complete" }
      ]},
      { label: "Predicate (first-order) logic", children: [
        { label: "constants, variables, predicates, functions, ∀, ∃" },
        { label: "∀x (P(x) → Q(x)) 'all P are Q'" },
        { label: "∃x (P(x) ∧ Q(x)) 'some P is Q'" },
        { label: "¬∀x P ≡ ∃x ¬P; ¬∃x P ≡ ∀x ¬P" },
        { label: "∀x∃y ≠ ∃y∀x" },
        { label: "free vs bound variables; unification; Skolemisation" }
      ]}
    ]
  },

  notes: [
    { cue: "Propositional semantics", items: [
      { t: "def", x: "Atoms p, q, … are true or false; connectives: ¬ (not), ∧ (and), ∨ (inclusive or), → (implies), ↔ (iff), ⊕ (xor). Implication p → q is FALSE only when p is true and q is false; so a false antecedent makes it true ('vacuous truth'). p ↔ q is true when both agree; p ⊕ q when they differ. Precedence: ¬ binds tightest, then ∧, ∨, →, ↔. A MODEL of a sentence is an assignment to its atoms that makes it true; with n atoms there are 2ⁿ assignments." },
      { t: "example", x: "(p ∧ q) → r is false only in the single row p = q = T, r = F, so it has 7 models out of 8. (p ∨ q) → r is false when r = F and at least one of p, q is T (3 rows): 5 models. p ⊕ q ⊕ r is true when an odd number of atoms are true: 4 models. (p ↔ q) ∧ (q ∨ r): p = q = T with any r (2 rows) or p = q = F with r = T (1 row): 3 models." },
      { t: "trap", x: "p → q is not the same as q → p (converse) but IS equivalent to ¬q → ¬p (contrapositive). 'p only if q' means p → q; 'p if q' means q → p; 'p unless q' means ¬q → p. Implication is not associative: p → (q → r) and (p → q) → r differ (they disagree when p is false and r is false)." }
    ]},
    { cue: "Validity, satisfiability, entailment", items: [
      { t: "def", x: "A sentence is VALID (a tautology) if true in every model, SATISFIABLE if true in at least one, UNSATISFIABLE (a contradiction) if true in none. α is valid iff ¬α is unsatisfiable. A knowledge base KB ENTAILS α (KB ⊨ α) iff every model of KB is a model of α. Deduction theorem: KB ⊨ α iff (KB → α) is valid iff KB ∧ ¬α is unsatisfiable — the basis of proof by refutation. An unsatisfiable KB entails everything; a valid sentence is entailed by everything." },
      { t: "example", x: "((p → q) ∧ (q → r)) → (p → r) is valid (hypothetical syllogism). (p → q) → p is satisfiable but not valid (false when p = F). (p → q) ∧ ¬q ∧ p is unsatisfiable. KB = {p → q, q → r, p} entails r: the only model of KB has p = q = r = T. KB = {p ∨ q} does NOT entail p: the model p = F, q = T satisfies KB but not p." },
      { t: "trap", x: "Entailment is about models, not about what a particular proof system derives; a SOUND inference rule derives only entailed sentences, a COMPLETE one derives every entailed sentence. Truth tables decide propositional entailment in O(2ⁿ); SAT is NP-complete, but Horn-clause KBs are decidable in linear time by forward chaining." }
    ]},
    { cue: "Equivalences, normal forms, inference rules", items: [
      { t: "formula", x: "Key equivalences: p → q ≡ ¬p ∨ q ≡ ¬q → ¬p; ¬(p → q) ≡ p ∧ ¬q; p ↔ q ≡ (p → q) ∧ (q → p) ≡ (p ∧ q) ∨ (¬p ∧ ¬q); De Morgan ¬(p ∧ q) ≡ ¬p ∨ ¬q, ¬(p ∨ q) ≡ ¬p ∧ ¬q; distributivity p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r); absorption p ∨ (p ∧ q) ≡ p. CNF = conjunction of clauses (disjunctions of literals): eliminate ↔ and →, push ¬ inward, distribute ∨ over ∧. DNF = disjunction of conjunctions. A Horn clause has at most one positive literal (facts and rules)." },
      { t: "example", x: "CNF of (p → q) → r: ¬(¬p ∨ q) ∨ r ≡ (p ∧ ¬q) ∨ r ≡ (p ∨ r) ∧ (¬q ∨ r) — two clauses. CNF of p ↔ q: (¬p ∨ q) ∧ (¬q ∨ p). CNF of ¬(p ∧ (q → r)): ¬p ∨ ¬(¬q ∨ r) ≡ ¬p ∨ (q ∧ ¬r) ≡ (¬p ∨ q) ∧ (¬p ∨ ¬r)." },
      { t: "formula", x: "Inference rules: modus ponens (p, p → q ⊢ q); modus tollens (¬q, p → q ⊢ ¬p); hypothetical syllogism (p → q, q → r ⊢ p → r); disjunctive syllogism (p ∨ q, ¬p ⊢ q); and-elimination; resolution: from clauses (A ∨ p) and (B ∨ ¬p) derive (A ∨ B). Fallacies (NOT valid): affirming the consequent (q, p → q ⊬ p) and denying the antecedent (¬p, p → q ⊬ ¬q). Resolution is sound and refutation-complete: KB ⊨ α iff resolution derives the empty clause from CNF(KB ∧ ¬α)." },
      { t: "example", x: "Prove KB = {p → q, q → r, p} ⊨ r by resolution. Clauses: ¬p ∨ q, ¬q ∨ r, p, and the negated goal ¬r. Resolve p with ¬p ∨ q → q; q with ¬q ∨ r → r; r with ¬r → empty clause □. Hence KB ⊨ r. Resolving ¬p ∨ q and ¬q ∨ r directly gives ¬p ∨ r (hypothetical syllogism)." }
    ]},
    { cue: "Predicate logic", items: [
      { t: "def", x: "First-order logic adds objects, predicates (relations) P(x, y), functions f(x), constants, and the quantifiers ∀ (for all) and ∃ (there exists) over variables. A variable is BOUND if a quantifier captures it, otherwise FREE; a sentence has no free variables. Universal statements pair with →: 'all students are clever' is ∀x (Student(x) → Clever(x)); existential statements pair with ∧: 'some student is clever' is ∃x (Student(x) ∧ Clever(x)). The wrong pairings say something else: ∀x (Student(x) ∧ Clever(x)) claims everything is a clever student; ∃x (Student(x) → Clever(x)) is true as soon as any non-student exists." },
      { t: "formula", x: "Quantifier negation: ¬∀x P(x) ≡ ∃x ¬P(x); ¬∃x P(x) ≡ ∀x ¬P(x). So 'not every student passed' is ∃x (Student(x) ∧ ¬Passed(x)), and 'no student failed' is ∀x (Student(x) → ¬Failed(x)) ≡ ¬∃x (Student(x) ∧ Failed(x)). Quantifier order: ∀x ∃y Loves(x, y) ('everyone loves someone') is weaker than ∃y ∀x Loves(x, y) ('there is someone whom everyone loves'); the second implies the first, not conversely. Same-type quantifiers commute: ∀x∀y ≡ ∀y∀x." },
      { t: "example", x: "'Every student likes some course': ∀x (Student(x) → ∃y (Course(y) ∧ Likes(x, y))). 'There is a course that every student likes': ∃y (Course(y) ∧ ∀x (Student(x) → Likes(x, y))). 'Exactly one' needs equality: ∃x (P(x) ∧ ∀y (P(y) → y = x)). 'At least two': ∃x∃y (P(x) ∧ P(y) ∧ x ≠ y)." },
      { t: "trap", x: "Inference in FOL: universal instantiation (∀x P(x) ⊢ P(c)), existential instantiation (∃x P(x) ⊢ P(k) for a NEW constant k — a Skolem constant), generalisation. Unification finds a substitution making two atoms identical: {x/John, y/Mother(John)} unifies Knows(John, y) with Knows(x, Mother(x)); Knows(x, x) and Knows(a, b) with a ≠ b fail (occurs-check issues aside). Skolemisation replaces ∃y inside ∀x by a function f(x). FOL entailment is semi-decidable: provable when true, may run forever when false." }
    ]}
  ],

  summary: "p → q false only for T → F; ≡ ¬p ∨ q ≡ ¬q → ¬p; ¬(p → q) ≡ p ∧ ¬q; → is not associative. Valid / satisfiable / unsatisfiable; α valid ⇔ ¬α unsat; KB ⊨ α ⇔ KB → α valid ⇔ KB ∧ ¬α unsat; sound vs complete. Equivalences: De Morgan, distributivity, ↔ as two implications; CNF via eliminate ↔/→, push ¬ in, distribute. Rules: MP, MT, hypothetical & disjunctive syllogism, resolution (sound, refutation-complete); fallacies: affirming the consequent, denying the antecedent. FOL: ∀ with →, ∃ with ∧; ¬∀ ≡ ∃¬, ¬∃ ≡ ∀¬; ∃y∀x ⇒ ∀x∃y (not conversely); free vs bound; UI/EI (new constant), unification, Skolem functions; semi-decidable.",

  examples: [
    { q: "How many models does (p ∨ q) ∧ (¬p ∨ r) ∧ (¬q ∨ ¬r) have over {p, q, r}?",
      a: "Case p = T: need r = T (second clause), then ¬q (third): q = F → (T, F, T) ✓. Case p = F: need q = T (first), then ¬r (third): r = F → (F, T, F) ✓. Two models." },
    { q: "Is ((p → q) ∧ ¬p) → ¬q valid? Classify the inference it encodes.",
      a: "It is denying the antecedent. Counter-model: p = F, q = T makes (p → q) ∧ ¬p true and ¬q false, so the implication is false there: not valid (satisfiable but not a tautology)." },
    { q: "Translate: (a) 'Every dog chases some cat'; (b) 'Some cat is chased by every dog'; (c) 'No dog chases itself'. Then negate (a).",
      a: "(a) ∀x (Dog(x) → ∃y (Cat(y) ∧ Chases(x, y))). (b) ∃y (Cat(y) ∧ ∀x (Dog(x) → Chases(x, y))). (c) ∀x (Dog(x) → ¬Chases(x, x)). ¬(a): ∃x (Dog(x) ∧ ∀y (Cat(y) → ¬Chases(x, y))) — some dog chases no cat." }
  ],

  videos: [
    { title: "NPTEL — Discrete Mathematics (IIT Ropar / IIT Madras): propositional logic, predicate logic, rules of inference", url: "https://onlinecourses.nptel.ac.in/noc22_cs123/preview", note: "Truth tables, equivalences and quantifier translation in exam style." },
    { title: "NPTEL — Artificial Intelligence: Knowledge Representation and Reasoning (Khemani)", url: "https://onlinecourses.nptel.ac.in/noc21_cs45/preview", note: "Resolution, Horn clauses, FOL inference." },
    { title: "UC Berkeley CS188 / Russell & Norvig AIMA chapters 7–9 lecture material (propositional & first-order logic)", url: "https://inst.eecs.berkeley.edu/~cs188/", note: "Entailment, model checking, resolution refutation." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'logic: propositional, predicate'." }
  ],

  flashcards: [
    { f: "When is p → q false?", b: "only when p is true and q is false" },
    { f: "Implication as a disjunction / contrapositive", b: "p → q ≡ ¬p ∨ q ≡ ¬q → ¬p" },
    { f: "Negation of an implication", b: "¬(p → q) ≡ p ∧ ¬q" },
    { f: "Valid vs satisfiable vs unsatisfiable", b: "true in all / at least one / no models" },
    { f: "KB ⊨ α (entailment)", b: "every model of KB is a model of α ⇔ KB ∧ ¬α unsatisfiable ⇔ KB → α valid" },
    { f: "Sound vs complete inference", b: "derives only entailed sentences / derives every entailed sentence" },
    { f: "Modus ponens / modus tollens", b: "p, p → q ⊢ q  /  ¬q, p → q ⊢ ¬p" },
    { f: "Two classic fallacies", b: "affirming the consequent (q, p → q ⊬ p); denying the antecedent (¬p, p → q ⊬ ¬q)" },
    { f: "Resolution rule", b: "(A ∨ p), (B ∨ ¬p) ⊢ (A ∨ B); refutation-complete on CNF" },
    { f: "CNF conversion steps", b: "eliminate ↔ and →; push ¬ inward (De Morgan); distribute ∨ over ∧" },
    { f: "Horn clause", b: "a clause with at most one positive literal; forward chaining is linear-time" },
    { f: "'All P are Q' / 'Some P is Q' in FOL", b: "∀x (P(x) → Q(x))  /  ∃x (P(x) ∧ Q(x))" },
    { f: "Quantifier negation", b: "¬∀x P ≡ ∃x ¬P;  ¬∃x P ≡ ∀x ¬P" },
    { f: "∀x∃y vs ∃y∀x", b: "∃y∀x implies ∀x∃y; the converse fails" },
    { f: "Existential instantiation", b: "∃x P(x) ⊢ P(k) for a NEW (Skolem) constant k" }
  ],

  questions: [
    // ---------- Level 1 (6) ----------
    { id: "s7t04-L1-1", level: 1, type: "mcq", marks: 1, q: "p → q is false exactly when", options: ["p is false and q is true", "both are false", "both are true", "p is true and q is false"], answer: 3,
      why: "The one failing row of the implication table." },
    { id: "s7t04-L1-2", level: 1, type: "mcq", marks: 1, q: "p → q is logically equivalent to", options: ["q → p", "¬p ∨ q", "¬p ∧ q", "p ∨ ¬q"], answer: 1,
      why: "Same truth table." },
    { id: "s7t04-L1-3", level: 1, type: "nat", marks: 1, q: "A truth table for a formula with 4 propositional variables has ______ rows.", answer: 16, tol: 0.001,
      why: "Each variable is true or false independently: 2⁴ = 16 assignments." },
    { id: "s7t04-L1-4", level: 1, type: "mcq", marks: 1, q: "A formula true in every interpretation is called", options: ["a Horn clause", "satisfiable", "valid (a tautology)", "a contradiction"], answer: 2,
      why: "Valid = true in all models." },
    { id: "s7t04-L1-5", level: 1, type: "mcq", marks: 1, q: "'Every student is clever' in first-order logic is", options: ["∀x (Student(x) → Clever(x))", "∃x (Student(x) ∧ Clever(x))", "∀x (Student(x) ∧ Clever(x))", "∃x (Student(x) → Clever(x))"], answer: 0,
      why: "Universal statements pair with implication." },
    { id: "s7t04-L1-6", level: 1, type: "nat", marks: 1, q: "The formula p → (q ∧ r) has ______ models over {p, q, r}.", answer: 5, tol: 0.001,
      why: "False only when p = T and q ∧ r fails (3 rows); 8 − 3 = 5." },

    // ---------- Level 2 (7) ----------
    { id: "s7t04-L2-1", level: 2, type: "mcq", marks: 1, q: "The inference 'q is true; p → q; therefore p' is", options: ["modus ponens (valid)", "denying the antecedent (invalid)", "affirming the consequent (invalid)", "modus tollens (valid)"], answer: 2,
      why: "q can be true for other reasons." },
    { id: "s7t04-L2-2", level: 2, type: "mcq", marks: 1, q: "¬∀x P(x) is equivalent to", options: ["∀x ¬P(x)", "∃x ¬P(x)", "∃x P(x)", "¬∃x P(x)"], answer: 1,
      why: "Not everything has P ⇔ something lacks P." },
    { id: "s7t04-L2-3", level: 2, type: "nat", marks: 1, q: "The formula p → (q ∨ r) has ______ models over {p, q, r}.", answer: 7, tol: 0.001,
      why: "False only at p = T, q = F, r = F." },
    { id: "s7t04-L2-4", level: 2, type: "mcq", marks: 1, q: "The contrapositive of p → q is", options: ["¬q → ¬p", "q → p", "¬p → ¬q", "¬p ∨ ¬q"], answer: 0,
      why: "And it is equivalent to the original." },
    { id: "s7t04-L2-5", level: 2, type: "mcq", marks: 1, q: "'Some cat is black' is correctly written as", options: ["∀x (Cat(x) ∧ Black(x))", "∃x (Cat(x) → Black(x))", "∀x (Cat(x) → Black(x))", "∃x (Cat(x) ∧ Black(x))"], answer: 3,
      why: "Existential statements pair with conjunction; the → version is true whenever a non-cat exists." },
    { id: "s7t04-L2-6", level: 2, type: "nat", marks: 1, q: "The number of models of (p ⊕ q) ∧ r (⊕ = exclusive or) over {p, q, r} is ______.", answer: 2, tol: 0.001,
      why: "r must be true and exactly one of p, q true: (T, F, T) and (F, T, T)." },
    { id: "s7t04-L2-7", level: 2, type: "msq", marks: 2, q: "Which inference rules are VALID?", options: ["p → q, q → r ⊢ p → r", "p ∨ q, ¬p ⊢ q", "¬p, p → q ⊢ ¬q", "¬q, p → q ⊢ ¬p"], answer: [0, 1, 3],
      why: "The third is denying the antecedent." },

    // ---------- Level 3 (7) ----------
    { id: "s7t04-L3-1", level: 3, type: "nat", marks: 2, q: "The number of models of (p ∨ q) ∧ (¬p ∨ r) ∧ (¬q ∨ r) over {p, q, r} is ______.", answer: 3, tol: 0.001,
      why: "If r = F both p and q are forced false, contradicting p ∨ q; so r = T, and then any of the 3 assignments with p ∨ q true works." },
    { id: "s7t04-L3-2", level: 3, type: "mcq", marks: 2, q: "The CNF of (p ∨ q) → r is", options: ["¬p ∨ ¬q ∨ r", "(¬p ∧ ¬q) ∨ r", "(p ∨ r) ∧ (q ∨ r)", "(¬p ∨ r) ∧ (¬q ∨ r)"], answer: 3,
      why: "(p ∨ q) → r ≡ ¬(p ∨ q) ∨ r ≡ (¬p ∧ ¬q) ∨ r — a DNF; distributing ∨ over ∧ gives the CNF (¬p ∨ r) ∧ (¬q ∨ r). ¬p ∨ ¬q ∨ r is (p ∧ q) → r, a different formula." },
    { id: "s7t04-L3-3", level: 3, type: "mcq", marks: 2, q: "KB = {p ∨ q, ¬p ∨ r}. Which sentence is entailed by KB?", options: ["q", "q ∨ r", "r", "p"], answer: 1,
      why: "Resolving the two clauses on p gives q ∨ r; the others fail in some model of KB (e.g. p = F, q = T, r = F)." },
    { id: "s7t04-L3-4", level: 3, type: "nat", marks: 2, q: "The number of models of (a → b) ∧ (b → c) ∧ (c → a) over {a, b, c} is ______.", answer: 2, tol: 0.001,
      why: "The cycle forces a = b = c: all true or all false." },
    { id: "s7t04-L3-5", level: 3, type: "mcq", marks: 1, q: "Which statement about ∀x ∃y Loves(x, y) and ∃y ∀x Loves(x, y) is TRUE?", options: ["The second implies the first", "They are equivalent", "Neither implies the other", "The first implies the second"], answer: 0,
      why: "A universally loved person gives everyone someone to love; not conversely." },
    { id: "s7t04-L3-6", level: 3, type: "nat", marks: 2, q: "The formula (p → q) → q has ______ models over {p, q}.", answer: 3, tol: 0.001,
      why: "False only at p = F, q = F (p → q is then true while q is false); the other 3 rows satisfy it." },
    { id: "s7t04-L3-7", level: 3, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["α is valid iff ¬α is unsatisfiable", "KB ⊨ α iff KB ∧ ¬α is unsatisfiable", "A satisfiable KB entails every sentence", "A satisfiable sentence is always valid"], answer: [0, 1],
      why: "Only an UNSATISFIABLE KB entails everything; satisfiable needs one model, valid needs all." },

    // ---------- Level 4 (7) ----------
    { id: "s7t04-L4-1", level: 4, type: "mcq", marks: 2, q: "Resolution refutation proves KB ⊨ α by deriving the empty clause from", options: ["¬KB ∧ ¬α", "¬KB ∧ α", "CNF(KB) ∧ ¬α", "CNF(KB) ∧ α"], answer: 2,
      why: "Entailment ⇔ KB ∧ ¬α unsatisfiable." },
    { id: "s7t04-L4-2", level: 4, type: "nat", marks: 2, q: "Clauses: {¬p ∨ q, ¬q ∨ r, ¬r ∨ s, p, ¬s}. The minimum number of resolution steps needed to derive the empty clause is ______.", answer: 4, tol: 0.001,
      why: "p + (¬p ∨ q) → q; q + (¬q ∨ r) → r; r + (¬r ∨ s) → s; s + ¬s → □." },
    { id: "s7t04-L4-3", level: 4, type: "mcq", marks: 2, q: "The negation of ∀x (Bird(x) → ∃y (Worm(y) ∧ Eats(x, y))) is", options: ["∃x ¬Bird(x)", "∃x (Bird(x) ∧ ∀y (Worm(y) → ¬Eats(x, y)))", "∃x (Bird(x) → ∀y (Worm(y) ∧ ¬Eats(x, y)))", "∀x (Bird(x) ∧ ∃y (¬Worm(y) ∨ ¬Eats(x, y)))"], answer: 1,
      why: "¬∀ → ∃¬; ¬(A → B) ≡ A ∧ ¬B; ¬∃y (C ∧ D) ≡ ∀y (C → ¬D)." },
    { id: "s7t04-L4-4", level: 4, type: "mcq", marks: 2, q: "Which formula says 'at least two objects have property P'?", options: ["∃x (P(x) ∧ ∀y (P(y) → y = x))", "∃x ∃y (P(x) ∧ P(y) ∧ x ≠ y)", "∃x ∃y (P(x) ∧ P(y))", "∀x ∀y ((P(x) ∧ P(y)) → x ≠ y)"], answer: 1,
      why: "Two witnesses that are provably distinct. Without x ≠ y both variables may name the same object (∃x ∃y (P(x) ∧ P(y)) just says 'at least one'); ∃x (P(x) ∧ ∀y (P(y) → y = x)) says 'exactly one'." },
    { id: "s7t04-L4-5", level: 4, type: "nat", marks: 2, q: "The number of models of (p ↔ q) ∨ (q ∧ r) over {p, q, r} is ______.", answer: 5, tol: 0.001,
      why: "p ↔ q holds in 4 rows (p = q, r free); q ∧ r adds the one row with p ≠ q, namely p = F, q = T, r = T." },
    { id: "s7t04-L4-6", level: 4, type: "mcq", marks: 2, q: "Which pair of atoms CANNOT be unified?", options: ["R(x, g(y)) and R(c, g(d))", "P(f(x)) and P(y)", "Likes(x, x) and Likes(Ann, Bob)", "Loves(x, Father(x)) and Loves(Tom, y)"], answer: 2,
      why: "x would have to be both Ann and Bob; the others unify with {x/c, y/d}, {y/f(x)}, {x/Tom, y/Father(Tom)}." },
    { id: "s7t04-L4-7", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["p → (q → r) and (p → q) → r are not equivalent", "¬(p ∧ q) ≡ ¬p ∨ ¬q", "Every clause with at most one positive literal is a Horn clause", "∃x (P(x) → Q(x)) is false whenever some object is not P"], answer: [0, 1, 2],
      why: "∃x (P(x) → Q(x)) is TRUE whenever some object is not P (vacuous implication)." },

    // ---------- Level 5 boss (8) ----------
    { id: "s7t04-L5-1", level: 5, type: "nat", marks: 1, q: "The number of models of p ∧ ¬q over {p, q, r} is ______.", answer: 2, tol: 0.001,
      why: "p = T, q = F, r free." },
    { id: "s7t04-L5-2", level: 5, type: "mcq", marks: 1, q: "¬∃x P(x) is equivalent to", options: ["∀x P(x)", "∃x ¬P(x)", "¬∀x P(x)", "∀x ¬P(x)"], answer: 3,
      why: "Nothing has P ⇔ everything lacks P." },
    { id: "s7t04-L5-3", level: 5, type: "mcq", marks: 2, q: "Which sentence is VALID?", options: ["(p → q) → (¬p → ¬q)", "((p → q) ∧ p) → q", "p → (p ∧ q)", "(p ∨ q) → (p ∧ q)"], answer: 1,
      why: "Modus ponens is a tautology; each other formula has a falsifying row: p = F, q = T for (p → q) → (¬p → ¬q), and p = T, q = F for p → (p ∧ q) and (p ∨ q) → (p ∧ q)." },
    { id: "s7t04-L5-4", level: 5, type: "nat", marks: 2, q: "The number of models of ¬(p → q) ∨ (r ∧ ¬r) over {p, q, r} is ______.", answer: 2, tol: 0.001,
      why: "r ∧ ¬r is always false; ¬(p → q) ≡ p ∧ ¬q: 2 rows (r free)." },
    { id: "s7t04-L5-5", level: 5, type: "mcq", marks: 2, q: "KB = {p → q, ¬q}. By modus tollens KB entails", options: ["p", "p ∧ q", "¬p", "q"], answer: 2,
      why: "If p held, q would follow, contradicting ¬q." },
    { id: "s7t04-L5-6", level: 5, type: "mcq", marks: 2, q: "'There is a book that every teacher has read' is", options: ["∃y (Book(y) ∧ ∀x (Teacher(x) → Read(x, y)))", "∀x (Teacher(x) → ∃y (Book(y) ∧ Read(x, y)))", "∃y ∀x (Book(y) → (Teacher(x) ∧ Read(x, y)))", "∀y (Book(y) → ∃x (Teacher(x) ∧ Read(x, y)))"], answer: 0,
      why: "∃ outside ∀: one fixed book read by all teachers; the ∀∃ order lets each teacher have a different book." },
    { id: "s7t04-L5-7", level: 5, type: "nat", marks: 2, q: "A formula over {p, q, r, s} is false in exactly 3 of its truth-table rows. Its number of models is ______.", answer: 13, tol: 0.001,
      why: "A formula with 4 variables has 16 rows; 16 − 3 false rows = 13 models." },
    { id: "s7t04-L5-8", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Resolution is refutation-complete for propositional logic", "First-order entailment is semi-decidable", "Existential instantiation must introduce a brand-new constant", "A Horn clause may have two positive literals"], answer: [0, 1, 2],
      why: "At most one positive literal is the definition of a Horn clause." }
  ]
};

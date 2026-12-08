// Topic pack: s5t01 ER model, relational model, relational algebra, tuple calculus  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s5t01"] = {
  id: "s5t01",
  title: "ER model, relational model, relational algebra, tuple calculus",
  whyItMatters: "Every DBMS question in GATE DA starts from the relational model: keys and superkeys, how an ER diagram becomes tables, and what a relational-algebra expression returns on a small instance. The algebra questions are pure computation on 4–6 row tables — reliable marks once the operators are automatic.",

  surveyQuestions: [
    "What is the difference between a superkey, a candidate key and a primary key, and how many tables does an ER diagram produce?",
    "How do cardinality (1:1, 1:N, M:N) and participation (total/partial) change the table mapping of a relationship?",
    "What do σ, π, ×, ⋈, ÷, ∪, −, ∩ and ρ return, and which are the five basic operators?",
    "Why is the result of π a set (duplicates removed) and how does that affect counts?",
    "How is division expressed with the basic operators, and what query does it answer?",
    "What is a safe tuple-relational-calculus expression, and how does it relate to relational algebra?"
  ],

  mindmap: {
    label: "ER & relational model",
    children: [
      { label: "ER model", children: [
        { label: "entity set, attributes (simple, composite, multivalued, derived)" },
        { label: "relationship set, degree, cardinality 1:1 / 1:N / M:N" },
        { label: "participation: total (double line) / partial" },
        { label: "weak entity: partial key + identifying relationship" },
        { label: "mapping: entity → table; M:N → own table; 1:N → FK on N side; multivalued → own table" }
      ]},
      { label: "Relational model", children: [
        { label: "relation = set of tuples; schema vs instance" },
        { label: "superkey ⊇ candidate key; primary key chosen; prime attribute" },
        { label: "foreign key: referential integrity" },
        { label: "entity integrity: PK not null" },
        { label: "number of superkeys with one CK of k attrs out of n: 2^(n−k)" }
      ]},
      { label: "Relational algebra", children: [
        { label: "basic: σ π × ∪ − ρ" },
        { label: "derived: ∩ ⋈ ÷ θ-join" },
        { label: "σ keeps rows; π keeps columns, removes duplicates" },
        { label: "natural join ⋈: equal common attributes, once" },
        { label: "|R × S| = |R|·|S|; 0 ≤ |R ⋈ S| ≤ |R|·|S|" },
        { label: "division: tuples related to ALL of S" },
        { label: "outer joins keep unmatched rows with NULLs" }
      ]},
      { label: "Tuple relational calculus", children: [
        { label: "{ t | P(t) } — declarative" },
        { label: "∃, ∀, ∧, ∨, ¬; safe expressions only" },
        { label: "equivalent in power to relational algebra" },
        { label: "domain calculus { <a,b> | … }" }
      ]}
    ]
  },

  notes: [
    { cue: "ER model and mapping to tables", items: [
      { t: "def", x: "An entity set becomes a table with one column per simple attribute (composite attributes are flattened into their components). A multivalued attribute becomes a separate table (entity key + value). A derived attribute is not stored. A weak entity has no key of its own: its table's primary key is the owner's key plus its partial key, and it has total participation in the identifying relationship." },
      { t: "formula", x: "Relationship mapping: M:N → a new table whose key is the union of both participating keys (plus descriptive attributes). 1:N → no new table; put the 1-side key as a foreign key in the N-side table. 1:1 → foreign key on either side (prefer the side with total participation). So an ER diagram with 4 strong entity sets, 1 weak entity set, 2 M:N and 3 1:N relationships needs 4 + 1 + 2 = 7 tables (minimum)." },
      { t: "example", x: "Student(roll, name) — Enrols — Course(code, title), M:N with attribute grade: tables Student, Course, Enrols(roll, code, grade) with PK {roll, code}. Department(dno) — Employs — Employee(eid), 1:N: Employee gets dno as a foreign key; no Employs table. A ternary relationship Supplies(Supplier, Part, Project), all M:N, maps to one table keyed by all three keys." },
      { t: "trap", x: "Total participation (double line) means every entity must take part at least once; it does not change the table count, but it forces a NOT NULL foreign key. Cardinality 1:N with total participation on the N side is the common 'every employee has a department' case. A relationship attribute on a 1:N relationship goes into the N-side table." }
    ]},
    { cue: "Keys and integrity", items: [
      { t: "def", x: "A superkey is any set of attributes that uniquely identifies a tuple; a candidate key is a minimal superkey; the primary key is the chosen candidate key; a prime attribute belongs to some candidate key. Entity integrity: no primary-key attribute may be NULL. Referential integrity: a foreign-key value must exist in the referenced relation's primary key (or be NULL)." },
      { t: "formula", x: "Counting superkeys: with n attributes and a single candidate key of k attributes, every superset of the key works: 2^(n − k) superkeys. With two disjoint single-attribute candidate keys A and B among n attributes, superkeys = 2^(n−1) + 2^(n−1) − 2^(n−2) (inclusion–exclusion). E.g. R(A, B, C, D) with A and B both keys: 8 + 8 − 4 = 12." },
      { t: "example", x: "R(P, Q, R, S, T) with candidate key {P, Q}: superkeys = 2^(5−2) = 8. If instead both P and {Q, R} are candidate keys: supersets of P = 16, supersets of {Q, R} = 8, both = 4 → 20." }
    ]},
    { cue: "Relational algebra operators", items: [
      { t: "def", x: "Five basic operators: selection σ_cond(R) (rows satisfying the condition), projection π_attrs(R) (columns, duplicates removed because relations are sets), Cartesian product R × S (every pair, |R|·|S| tuples), union R ∪ S and difference R − S (union-compatible operands), plus rename ρ. Derived: intersection R ∩ S = R − (R − S), natural join R ⋈ S = π(σ_{R.A = S.A}(R × S)) keeping the common attributes once, θ-join σ_θ(R × S), division." },
      { t: "formula", x: "Sizes: |σ(R)| ≤ |R|; |π(R)| ≤ |R|; |R × S| = |R|·|S|; 0 ≤ |R ⋈ S| ≤ |R|·|S| (if the join attribute is a key of S, |R ⋈ S| ≤ |R|); |R ∪ S| ≤ |R| + |S|; |R − S| ≥ |R| − |S|; |R ∩ S| ≤ min(|R|, |S|). The natural join of two relations with no common attribute is the Cartesian product." },
      { t: "example", x: "Emp(eid, dept): (1, A), (2, A), (3, B), (4, C) and Dept(dept, mgr): (A, 9), (B, 8), (D, 7). Emp ⋈ Dept has 3 tuples (eids 1, 2, 3). π_dept(Emp) has 3 tuples {A, B, C}; π_dept(Emp) − π_dept(Dept) = {C}. Left outer join Emp ⟕ Dept has 4 tuples (eid 4 with NULL mgr); right outer join has 4 (dept D with NULLs); full outer join has 5." },
      { t: "formula", x: "Division R(A, B) ÷ S(B) returns the A-values paired in R with EVERY B in S: R ÷ S = π_A(R) − π_A((π_A(R) × S) − R). 'Students who take all courses in S' is the classic use. Example: Takes = {(s1,c1), (s1,c2), (s2,c1), (s3,c1), (s3,c2), (s3,c3)}, S = {c1, c2}: result {s1, s3}." },
      { t: "trap", x: "π removes duplicates, so π_dept(Emp) can have fewer rows than Emp. σ and π commute only when the selection uses projected attributes. R ⋈ S on a key of S is a lookup; on no common attribute it explodes to R × S. Set difference is not commutative. 'Employees with no department' is π_eid(Emp) − π_eid(Emp ⋈ Dept), not a join." }
    ]},
    { cue: "Tuple relational calculus", items: [
      { t: "def", x: "A TRC query has the form { t | P(t) }: the set of tuples t for which the formula P is true. Formulas use ∃ and ∀ over tuple variables ranging over relations, with ∧, ∨, ¬ and comparisons. A query is SAFE when every result tuple is built from values in the database (no { t | ¬ R(t) }, which would be infinite). Safe TRC, domain calculus and relational algebra are equal in expressive power." },
      { t: "example", x: "'Names of employees who work in department 10': { t.name | t ∈ Emp ∧ t.dept = 10 }. 'Employees who work in every department listed in Dept': { e.eid | e ∈ Emp ∧ ∀ d ∈ Dept ( ∃ w ∈ Works ( w.eid = e.eid ∧ w.dept = d.dept ) ) } — the ∀ is the calculus form of division. ¬∃ expresses 'none': employees with no project: { e | e ∈ Emp ∧ ¬∃ w ∈ Works ( w.eid = e.eid ) }." },
      { t: "trap", x: "∀ x (P(x) → Q(x)) is the usual pattern; ∀ x (P(x) ∧ Q(x)) is almost always wrong (it asserts every tuple in the whole domain satisfies P). { t | t ∈ R ∨ t ∈ S } is safe (union); { t | ¬(t ∈ R) } is unsafe." }
    ]}
  ],

  summary: "ER → tables: entity → table, multivalued attribute → own table, weak entity keyed by owner key + partial key; M:N → new table keyed by both keys; 1:N → FK on the N side; 1:1 → FK on either side; total participation = NOT NULL FK, not an extra table. Keys: superkey ⊇ candidate (minimal) ⊇ primary; one CK of k attrs among n gives 2^(n−k) superkeys; two CKs need inclusion–exclusion. Algebra basics σ π × ∪ − ρ; ∩, ⋈, ÷ derived; π removes duplicates; |R × S| = |R||S|, 0 ≤ |R ⋈ S| ≤ |R||S|; division = 'related to all'; outer joins keep unmatched rows. TRC { t | P(t) }, safe expressions only, ∀ for division, ¬∃ for 'none', equal in power to algebra.",

  examples: [
    { q: "An ER diagram has entity sets Author (strong), Book (strong), Review (weak, owned by Book), a M:N relationship Writes(Author, Book) and a 1:N relationship Publishes(Publisher, Book) with Publisher another strong entity. Minimum number of tables?",
      a: "Strong entities: Author, Book, Publisher = 3; weak entity Review = 1; M:N Writes = 1; 1:N Publishes = 0 (publisher key goes into Book). Total 5." },
    { q: "R(A, B, C, D, E) has candidate keys {A} and {B, C}. How many superkeys does R have?",
      a: "Supersets of {A}: 2⁴ = 16. Supersets of {B, C}: 2³ = 8. Supersets of both {A, B, C}: 2² = 4. Total 16 + 8 − 4 = 20." },
    { q: "Student(sid, name): 5 rows; Enrol(sid, cid): 8 rows, every sid in Enrol exists in Student. How many rows in Student ⋈ Enrol, and in π_sid(Enrol) at most?",
      a: "sid is the key of Student, so each Enrol row matches exactly one Student row: 8 rows. π_sid(Enrol) has at most min(8, 5) = 5 distinct sids." }
  ],

  videos: [
    { title: "NPTEL — Database Management System (Partha Pratim Das, IIT Kharagpur): weeks 1–3, ER model, relational model, relational algebra", url: "https://onlinecourses.nptel.ac.in/noc22_cs91/preview", note: "The standard GATE preparation course for DBMS." },
    { title: "Stanford (edX) — Databases: Relational Databases and SQL (Jennifer Widom)", url: "https://www.edx.org/course/databases-5-sql", note: "Includes the relational-algebra mini-course with the operators worked on real tables." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'ER-model, relational model, relational algebra, tuple calculus'." }
  ],

  flashcards: [
    { f: "Superkey vs candidate key vs primary key", b: "any identifying set ⊇ minimal identifying set ⊇ the one chosen" },
    { f: "Superkeys with one candidate key of k attributes among n", b: "2^(n − k)" },
    { f: "ER mapping of an M:N relationship", b: "its own table, key = union of both entity keys" },
    { f: "ER mapping of a 1:N relationship", b: "foreign key on the N side; no new table" },
    { f: "Weak entity table key", b: "owner's primary key + partial (discriminator) key" },
    { f: "Multivalued attribute", b: "separate table (entity key, value)" },
    { f: "Five basic relational-algebra operators", b: "σ, π, ×, ∪, − (plus ρ rename)" },
    { f: "Does π remove duplicates?", b: "yes — relations are sets" },
    { f: "|R × S| and bounds on |R ⋈ S|", b: "|R|·|S|; between 0 and |R|·|S| (≤ |R| if joining on a key of S)" },
    { f: "Division R ÷ S means", b: "values of R related to EVERY tuple of S" },
    { f: "Left outer join keeps", b: "all left tuples, NULL-padding unmatched ones" },
    { f: "Safe TRC expression", b: "result built only from database values; { t | ¬R(t) } is unsafe" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s5t01-L1-1", level: 1, type: "mcq", marks: 1, q: "A candidate key is", options: ["an attribute that may be NULL", "any set of attributes that identifies a tuple", "a minimal superkey", "the foreign key of another relation"], answer: 2,
      why: "Candidate keys are superkeys with no redundant attribute; several may exist and one becomes the primary key." },
    { id: "s5t01-L1-2", level: 1, type: "mcq", marks: 1, q: "Which relational-algebra operator removes duplicate rows as a side effect?", options: ["σ (selection)", "× (product)", "ρ (rename)", "π (projection)"], answer: 3,
      why: "Projecting onto fewer columns can make tuples identical, and a relation is a set." },
    { id: "s5t01-L1-3", level: 1, type: "nat", marks: 1, q: "R has 6 tuples and S has 4 tuples. R × S has ______ tuples.", answer: 24, tol: 0.001,
      why: "Every tuple of R pairs with every tuple of S." },
    { id: "s5t01-L1-4", level: 1, type: "mcq", marks: 1, q: "In an ER diagram, a double line between an entity set and a relationship denotes", options: ["total participation", "a weak entity", "a multivalued attribute", "a one-to-one relationship"], answer: 0,
      why: "Every entity in the set must participate at least once." },
    { id: "s5t01-L1-5", level: 1, type: "nat", marks: 1, q: "Relation R(A, B, C, D, E, F) has the single candidate key {A, B}. The number of superkeys of R is ______.", answer: 16, tol: 0.001,
      why: "Any of the other 4 attributes may be added or not: 2⁴ = 16." },

    // ---------- Level 2 (6) ----------
    { id: "s5t01-L2-1", level: 2, type: "nat", marks: 1, q: "An ER diagram has 3 strong entity sets, 1 weak entity set, 2 many-to-many relationship sets and 2 one-to-many relationship sets. The minimum number of tables is ______.", answer: 6, tol: 0.001,
      why: "3 + 1 (weak) + 2 (M:N) = 6; the 1:N relationships are absorbed as foreign keys." },
    { id: "s5t01-L2-2", level: 2, type: "mcq", marks: 1, q: "In a 1:N relationship between Dept (1) and Emp (N), the relationship is represented by", options: ["a new table with both keys", "a foreign key in Emp referencing Dept", "a multivalued attribute in Dept", "a foreign key in Dept referencing Emp"], answer: 1,
      why: "Each employee has one department, so the department key fits in the employee row." },
    { id: "s5t01-L2-3", level: 2, type: "mcq", marks: 1, q: "R ∩ S can be written using only basic operators as", options: ["R − (R − S)", "(R × S) − S", "π(R) − π(S)", "R ∪ (S − R)"], answer: 0,
      why: "Removing from R everything that is not in S leaves what is in both." },
    { id: "s5t01-L2-4", level: 2, type: "nat", marks: 1, q: "Emp(eid, dept) has 9 tuples. dept is a foreign key referencing Dept(dept, name), which has 4 tuples, and no dept value in Emp is NULL. Emp ⋈ Dept has ______ tuples.", answer: 9, tol: 0.001,
      why: "Each employee matches exactly one department row." },
    { id: "s5t01-L2-5", level: 2, type: "mcq", marks: 1, q: "A weak entity set's table has as its primary key", options: ["a system-generated surrogate only", "the owner entity's key together with its partial key", "the owner entity's key only", "its partial key alone"], answer: 1,
      why: "The partial key identifies the weak entity only within its owner." },
    { id: "s5t01-L2-6", level: 2, type: "msq", marks: 2, q: "Which of the following are TRUE about relational algebra?", options: ["σ_c(R) never has more tuples than R", "R ⋈ S always has at least as many tuples as R", "Union requires union-compatible operands", "The natural join of relations with no common attribute equals their Cartesian product"], answer: [0, 2, 3],
      why: "A join can be empty (no matches), so it can have fewer tuples than R." },

    // ---------- Level 3 (6) ----------
    { id: "s5t01-L3-1", level: 3, type: "nat", marks: 2, q: "R(A, B, C, D, E) has candidate keys {A} and {B}. The number of superkeys of R is ______.", answer: 24, tol: 0.001,
      why: "Supersets of A: 16; of B: 16; of both {A, B}: 8. 16 + 16 − 8 = 24." },
    { id: "s5t01-L3-2", level: 3, type: "mcq", marks: 2, q: "Takes(s, c) = {(s1, c1), (s1, c2), (s1, c3), (s2, c2), (s3, c1), (s3, c2), (s4, c3)} and C(c) = {c2, c3}. Takes ÷ C equals", options: ["{s1}", "{s1, s3}", "{s1, s2, s4}", "{s1, s2, s3, s4}"], answer: 0,
      why: "Only s1 is paired with both c2 and c3; s3 lacks c3, s4 lacks c2, s2 lacks c3." },
    { id: "s5t01-L3-3", level: 3, type: "nat", marks: 2, q: "Student(sid, dept): (1, CS), (2, CS), (3, EE), (4, ME), (5, EE). π_dept(Student) has ______ tuples.", answer: 3, tol: 0.001,
      why: "Projection removes duplicates: {CS, EE, ME}." },
    { id: "s5t01-L3-4", level: 3, type: "mcq", marks: 1, q: "Which tuple-relational-calculus expression is UNSAFE?", options: ["{ t | ∃ s ∈ S (t.a = s.a) ∧ t ∈ R }", "{ t | t ∈ R ∧ t.a > 5 }", "{ t | t ∈ R ∨ t ∈ S }", "{ t | ¬(t ∈ R) }"], answer: 3,
      why: "Every tuple not in R — an infinite set drawn from outside the database." },
    { id: "s5t01-L3-5", level: 3, type: "nat", marks: 2, q: "Emp(eid, dept): (1, X), (2, X), (3, Y), (4, Z), (5, W). Dept(dept, mgr): (X, 10), (Y, 11), (V, 12). The FULL outer join Emp ⟗ Dept has ______ tuples.", answer: 6, tol: 0.001,
      why: "Matched: eids 1, 2, 3 (3 tuples); unmatched employees 4, 5 (2); unmatched department V (1). Total 6." },
    { id: "s5t01-L3-6", level: 3, type: "msq", marks: 2, q: "Which statements about ER-to-relational mapping are TRUE?", options: ["A derived attribute becomes its own table", "A multivalued attribute becomes its own table", "A ternary relationship in which all three entity sets participate many-to-many becomes one table keyed by all three entity keys", "Total participation always creates an extra table"], answer: [1, 2],
      why: "Derived attributes are computed, not stored; total participation only forces a NOT NULL foreign key." },

    // ---------- Level 4 (6) ----------
    { id: "s5t01-L4-1", level: 4, type: "nat", marks: 2, q: "R(A, B, C, D, E, F) has candidate keys {A, B} and {C}. The number of superkeys is ______.", answer: 40, tol: 0.001,
      why: "Supersets of {A, B}: 2⁴ = 16; of {C}: 2⁵ = 32; of {A, B, C} counted twice: 2³ = 8. 16 + 32 − 8 = 40." },
    { id: "s5t01-L4-2", level: 4, type: "mcq", marks: 2, q: "Works(eid, pid) lists which employee works on which project. The query 'employees who work on NO project in P(pid)' in relational algebra is", options: ["π_eid(Works) ÷ P", "π_eid(Works) ∩ π_eid(Works ⋈ P)", "π_eid(Works ⋈ P)", "π_eid(Works) − π_eid(Works ⋈ P)"], answer: 3,
      why: "Take all employees and subtract those who work on at least one project of P." },
    { id: "s5t01-L4-3", level: 4, type: "nat", marks: 2, q: "R has 7 tuples, S has 5 tuples, and R and S share exactly one attribute X, which is a candidate key of S but not of R. The maximum possible number of tuples in R ⋈ S is ______.", answer: 7, tol: 0.001,
      why: "Each R tuple matches at most one S tuple (X is a key of S), so at most |R| = 7." },
    { id: "s5t01-L4-4", level: 4, type: "mcq", marks: 2, q: "An ER diagram has entity sets Course and Section, where Section is weak and identified by Course, plus a 1:1 relationship Heads(Professor, Department) with total participation on the Department side and partial on the Professor side. The best mapping of Heads is", options: ["a foreign key in Section", "a separate Heads table keyed by both", "a foreign key in Department referencing Professor, NOT NULL", "a foreign key in Professor referencing Department"], answer: 2,
      why: "The total side gets the NOT NULL foreign key; every department has a head, but not every professor heads a department." },
    { id: "s5t01-L4-5", level: 4, type: "nat", marks: 2, q: "Takes(s, c) = {(a, 1), (a, 2), (a, 3), (b, 1), (b, 3), (c, 1), (c, 2), (c, 3), (d, 2)}. The number of tuples in π_s(Takes) − π_s(σ_{c = 2}(Takes)) is ______.", answer: 1, tol: 0.001,
      why: "Students {a, b, c, d} minus those who take course 2 {a, c, d} leaves {b}." },
    { id: "s5t01-L4-6", level: 4, type: "msq", marks: 2, q: "Which expressions compute the same relation as R ÷ S, for R(A, B) and S(B)?", options: ["π_A(R) − π_A((π_A(R) × S) − R)", "π_A(R ⋈ S)", "{ r.A | r ∈ R ∧ ∀ s ∈ S ( ∃ r' ∈ R ( r'.A = r.A ∧ r'.B = s.B ) ) }", "π_A(R) ∩ π_A(S)"], answer: [0, 2],
      why: "The first is the textbook derivation and the third is the ∀ form in TRC; π_A(R ⋈ S) gives A-values related to AT LEAST one tuple of S." },

    // ---------- Level 5 boss (7) ----------
    { id: "s5t01-L5-1", level: 5, type: "nat", marks: 1, q: "R(A, B, C, D, E) has the single candidate key {A, B, C}. The number of superkeys is ______.", answer: 4, tol: 0.001,
      why: "The two non-key attributes D and E may each be added or not: 2^(5 − 3) = 4 superkeys." },
    { id: "s5t01-L5-2", level: 5, type: "mcq", marks: 1, q: "Which operator set is minimal and complete for relational algebra (every other operator can be derived)?", options: ["σ, π, ⋈, ∩, ÷", "σ, π, ×, ∪, −", "π, ×, ∪, ∩, ÷", "σ, π, ⋈, ∪, ∩"], answer: 1,
      why: "Join, intersection and division are all derived from selection, projection, product, union and difference." },
    { id: "s5t01-L5-3", level: 5, type: "nat", marks: 2, q: "Emp(eid, dept) has 12 tuples with 4 distinct dept values, all of which appear in Dept(dept, floor), which has 6 tuples with distinct dept. The number of tuples in Emp ⋈ Dept plus the number of tuples in Dept ⟕ Emp (left outer join, Dept on the left) is ______.", answer: 26, tol: 0.001,
      why: "Emp ⋈ Dept = 12 (every employee matches one department). Dept ⟕ Emp = 12 matched rows + 2 departments with no employees = 14. Total 26." },
    { id: "s5t01-L5-4", level: 5, type: "mcq", marks: 2, q: "Supplies(sup, part) = {(s1, p1), (s1, p2), (s2, p1), (s2, p2), (s2, p3), (s3, p2)}; Parts(part) = {p1, p2, p3}. The number of suppliers returned by Supplies ÷ Parts is", options: ["1", "0", "2", "3"], answer: 0,
      why: "Only s2 supplies all three parts." },
    { id: "s5t01-L5-5", level: 5, type: "nat", marks: 2, q: "An ER diagram has 5 strong entity sets, 2 weak entity sets, 3 M:N relationship sets, 4 1:N relationship sets and one multivalued attribute on a strong entity. The minimum number of tables is ______.", answer: 11, tol: 0.001,
      why: "5 + 2 + 3 + 1 (multivalued attribute) = 11; 1:N relationships become foreign keys." },
    { id: "s5t01-L5-6", level: 5, type: "mcq", marks: 2, q: "The TRC expression { e.name | e ∈ Emp ∧ ∀ p ∈ Proj ( ∃ w ∈ Works ( w.eid = e.eid ∧ w.pid = p.pid ) ) } returns", options: ["projects that have every employee", "employees who work on no project", "employees who work on every project", "employees who work on at least one project"], answer: 2,
      why: "The ∀ over Proj with an ∃ witness in Works is the calculus form of division." },
    { id: "s5t01-L5-7", level: 5, type: "msq", marks: 2, q: "R(A, B) = {(1, x), (2, x), (3, y)} and S(B, C) = {(x, 10), (y, 20), (z, 30)}. Which statements are TRUE?", options: ["R ⋈ S has 3 tuples", "π_B(R) ∪ π_B(S) has 3 tuples", "π_B(S) − π_B(R) = {z}", "R × S has 6 tuples"], answer: [0, 1, 2],
      why: "Join: all three R tuples match (x, x, y). Union of B-values {x, y, z}; difference {z}. Product has 3 × 3 = 9 tuples." }
  ]
};

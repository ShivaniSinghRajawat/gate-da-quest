// Topic pack: s8t03 Analytical and spatial aptitude: puzzles, data interpretation, figures  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s8t03"] = {
  id: "s8t03",
  title: "Analytical and spatial aptitude: puzzles, data interpretation, figures",
  whyItMatters: "The remaining General Aptitude marks are logic puzzles (seating, ordering, deductions), data interpretation from a table or chart, and spatial questions (painted cubes, counting figures, paper folding, mirror images, directions). None needs theory — only a careful setup and a habit of checking each constraint.",

  surveyQuestions: [
    "How do I turn a seating/ordering puzzle into a diagram and eliminate options by constraints?",
    "What are the standard computations from a bar chart or table: share of total, percentage change, ratio, average?",
    "What are the painted-cube formulas, and how do I count squares, rectangles and triangles in grid figures?",
    "How do directions, clocks (mirror images) and calendars (odd days) work?",
    "How do Venn-diagram counts (two sets) and round-robin/handshake counts work?",
    "What are the common traps: 'to the left of' vs 'immediately left', facing direction, percentage of what?"
  ],

  mindmap: {
    label: "Analytical & spatial",
    children: [
      { label: "Logic puzzles", children: [
        { label: "seating: linear vs circular; facing direction flips left/right" },
        { label: "ordering: taller/older chains; 'not shorter than' = ≥" },
        { label: "deductions: all/some/no; syllogisms" },
        { label: "coding: letter shifts; mirror words" },
        { label: "blood relations: draw the tree" }
      ]},
      { label: "Data interpretation", children: [
        { label: "share = part/total; % change = Δ/old" },
        { label: "ratio of two bars; average of bars" },
        { label: "compound: % of a % (e.g. 40 % of the 30 % slice)" },
        { label: "read axes & units; bar vs line vs pie" }
      ]},
      { label: "Spatial", children: [
        { label: "painted n-cube: 8 corners (3 faces), 12(n−2) edges (2), 6(n−2)² faces (1), (n−2)³ inner (0)" },
        { label: "squares in n×n grid: Σk² = n(n+1)(2n+1)/6" },
        { label: "rectangles in m×n grid: C(m+1,2)·C(n+1,2)" },
        { label: "triangles from an apex to k base points: C(k,2)" },
        { label: "paper folding & punching: reflect across fold lines" },
        { label: "mirror image of a clock: 11:60 − time" },
        { label: "dice: opposite faces sum to 7" }
      ]},
      { label: "Directions & calendars", children: [
        { label: "net displacement: sum E–W and N–S" },
        { label: "turning right from facing N → E" },
        { label: "odd days: days mod 7; leap year 366" }
      ]},
      { label: "Counting", children: [
        { label: "Venn: |A ∪ B| = |A| + |B| − |A ∩ B|" },
        { label: "handshakes / round robin: n(n−1)/2" },
        { label: "knockout: n − 1 matches" }
      ]}
    ]
  },

  notes: [
    { cue: "Logic puzzles", items: [
      { t: "def", x: "Draw the arrangement before reasoning. Linear seating: 'immediately left of' means adjacent; 'to the left of' allows gaps; the number of people between X and Y is a hard constraint. Circular seating: if everyone faces the centre, your LEFT neighbour is the next seat clockwise and your RIGHT neighbour the next seat anticlockwise; facing outward reverses this. Fix the most constrained person first (someone at an end or with a fixed neighbour), then place the rest and check every constraint against each option." },
      { t: "example", x: "Five people A, B, C, D, E in a row: A is not at an end; B is immediately to the left of C; D is at an end. Arrangements: with D first (D _ _ _ _) the block BC and A (not last) fill the middle: DABCE, DAEBC, DBCAE, DEABC; with D last: BCAED, BCEAD, EABCD, EBCAD. Eight arrangements in all; in every one A is in position 2, 3 or 4, so 'A is at position 3' is NOT certain." },
      { t: "formula", x: "Ordering chains: 'P is taller than Q' and 'Q is not shorter than R' give P > Q ≥ R, so P > R is certain, Q > R is not. Syllogisms: from 'All X are Y' and 'Some Y are Z' nothing follows about X and Z. Coding: a constant letter shift (CAT → DBU is +1, so DOG → EPH); reversed words; position numbers (A = 1). Blood relations: write 'X's mother's brother' as a tree and read the relationship at the end." }
    ]},
    { cue: "Data interpretation", items: [
      { t: "formula", x: "Share of total = part/total × 100; percentage change = (new − old)/old × 100 (base = the earlier value); ratio = bar₁/bar₂; average = sum/number of bars. Two-level charts: 'the engineering slice is 30 % of revenue and 40 % of it comes from exports' ⇒ exports from engineering = 12 % of revenue. Always check the axis units (thousands, crores) and whether a bar is cumulative. Read the question before the chart: most DI questions need only two numbers." },
      { t: "example", x: "Quarterly sales (₹ lakh): Q1 120, Q2 150, Q3 90, Q4 240 (total 600). Q4's share = 240/600 = 40 %. Change from Q2 to Q3 = (90 − 150)/150 = −40 %. Average = 150 per quarter. Q4 : Q1 = 2 : 1. 'In how many quarters were sales above the average?' — only Q4 (Q2 = 150 is not above 150)." }
    ]},
    { cue: "Spatial reasoning", items: [
      { t: "formula", x: "A painted n × n × n cube cut into unit cubes: 8 corner cubes have 3 painted faces, 12(n − 2) edge cubes have 2, 6(n − 2)² face cubes have 1, (n − 2)³ interior cubes have 0; the four counts sum to n³. For n = 4: 8, 24, 24, 8. Squares in an n × n grid: 1² + 2² + … + n² = n(n + 1)(2n + 1)/6 (4 × 4 grid: 30). Rectangles in an m × n grid: C(m + 1, 2)·C(n + 1, 2) (3 × 3: 36). Triangles formed by lines from an apex to k points on the base: C(k, 2)." },
      { t: "formula", x: "Mirror image of a clock time: subtract from 11:60 (4:20 ↔ 7:40). Water image flips vertically; mirror image flips horizontally. Paper folding: unfold step by step, reflecting each punched hole across the fold line; the number of holes doubles with every fold that crosses the hole. Dice: on a standard die opposite faces sum to 7 (1–6, 2–5, 3–4); two views of a die sharing a face let you deduce the opposite of the common face. Cubes from a net: faces separated by one square in a line are opposite." },
      { t: "formula", x: "Directions: add east–west and north–south moves separately; a walk 3 km N, 4 km E, 3 km S, 1 km W ends 3 km east of the start. Facing north, a right turn faces east, a second right turn south; 'turn 135° clockwise from north' faces south-east. Shadows: in the morning the shadow points west. Calendars: count odd days (total days mod 7); an ordinary year adds 1 odd day, a leap year 2; 1 January 2024 was a Monday, so 1 March 2024 (60 days later, 60 mod 7 = 4) was a Friday." }
    ]},
    { cue: "Counting with sets and matches", items: [
      { t: "formula", x: "Two sets: |A ∪ B| = |A| + |B| − |A ∩ B|; 'neither' = total − |A ∪ B|; 'only A' = |A| − |A ∩ B|. Handshakes among n people, or matches in a round robin of n teams: n(n − 1)/2 (8 people: 28; 10 teams: 45). A knockout tournament with n teams needs n − 1 matches (every match eliminates one team). Three sets need the full inclusion–exclusion formula." },
      { t: "example", x: "60 students: 35 take Maths, 30 take Physics, 15 take both. Union = 50, so 10 take neither; 'only Maths' = 20; 'only Physics' = 15. A round-robin league with 10 teams plays 45 matches; a knockout with 16 teams plays 15." }
    ]}
  ],

  summary: "Puzzles: draw it; 'immediately left' = adjacent; facing the centre, left is clockwise; place the most constrained person first; check all constraints per option; chains with ≥ allow equality; nothing follows from all/some across a middle term; letter-shift codes. DI: share = part/total, % change on the old value, compound percentages multiply, read units. Spatial: painted n-cube 8 / 12(n−2) / 6(n−2)² / (n−2)³; squares Σk²; rectangles C(m+1,2)·C(n+1,2); triangles C(k,2); clock mirror 11:60 − t; dice opposite faces sum 7; fold-and-punch reflects across folds. Directions by net E–W and N–S; calendars by odd days (mod 7). Sets: |A ∪ B| = |A| + |B| − |A ∩ B|; handshakes n(n−1)/2; knockout n − 1.",

  examples: [
    { q: "Six people P, Q, R, S, T, U sit around a circular table facing the centre. P is to the immediate left of Q; R is opposite P; S is between R and T. Who is to the immediate right of P?",
      a: "Number the seats 0–5 clockwise with P at 0. Facing the centre, a person's left neighbour is the next seat clockwise. 'P is to the immediate left of Q' means P is Q's left-hand neighbour, so P is clockwise of Q — Q is at seat 5, i.e. on P's right. R opposite P is at 3. S is adjacent to R with T on S's other side: S at 4 would need T at 5 (Q's seat), so S is at 2 and T at 1, leaving U at 4. The seat immediately right of P (anticlockwise, seat 5) holds Q. Read 'X is to the left of Y' as a statement about Y's side, not X's." },
    { q: "A 5 × 5 × 5 cube is painted on all faces and cut into unit cubes. How many unit cubes have exactly one painted face? Exactly none?",
      a: "One face: 6(n − 2)² = 6 × 9 = 54. None: (n − 2)³ = 27. (Edges 12 × 3 = 36, corners 8; total 125 ✓.)" },
    { q: "Bar chart (units sold): 2021 — 400, 2022 — 500, 2023 — 450, 2024 — 600. In which year was the percentage growth over the previous year the highest, and what was it?",
      a: "2022: +25 %; 2023: −10 %; 2024: +33⅓ %. Highest growth in 2024 at 33.3 %." }
  ],

  videos: [
    { title: "NPTEL GATE portal — General Aptitude: reasoning and data interpretation material", url: "https://gate.nptel.ac.in/", note: "Official GA practice sets with previous-year reasoning and DI questions." },
    { title: "Khan Academy — Counting, permutations and combinations (Statistics & probability)", url: "https://www.khanacademy.org/math/statistics-probability/counting-permutations-and-combinations", note: "Short videos and practice on the counting rules behind handshake, seating and grid questions." },
    { title: "NPTEL — Discrete Mathematics (IIT Ropar): counting and inclusion–exclusion weeks", url: "https://onlinecourses.nptel.ac.in/noc22_cs123/preview", note: "Inclusion–exclusion (Venn questions) and basic counting, in the weeks on counting and the pigeonhole principle." }
  ],

  flashcards: [
    { f: "Painted n-cube: cubes with 3 / 2 / 1 / 0 painted faces", b: "8 / 12(n − 2) / 6(n − 2)² / (n − 2)³" },
    { f: "Squares in an n × n grid", b: "n(n + 1)(2n + 1)/6 (4 × 4 → 30)" },
    { f: "Rectangles in an m × n grid", b: "C(m + 1, 2) × C(n + 1, 2) (3 × 3 → 36)" },
    { f: "Triangles from an apex to k base points", b: "C(k, 2)" },
    { f: "Mirror image of a clock time", b: "11:60 minus the time (4:20 ↔ 7:40)" },
    { f: "Standard die", b: "opposite faces sum to 7" },
    { f: "Circular seating facing the centre", b: "your left is clockwise, your right anticlockwise" },
    { f: "'Immediately left of' vs 'left of'", b: "adjacent vs anywhere to that side" },
    { f: "|A ∪ B|", b: "|A| + |B| − |A ∩ B|; neither = total − union" },
    { f: "Handshakes / round-robin matches for n", b: "n(n − 1)/2" },
    { f: "Knockout tournament matches", b: "n − 1" },
    { f: "Odd days", b: "total days mod 7; ordinary year 1, leap year 2" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s8t03-L1-1", level: 1, type: "nat", marks: 1, q: "A 7 × 7 × 7 cube painted on all faces is cut into unit cubes. The number of unit cubes with exactly TWO painted faces is ______.", answer: 60, tol: 0.001,
      why: "12 edges × (7 − 2)." },
    { id: "s8t03-L1-2", level: 1, type: "mcq", marks: 1, q: "A person walks 5 km north, 2 km east, 5 km south and 6 km west. They end up", options: ["4 km east of the start", "6 km west of the start", "4 km west of the start", "at the start"], answer: 2,
      why: "North and south cancel; net west 6 − 2 = 4." },
    { id: "s8t03-L1-3", level: 1, type: "nat", marks: 1, q: "In a group of 12 people everyone shakes hands with everyone else exactly once. The number of handshakes is ______.", answer: 66, tol: 0.001,
      why: "Each pair shakes hands once: C(12, 2) = 12 × 11/2 = 66." },
    { id: "s8t03-L1-4", level: 1, type: "mcq", marks: 1, q: "In the code CAT → ECV, the word DOG is written as", options: ["FQI", "FPI", "GRJ", "EPH"], answer: 0,
      why: "Each letter shifts forward by two." },
    { id: "s8t03-L1-5", level: 1, type: "nat", marks: 1, q: "Quarterly sales are 90, 110, 130 and 170. The last quarter's share of the annual total is ______ %.", answer: 34, tol: 0.001,
      why: "Total 90 + 110 + 130 + 170 = 500; 170/500 = 34 %." },

    // ---------- Level 2 (6) ----------
    { id: "s8t03-L2-1", level: 2, type: "nat", marks: 1, q: "80 students: 50 take Maths, 40 take Physics, 25 take both. The number taking NEITHER is ______.", answer: 15, tol: 0.001,
      why: "80 − (50 + 40 − 25) = 80 − 65." },
    { id: "s8t03-L2-2", level: 2, type: "mcq", marks: 1, q: "Sales fell from 80 to 60. The percentage change is", options: ["−33.3 %", "−25 %", "−20 %", "+25 %"], answer: 1,
      why: "(60 − 80)/80 = −20/80." },
    { id: "s8t03-L2-3", level: 2, type: "mcq", marks: 1, q: "The mirror image of a clock showing 2:50 appears to show", options: ["10:10", "8:10", "9:50", "9:10"], answer: 3,
      why: "Mirror time = 11:60 − 2:50 = 9:10." },
    { id: "s8t03-L2-4", level: 2, type: "nat", marks: 1, q: "A knockout tournament starts with 64 teams. The number of matches played to decide the winner is ______.", answer: 63, tol: 0.001,
      why: "Each match eliminates exactly one team." },
    { id: "s8t03-L2-5", level: 2, type: "mcq", marks: 1, q: "Five people A–E sit in a row of positions 1–5 (left to right). C is not at an end; D is immediately to the right of E; A is at an end. Which statement is NECESSARILY true?", options: ["B is adjacent to A", "D is not at an end", "E is not in position 5", "C is adjacent to E"], answer: 2,
      why: "D must sit immediately right of E, so E can never take the last seat; each other claim fails in some valid arrangement (A C B E D, A B C E D, A E D C B)." },
    { id: "s8t03-L2-6", level: 2, type: "msq", marks: 2, q: "A 6 × 6 × 6 cube is painted and cut into unit cubes. Which statements are TRUE?", options: ["8 cubes have three painted faces", "48 cubes have exactly two painted faces", "96 cubes have exactly one painted face", "60 cubes have no painted face"], answer: [0, 1, 2],
      why: "Edges 12 × (6 − 2) = 48; faces 6 × 4² = 96; interior (6 − 2)³ = 64, not 60." },

    // ---------- Level 3 (6) ----------
    { id: "s8t03-L3-1", level: 3, type: "nat", marks: 2, q: "The number of squares (of all sizes) in a 5 × 5 grid of unit squares is ______.", answer: 55, tol: 0.001,
      why: "25 + 16 + 9 + 4 + 1." },
    { id: "s8t03-L3-2", level: 3, type: "nat", marks: 2, q: "A round-robin league has 14 teams, each playing every other team once. The number of matches is ______.", answer: 91, tol: 0.001,
      why: "Each pair of teams meets once: C(14, 2) = 91 matches." },
    { id: "s8t03-L3-3", level: 3, type: "mcq", marks: 2, q: "1 January 2025 was a Wednesday. 1 April 2025 was a", options: ["Tuesday", "Saturday", "Thursday", "Monday"], answer: 0,
      why: "January 31 + February 28 + March 31 = 90 days; 90 mod 7 = 6 days after Wednesday → Tuesday." },
    { id: "s8t03-L3-4", level: 3, type: "mcq", marks: 1, q: "Facing north, a person turns 90° clockwise, then 180°, then 90° anticlockwise. The person now faces", options: ["north", "east", "west", "south"], answer: 3,
      why: "Clockwise: north → east; 180°: east → west; anticlockwise 90° from west: → south. Final facing: south." },
    { id: "s8t03-L3-5", level: 3, type: "nat", marks: 2, q: "Quarterly sales are 90, 110, 130 and 170. The number of quarters with sales strictly above the quarterly average is ______.", answer: 2, tol: 0.001,
      why: "Average 125; 130 and 170 exceed it." },
    { id: "s8t03-L3-6", level: 3, type: "msq", marks: 2, q: "M is taller than N; N is not shorter than O; O is taller than P. Which statements are NECESSARILY true?", options: ["M is taller than O", "M is taller than P", "N is taller than O", "N is taller than P"], answer: [0, 1, 3],
      why: "N ≥ O allows equality, so 'N taller than O' is not certain; M > N ≥ O > P makes the other three certain." },

    // ---------- Level 4 (6) ----------
    { id: "s8t03-L4-1", level: 4, type: "nat", marks: 2, q: "The number of rectangles (of all sizes, squares included) in a 4 × 3 grid of unit squares (4 columns, 3 rows) is ______.", answer: 60, tol: 0.001,
      why: "Choose 2 of 5 vertical lines and 2 of 4 horizontal lines: C(5, 2) × C(4, 2) = 10 × 6." },
    { id: "s8t03-L4-2", level: 4, type: "nat", marks: 2, q: "A triangle's apex is joined to 5 distinct points on the opposite side (including the two end vertices). The number of triangles in the figure is ______.", answer: 10, tol: 0.001,
      why: "Any two of the 5 base points with the apex: C(5, 2)." },
    { id: "s8t03-L4-3", level: 4, type: "mcq", marks: 2, q: "Six people P, Q, R, S, T, U sit around a circular table facing the centre. R is to the immediate right of P; T is opposite R; Q sits between T and U. The person to the immediate left of P is", options: ["U", "S", "Q", "T"], answer: 1,
      why: "Seat P at 0 and number clockwise; facing the centre, the immediate right is the anticlockwise seat, so R is at 5 and T, opposite R, at 2. Q must be next to T with U on Q's other side: Q at 1 would put U in P's seat, so Q is at 3 and U at 4, leaving S at 1 — P's immediate left (clockwise) neighbour." },
    { id: "s8t03-L4-4", level: 4, type: "mcq", marks: 2, q: "Revenue is split: Engineering 40 %, Pharma 30 %, Others 30 %. Exports make up 25 % of Engineering revenue and 30 % of Pharma revenue. Exports from these two divisions are what fraction of total revenue?", options: ["19 %", "55 %", "12 %", "25 %"], answer: 0,
      why: "0.25 × 40 + 0.30 × 30 = 10 + 9." },
    { id: "s8t03-L4-5", level: 4, type: "nat", marks: 2, q: "A square sheet is folded in half twice (once vertically, once horizontally) and a single hole is punched through all layers. When unfolded, the number of holes is ______.", answer: 4, tol: 0.001,
      why: "Each fold doubles the hole count: 2²." },
    { id: "s8t03-L4-6", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["On a standard die the faces opposite 1, 2, 3 are 6, 5, 4", "A person facing south who turns right faces east", "In a row of 5 seats, 'A is to the left of B' allows seats between them", "Facing the centre of a round table, the person on your right sits clockwise from you"], answer: [0, 2],
      why: "Facing south, a right turn faces west; facing inward, your right-hand neighbour is anticlockwise." },

    // ---------- Level 5 boss (7) ----------
    { id: "s8t03-L5-1", level: 5, type: "nat", marks: 1, q: "A 6 × 6 × 6 painted cube is cut into unit cubes. The number with NO painted face is ______.", answer: 64, tol: 0.001,
      why: "Interior cubes form a (6 − 2)³ = 4³ = 64 block untouched by paint." },
    { id: "s8t03-L5-2", level: 5, type: "mcq", marks: 1, q: "In a group of 80, 45 like tea, 40 like coffee and 20 like both. The number who like exactly one of the two is", options: ["15", "45", "65", "25"], answer: 1,
      why: "(45 − 20) + (40 − 20)." },
    { id: "s8t03-L5-3", level: 5, type: "nat", marks: 2, q: "Bar chart (units): 2021 — 300, 2022 — 360, 2023 — 450, 2024 — 540. The percentage growth from 2023 to 2024 is ______ %. (1 decimal place)", answer: 20.0, tol: 0.1,
      why: "(540 − 450)/450 = 90/450 = 20.0 %." },
    { id: "s8t03-L5-4", level: 5, type: "mcq", marks: 2, q: "Four friends A, B, C, D finish a race. A finishes before B but after C; D finishes last. The order (first to last) is", options: ["A, C, B, D", "C, B, A, D", "A, B, C, D", "C, A, B, D"], answer: 3,
      why: "C before A before B; D last." },
    { id: "s8t03-L5-5", level: 5, type: "nat", marks: 2, q: "A square sheet is folded in half three times and a hole punched through all layers. The number of holes after unfolding is ______.", answer: 8, tol: 0.001,
      why: "Each fold doubles the number of layers the punch goes through: 2³ = 8 holes." },
    { id: "s8t03-L5-6", level: 5, type: "mcq", marks: 2, q: "A clock shows 9:30. Its mirror image shows", options: ["3:30", "2:15", "2:30", "9:30"], answer: 2,
      why: "11:60 − 9:30 = 2:30." },
    { id: "s8t03-L5-7", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["The number of squares in a 3 × 3 grid is 14", "A 15-team round robin has 105 matches", "A knockout with 32 teams has 31 matches", "The number of rectangles in a 2 × 2 grid is 4"], answer: [0, 1, 2],
      why: "9 + 4 + 1 = 14; C(15, 2) = 105; 32 − 1; rectangles in 2 × 2 = C(3, 2)² = 9." }
  ]
};

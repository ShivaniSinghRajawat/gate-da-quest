// Topic pack: s8t02 Quantitative aptitude: ratios, percentages, time–work, number systems  (Light tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s8t02"] = {
  id: "s8t02",
  title: "Quantitative aptitude: ratios, percentages, time–work, number systems",
  whyItMatters: "Roughly 7–8 of the 15 General Aptitude marks are quantitative: percentages and profit–loss, ratios and mixtures, time–work and pipes, speed–distance, averages and ages, number properties (remainders, LCM/GCD, digits), simple counting and probability, and number series. Each is a one-formula problem; speed and accuracy under time pressure are what count.",

  surveyQuestions: [
    "How do successive percentage changes combine, and why do +20 % then −20 % not cancel?",
    "How are ratios combined (a:b and b:c → a:b:c) and how do mixtures/alligation work?",
    "What is the 'work per day' method for time–work and pipes, and how do wages split?",
    "How do average speed, relative speed (trains, boats) and unit conversion (km/h ↔ m/s) work?",
    "What are the standard number tricks: last digits, remainders by cycles, divisibility, LCM/GCD, digit sums?",
    "How are simple and compound interest, averages, ages and basic probability set up?"
  ],

  mindmap: {
    label: "Quantitative aptitude",
    children: [
      { label: "Percentages & profit", children: [
        { label: "x % of y = xy/100; change % = (new − old)/old" },
        { label: "successive a %, b %: a + b + ab/100" },
        { label: "profit % on CP; discount % on marked price" },
        { label: "SP = CP(1 + p/100); MP(1 − d/100)" },
        { label: "SI = PRT/100; CI = P(1 + r/100)ᵗ − P" }
      ]},
      { label: "Ratios & mixtures", children: [
        { label: "a:b, b:c → scale b to LCM" },
        { label: "alligation: (c − mean)/(mean − d) = qty₁ : qty₂" },
        { label: "partnership: profit ∝ capital × time" },
        { label: "ages: set up linear equations" }
      ]},
      { label: "Time & work", children: [
        { label: "rate = 1/days; add rates" },
        { label: "pipes: inlet +, outlet −" },
        { label: "men × days = constant work" },
        { label: "wages ∝ work done" }
      ]},
      { label: "Speed & distance", children: [
        { label: "km/h × 5/18 = m/s" },
        { label: "avg speed = total distance / total time (equal distances: 2ab/(a+b))" },
        { label: "train: length (+ platform) / speed" },
        { label: "boats: down = b + s, up = b − s" },
        { label: "relative speed: same direction subtract, opposite add" }
      ]},
      { label: "Numbers", children: [
        { label: "divisibility 3, 4, 8, 9, 11" },
        { label: "last digit cycles (period 4)" },
        { label: "remainders: modular arithmetic" },
        { label: "LCM × GCD = product (two numbers)" },
        { label: "AP sum n(a + l)/2; GP" },
        { label: "number series: differences, squares, primes" }
      ]},
      { label: "Counting & probability", children: [
        { label: "nPr, nCr; adjacent items as a block" },
        { label: "P = favourable/total; complement" },
        { label: "clock angle |30H − 5.5M|" }
      ]}
    ]
  },

  notes: [
    { cue: "Percentages, profit and loss, interest", items: [
      { t: "formula", x: "x % of y = xy/100. Percentage change = (new − old)/old × 100 — always on the ORIGINAL base, which is why going 80 → 100 is +25 % but 100 → 80 is −20 %. Successive changes multiply: a % then b % gives a net a + b + ab/100 (+20 % then −20 % = −4 %; two 10 % discounts = 19 % off, not 20 %). Profit/loss % is on cost price: SP = CP(1 ± p/100). Discount % is on marked price: SP = MP(1 − d/100). Combining: MP marked m % above CP with discount d % gives SP = CP(1 + m/100)(1 − d/100)." },
      { t: "formula", x: "Simple interest SI = P·R·T/100 (linear). Compound interest amount A = P(1 + R/100)ᵀ, CI = A − P. For 2 years CI − SI = P(R/100)². Money doubles under SI in 100/R years. Halves/quarters: 'x is 25 % less than y' means x = 0.75y, so y is 33⅓ % more than x." },
      { t: "example", x: "CP ₹400, SP ₹460: profit 60/400 = 15 %. MP ₹500, discount 20 %: SP ₹400. Cost ₹250, marked up 20 % and then discounted 10 %: 250 × 1.2 × 0.9 = ₹270 (net +8 %). ₹5,000 at 8 %: SI for 3 years ₹1,200; CI for 2 years 5000(1.08² − 1) = ₹832 (SI would be ₹800; the difference 32 = 5000·0.08²)." }
    ]},
    { cue: "Ratios, mixtures, averages, ages", items: [
      { t: "formula", x: "To combine a:b = 2:3 and b:c = 4:5, scale b to a common value (12): a:b:c = 8:12:15. Dividing T in the ratio m:n gives Tm/(m + n) and Tn/(m + n). Alligation: mixing quantities q₁ at concentration c₁ and q₂ at c₂ gives mean (q₁c₁ + q₂c₂)/(q₁ + q₂); conversely q₁ : q₂ = (c₂ − mean) : (mean − c₁). Average = total/count; if one item is removed, removed value = old total − new total. Partnership profits split in proportion to capital × time." },
      { t: "example", x: "₹96 in the ratio 3:5 → ₹36 and ₹60. 5 L of 30 % solution with 10 L of 60 %: (150 + 600)/15 = 50 %. Average of 5 numbers is 20; removing one makes the average of the rest 18: removed = 100 − 72 = 28. Father is 3 times the son's age; in 12 years he will be twice: 3s + 12 = 2(s + 12) ⇒ s = 12, father 36." }
    ]},
    { cue: "Time–work, pipes, speed–distance", items: [
      { t: "formula", x: "If A finishes in a days, A's rate is 1/a per day; rates add. A and B together take 1/(1/a + 1/b) = ab/(a + b) days. Pipes: inlets add, outlets subtract (a 6-hour filler with a 9-hour drain fills in 1/(1/6 − 1/9) = 18 hours). Men × days (× hours) = work: 6 men in 8 days ⇒ 4 men in 12 days. Wages are shared in proportion to work done (rate × time)." },
      { t: "formula", x: "Speed = distance/time; km/h → m/s multiply by 5/18. Average speed = total distance / total time; for equal distances at speeds a and b it is 2ab/(a + b) (NOT the arithmetic mean): 60 km at 30 and 60 km at 60 ⇒ 120/(2 + 1) = 40 km/h. A train of length L passes a pole in L/v and a platform of length P in (L + P)/v: 150 m at 54 km/h (15 m/s) takes 10 s past a pole, 30 s past a 300 m platform. Boats: downstream speed = boat + stream, upstream = boat − stream; a 10 km/h boat in a 2 km/h stream covers 24 km each way in 24/12 + 24/8 = 5 h. Relative speed: same direction subtract, opposite directions add." },
      { t: "example", x: "A does a job in 12 days, B in 18: together 1/(1/12 + 1/18) = 7.2 days. A 10, B 15, C 30 days: rates 3/30 + 2/30 + 1/30 = 6/30 ⇒ 5 days. If A and B work together for 4 days (4/7.2 = 5/9 of the job) and A leaves, B finishes the remaining 4/9 in 18 × 4/9 = 8 days." }
    ]},
    { cue: "Number systems, series, counting, probability", items: [
      { t: "formula", x: "Divisibility: by 3/9 if the digit sum is; by 4 if the last two digits are; by 8 if the last three are; by 11 if the alternating digit sum is a multiple of 11. Last digits cycle with period 4 (7¹, 7², 7³, 7⁴ end 7, 9, 3, 1, so 7¹⁰⁰ ends in 1). Remainders: reduce the base first (2¹⁰ mod 7: 2³ ≡ 1 ⇒ 2⁹ ≡ 1 ⇒ 2¹⁰ ≡ 2). LCM × GCD = product for two numbers; LCM(12, 18, 30) = 180, GCD(84, 126) = 42. AP sum = n(first + last)/2: 5 + 10 + … + 95 = 19 × 100/2 = 950. Sum of digits of 1..99 is 900." },
      { t: "formula", x: "Series: look at differences (2, 6, 12, 20, 30 → differences 4, 6, 8, 10 → next 42), ratios, squares/cubes ± k, or two interleaved series (3, 7, 15, 31 → ×2 + 1 → 63). Counting: n people in a row n!; two specific people together: treat as a block, 2 × (n − 1)!; nCr = n!/(r!(n − r)!). Probability = favourable/total; use the complement for 'at least one' (3 coins, at least one head: 1 − 1/8 = 7/8); two dice sum 8: 5/36. Clock angle between hands at H:M = |30H − 5.5M| (3:40 → 130°)." },
      { t: "trap", x: "'Increased by 150 %' means ×2.5, not ×1.5. 'A is 20 % more than B' does not make B 20 % less than A (it is 16⅔ % less). A 'dozen' problems: 'less than' vs 'at most'. In speed problems convert units before dividing. Zero is even; 1 is neither prime nor composite; 2 is the only even prime." }
    ]}
  ],

  summary: "% change on the original base; successive a %, b % ⇒ a + b + ab/100; profit on CP, discount on MP, SP = CP(1 + m/100)(1 − d/100); SI = PRT/100, CI = P(1 + R/100)ᵀ − P, 2-year difference P(R/100)². Ratios: scale the shared term; division in m:n; alligation q₁:q₂ = (c₂ − mean):(mean − c₁); average = total/count; ages via linear equations. Work: rates add, together ab/(a + b); pipes subtract outlets; men × days constant; wages ∝ work. Speed: ×5/18 to m/s; equal-distance average 2ab/(a + b); train (L + P)/v; boats b ± s; relative speed. Numbers: divisibility rules, last-digit cycles of 4, reduce remainders, LCM×GCD = product, AP sum n(a + l)/2, series by differences/ratios. Counting: block method, nCr; probability by complement; clock |30H − 5.5M|.",

  examples: [
    { q: "A shopkeeper marks an item 25 % above cost and gives a 12 % discount. Find the profit %.",
      a: "SP = CP × 1.25 × 0.88 = 1.1 CP ⇒ profit 10 %." },
    { q: "Pipe A fills a tank in 8 h, pipe B in 12 h, and drain C empties it in 24 h. All three open: how long to fill?",
      a: "Rates per hour: 1/8 + 1/12 − 1/24 = (3 + 2 − 1)/24 = 4/24 ⇒ 6 hours." },
    { q: "Find the remainder when 3⁴⁰ is divided by 5, and the last digit of 2²⁰.",
      a: "3⁴ = 81 ≡ 1 (mod 5), so 3⁴⁰ = (3⁴)¹⁰ ≡ 1: remainder 1. Last digits of 2ⁿ cycle 2, 4, 8, 6; 20 ≡ 0 (mod 4) ⇒ last digit 6." }
  ],

  videos: [
    { title: "NPTEL — Engineering Mathematics / Quantitative Aptitude modules on the GATE portal (General Aptitude)", url: "https://gate.nptel.ac.in/", note: "Official GA practice material and previous-year patterns." },
    { title: "Khan Academy — Arithmetic & pre-algebra: ratios, percentages, rates", url: "https://www.khanacademy.org/math/arithmetic", note: "Quick refreshers on percentages, ratios and rate problems." },
    { title: "Khan Academy — Statistics & probability: basic counting and probability", url: "https://www.khanacademy.org/math/statistics-probability", note: "Permutations, combinations and simple probability." }
  ],

  flashcards: [
    { f: "Successive changes of a % and b %", b: "net a + b + ab/100 (e.g. +20 then −20 ⇒ −4 %)" },
    { f: "Profit % vs discount % bases", b: "profit on cost price; discount on marked price" },
    { f: "SP with markup m % and discount d %", b: "CP(1 + m/100)(1 − d/100)" },
    { f: "CI − SI for 2 years", b: "P(R/100)²" },
    { f: "Combine a:b = p:q and b:c = r:s", b: "scale b to LCM(q, r), then read a:b:c" },
    { f: "Alligation rule", b: "q₁ : q₂ = (c₂ − mean) : (mean − c₁)" },
    { f: "A in a days, B in b days: together", b: "ab/(a + b) days (rates add)" },
    { f: "km/h to m/s", b: "multiply by 5/18" },
    { f: "Average speed for equal distances at a and b", b: "2ab/(a + b)" },
    { f: "Train crossing a platform", b: "time = (train length + platform length)/speed" },
    { f: "Last digit of 7ⁿ", b: "cycle 7, 9, 3, 1 (period 4)" },
    { f: "Clock angle at H:M", b: "|30H − 5.5M| degrees" }
  ],

  questions: [
    // ---------- Level 1 (5) ----------
    { id: "s8t02-L1-1", level: 1, type: "nat", marks: 1, q: "15 % of a number is 36. The number is ______.", answer: 240, tol: 0.001,
      why: "0.15x = 36 ⇒ x = 36/0.15 = 240." },
    { id: "s8t02-L1-2", level: 1, type: "nat", marks: 1, q: "₹140 is divided between two people in the ratio 2 : 5. The larger share is ₹ ______.", answer: 100, tol: 0.001,
      why: "The larger share is 5 parts of 7: 140 × 5/7 = 100." },
    { id: "s8t02-L1-3", level: 1, type: "mcq", marks: 1, q: "A speed of 72 km/h equals", options: ["25 m/s", "20 m/s", "72 m/s", "15 m/s"], answer: 1,
      why: "km/h to m/s multiplies by 5/18: 72 × 5/18 = 20 m/s." },
    { id: "s8t02-L1-4", level: 1, type: "nat", marks: 1, q: "An item costing ₹250 is sold for ₹290. The profit percentage is ______.", answer: 16, tol: 0.001,
      why: "Profit = 290 − 250 = 40 on a cost of 250: 40/250 × 100 = 16 %." },
    { id: "s8t02-L1-5", level: 1, type: "mcq", marks: 1, q: "The next term of the series 3, 8, 15, 24, 35, … is", options: ["44", "50", "48", "46"], answer: 2,
      why: "Differences 5, 7, 9, 11, 13 (each term is n² − 1)." },

    // ---------- Level 2 (6) ----------
    { id: "s8t02-L2-1", level: 2, type: "nat", marks: 1, q: "A price is increased by 30 % and then decreased by 30 %. The net percentage change is ______ (negative for a decrease).", answer: -9, tol: 0.001,
      why: "1.3 × 0.7 = 0.91, a 9 % fall." },
    { id: "s8t02-L2-2", level: 2, type: "nat", marks: 1, q: "A can do a job in 10 days and B in 15 days. Working together they finish it in ______ days. (1 decimal place)", answer: 6, tol: 0.01,
      why: "1/(1/10 + 1/15) = 1/(5/30) = 6." },
    { id: "s8t02-L2-3", level: 2, type: "mcq", marks: 1, q: "a : b = 3 : 4 and b : c = 6 : 7. Then a : b : c =", options: ["6 : 8 : 7", "9 : 12 : 21", "3 : 4 : 7", "9 : 12 : 14"], answer: 3,
      why: "Scale b to 12: a:b = 9:12 and b:c = 12:14, so a:b:c = 9:12:14." },
    { id: "s8t02-L2-4", level: 2, type: "nat", marks: 1, q: "A train 200 m long running at 72 km/h passes a 300 m platform in ______ seconds.", answer: 25, tol: 0.001,
      why: "500 m / 20 m/s." },
    { id: "s8t02-L2-5", level: 2, type: "nat", marks: 1, q: "The remainder when 3¹⁰ is divided by 7 is ______.", answer: 4, tol: 0.001,
      why: "3⁶ ≡ 1 (mod 7) ⇒ 3¹⁰ ≡ 3⁴ = 81 ≡ 4." },
    { id: "s8t02-L2-6", level: 2, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["Two successive discounts of 10 % and 20 % equal a single discount of 28 %", "If A is 25 % more than B, then B is 20 % less than A", "LCM(12, 18) × GCD(12, 18) = 108", "Doubling money at 12.5 % simple interest takes 8 years"], answer: [0, 1, 3],
      why: "0.9 × 0.8 = 0.72; 1.25B ⇒ B = 0.8A; LCM × GCD = 36 × 6 = 216 = 12 × 18, not 108; 100/12.5 = 8." },

    // ---------- Level 3 (6) ----------
    { id: "s8t02-L3-1", level: 3, type: "nat", marks: 2, q: "A shopkeeper marks goods 30 % above cost and allows a 10 % discount. On a cost of ₹400 the selling price is ₹ ______.", answer: 468, tol: 0.001,
      why: "400 × 1.3 × 0.9." },
    { id: "s8t02-L3-2", level: 3, type: "nat", marks: 2, q: "A pipe fills a tank in 8 hours; a drain empties it in 12 hours. With both open, the empty tank fills in ______ hours.", answer: 24, tol: 0.001,
      why: "1/8 − 1/12 = 1/24 per hour." },
    { id: "s8t02-L3-3", level: 3, type: "nat", marks: 2, q: "A car covers 60 km at 40 km/h and the next 60 km at 60 km/h. Its average speed is ______ km/h.", answer: 48, tol: 0.001,
      why: "120 km in 1.5 + 1 = 2.5 hours (2ab/(a + b) = 4800/100)." },
    { id: "s8t02-L3-4", level: 3, type: "mcq", marks: 1, q: "The last digit of 3⁵⁰ is", options: ["9", "3", "1", "7"], answer: 0,
      why: "Cycle 3, 9, 7, 1; 50 mod 4 = 2 → second entry of the cycle." },
    { id: "s8t02-L3-5", level: 3, type: "nat", marks: 2, q: "The compound interest on ₹4,000 at 10 % per annum for 2 years is ₹ ______.", answer: 840, tol: 0.01,
      why: "4000(1.1² − 1) = 4000 × 0.21." },
    { id: "s8t02-L3-6", level: 3, type: "msq", marks: 2, q: "A father is four times as old as his son; in 20 years he will be twice as old. Which statements are TRUE?", options: ["The son is 10 now", "The father is 40 now", "In 20 years the father will be 60", "The father is currently 45"], answer: [0, 1, 2],
      why: "4s + 20 = 2(s + 20) ⇒ s = 10, father 40, 60 in twenty years." },

    // ---------- Level 4 (6) ----------
    { id: "s8t02-L4-1", level: 4, type: "nat", marks: 2, q: "4 litres of a 20 % acid solution are mixed with 6 litres of a 45 % solution. The resulting concentration is ______ %.", answer: 35, tol: 0.001,
      why: "Acid: 0.2 × 4 + 0.45 × 6 = 0.8 + 2.7 = 3.5 litres in 10 litres → 35 %." },
    { id: "s8t02-L4-2", level: 4, type: "nat", marks: 2, q: "A, B and C can do a job in 12, 20 and 30 days respectively. Working together they finish it in ______ days.", answer: 6, tol: 0.001,
      why: "Rates 5 + 3 + 2 = 10 sixtieths per day." },
    { id: "s8t02-L4-3", level: 4, type: "nat", marks: 2, q: "A boat's speed in still water is 12 km/h and the stream flows at 3 km/h. The total time to go 45 km downstream and return is ______ hours.", answer: 8, tol: 0.001,
      why: "45/15 + 45/9 = 3 + 5." },
    { id: "s8t02-L4-4", level: 4, type: "nat", marks: 2, q: "The average of 6 numbers is 25. When one number is removed, the average of the remaining five is 22. The removed number is ______.", answer: 40, tol: 0.001,
      why: "Old total 6 × 25 = 150; new total 5 × 22 = 110; the removed number is 150 − 110 = 40." },
    { id: "s8t02-L4-5", level: 4, type: "mcq", marks: 2, q: "The angle between the hands of a clock at 4:50 is", options: ["145°", "150°", "155°", "165°"], answer: 2,
      why: "|30 × 4 − 5.5 × 50| = |120 − 275| = 155." },
    { id: "s8t02-L4-6", level: 4, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["6 people can be seated in a row with two particular people together in 240 ways", "The probability that two dice sum to 9 is 1/9", "The probability of at least one head in 4 coin tosses is 15/16", "8C3 = 28"], answer: [0, 1, 2],
      why: "2 × 5! = 240; (3,6),(4,5),(5,4),(6,3) = 4/36; 1 − 1/16; 8C3 = 56." },

    // ---------- Level 5 boss (7) ----------
    { id: "s8t02-L5-1", level: 5, type: "nat", marks: 1, q: "A number increased by 120 % becomes 88. The number is ______.", answer: 40, tol: 0.001,
      why: "An increase of 120 % multiplies by 2.2: 2.2x = 88 ⇒ x = 40." },
    { id: "s8t02-L5-2", level: 5, type: "mcq", marks: 1, q: "The next term of 2, 5, 11, 23, … is", options: ["45", "47", "46", "48"], answer: 1,
      why: "Each term is 2 × previous + 1." },
    { id: "s8t02-L5-3", level: 5, type: "nat", marks: 2, q: "8 men can complete a job in 15 days. The number of days 12 men need is ______.", answer: 10, tol: 0.001,
      why: "8 × 15 = 120 man-days; 120/12." },
    { id: "s8t02-L5-4", level: 5, type: "nat", marks: 2, q: "The sum of the arithmetic series 4 + 8 + 12 + … + 96 is ______.", answer: 1200, tol: 0.001,
      why: "24 terms × (4 + 96)/2." },
    { id: "s8t02-L5-5", level: 5, type: "mcq", marks: 2, q: "A sells an item to B at 20 % profit; B sells it to C at 25 % loss for ₹900. A's cost price was", options: ["₹1,000", "₹1,200", "₹960", "₹1,080"], answer: 0,
      why: "B's cost = 900/0.75 = 1200 = 1.2 × A's cost ⇒ 1000." },
    { id: "s8t02-L5-6", level: 5, type: "nat", marks: 2, q: "The difference between compound interest and simple interest on ₹8,000 at 5 % per annum for 2 years is ₹ ______.", answer: 20, tol: 0.001,
      why: "P(R/100)² = 8000 × 0.0025." },
    { id: "s8t02-L5-7", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["The remainder when 2⁴⁰ is divided by 5 is 1", "The last digit of 3²⁰ is 1", "GCD(96, 144) = 24", "LCM(8, 12, 20) = 240"], answer: [0, 1],
      why: "2⁴ ≡ 1 (mod 5) so 2⁴⁰ ≡ 1; 3ⁿ last digits cycle 3, 9, 7, 1 and 20 is a multiple of 4; GCD = 48; LCM = 120." }
  ]
};

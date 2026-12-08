// Topic pack: s4t01 Programming in Python — semantics and output prediction  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s4t01"] = {
  id: "s4t01",
  title: "Programming in Python",
  whyItMatters: "GATE DA prints 5–12 lines of Python and asks 'what is the output?'. The traps are always the same handful: names are references (aliasing), mutable default arguments, integer vs float division, operator precedence (** is right-associative), slicing rules, scope (LEGB, nonlocal/global), generators that exhaust, and dictionary/set ordering. Learn the traps and the questions become mechanical.",

  surveyQuestions: [
    "Why does b = a; b.append(1) change a for a list but not for an int?",
    "What is wrong with def f(x, acc=[]) and when exactly is the default evaluated?",
    "What do 7 // 2, −7 // 2, 7 % −2, 2 ** 3 ** 2 and round(2.5) evaluate to, and why?",
    "What do s[::−1], s[1:−1], s[5:2] and s[::2] give?",
    "What is LEGB scope, and when do I need nonlocal vs global?",
    "How do generators, iterators and list comprehensions differ in memory and reuse?"
  ],

  mindmap: {
    label: "Python semantics",
    children: [
      { label: "Objects & names", children: [
        { label: "assignment binds a name, never copies" },
        { label: "mutable: list, dict, set; immutable: int, str, tuple" },
        { label: "is vs ==; id()" },
        { label: "[[0]*n]*m shares rows" },
        { label: "shallow copy list(a), a[:]; deepcopy" }
      ]},
      { label: "Functions", children: [
        { label: "default args evaluated once at def" },
        { label: "*args, **kwargs" },
        { label: "LEGB; nonlocal, global" },
        { label: "closures capture variables, not values (late binding)" },
        { label: "recursion; memoisation" }
      ]},
      { label: "Numbers & operators", children: [
        { label: "/ true division, // floor, % sign of divisor" },
        { label: "** right-assoc; -2**2 = -4" },
        { label: "round half to even" },
        { label: "and/or return operands; chained comparisons" }
      ]},
      { label: "Sequences", children: [
        { label: "slicing s[a:b:c], out-of-range ok" },
        { label: "list methods return None (sort, append)" },
        { label: "sorted vs sort; key=, reverse=" },
        { label: "string immutability; join/split" }
      ]},
      { label: "Dicts, sets, iteration", children: [
        { label: "dict keeps insertion order" },
        { label: "set removes duplicates; no order guaranteed" },
        { label: "zip, enumerate, map, filter" },
        { label: "generators: lazy, single pass" }
      ]},
      { label: "Exceptions", children: [
        { label: "try/except/else/finally order" },
        { label: "finally runs even on return" }
      ]}
    ]
  },

  notes: [
    { cue: "Names, mutability, aliasing", items: [
      { t: "def", x: "Assignment binds a name to an object; it never copies. Two names bound to the same mutable object see each other's changes: a = [1, 2]; b = a; b.append(3) leaves a == [1, 2, 3]. For immutables (int, float, str, tuple) 'in-place' operations create a new object, so a = 5; b = a; b += 1 leaves a == 5." },
      { t: "trap", x: "grid = [[0] * 3] * 2 builds ONE inner list referenced twice: grid[0][0] = 7 gives [[7, 0, 0], [7, 0, 0]]. Use [[0] * 3 for _ in range(2)] for independent rows. Likewise x = [1]; y = x * 2 copies references of the elements, which only matters when elements are themselves mutable." },
      { t: "formula", x: "Copies: list(a), a[:], a.copy() are shallow (nested objects shared); copy.deepcopy(a) recurses. 'is' compares identity, '==' compares value: [1] == [1] is True, [1] is [1] is False. Augmented assignment on a list (a += [4]) mutates in place (extend), whereas a = a + [4] rebinds to a new list — the difference shows when another name aliases the old list." },
      { t: "example", x: "def add(item, bag=[]): bag.append(item); return bag — the default list is created once at def time, so add(1) → [1] and a later add(2) → [1, 2]. Fix: bag=None then bag = [] if bag is None else bag." }
    ]},
    { cue: "Operators and numbers", items: [
      { t: "formula", x: "/ is true division (always float): 9 / 3 == 3.0. // floors toward −∞: 9 // 2 == 4, −9 // 2 == −5. % takes the sign of the divisor: −9 % 2 == 1, 9 % −2 == −1, and a == (a // b) * b + a % b always holds. divmod(−9, 2) == (−5, 1)." },
      { t: "trap", x: "** is right-associative and binds tighter than unary minus: 2 ** 2 ** 3 = 2 ** 8 = 256 and −3 ** 2 = −9, while (−3) ** 2 = 9. round() uses banker's rounding: round(0.5) = 0, round(1.5) = 2, round(3.5) = 4; round(2.675, 2) = 2.67 because of binary floating point. 0.1 + 0.2 == 0.3 is False." },
      { t: "formula", x: "and / or return one of their operands, not a bool: 0 or 'x' → 'x'; 3 and 0 → 0; '' or None → None. Chained comparisons: 1 < 2 < 3 is (1 < 2) and (2 < 3); 3 > 2 > 2 is False. bool([]) is False, bool([0]) is True. int('12') + 1 = 13 but '12' + 1 raises TypeError; '12' * 2 = '1212'." }
    ]},
    { cue: "Sequences, slicing, sorting", items: [
      { t: "formula", x: "s[a:b:c] takes indices a, a+c, … while < b (or > b for negative c); omitted a/b mean 'from the start / to the end' in the direction of travel. Out-of-range bounds are clipped, never an error: 'python'[2:100] == 'thon', 'python'[4:1] == '' (empty), 'python'[::−1] == 'nohtyp', 'python'[−2:] == 'on', 'python'[1:−1] == 'ytho', 'python'[::3] == 'ph'." },
      { t: "trap", x: "list.sort(), list.append(), list.reverse() and dict.update() return None, so x = lst.sort() makes x None. sorted(lst) returns a new list. Strings are immutable: s[0] = 'X' raises TypeError; build with join. tuple (1) is just an int; (1,) is a tuple. a, b = b, a swaps via a tuple on the right evaluated first." },
      { t: "example", x: "Stable sort with key: sorted(['bb', 'a', 'ccc', 'dd'], key=len) → ['a', 'bb', 'dd', 'ccc'] (ties keep original order). sorted({3: 'c', 1: 'a'}) iterates the keys → [1, 3]. max('apple', key=…) works on any iterable. 'hello'.count('l') = 2; 'a,b,,c'.split(',') = ['a', 'b', '', 'c'] (empty string kept)." }
    ]},
    { cue: "Scope, closures, generators", items: [
      { t: "def", x: "Name lookup is LEGB: Local, Enclosing function, Global, Built-in. Assigning to a name anywhere inside a function makes it local for the WHOLE function, so 'count += 1' inside a function with no declaration raises UnboundLocalError even if a global count exists. 'global name' binds to module scope; 'nonlocal name' binds to the nearest enclosing function scope (used in closures/counters)." },
      { t: "trap", x: "Closures capture variables, not values (late binding): fs = [lambda: i for i in range(3)] then [f() for f in fs] gives [2, 2, 2]. Capture the current value with a default argument: lambda i=i: i → [0, 1, 2]." },
      { t: "formula", x: "A generator function (contains yield) returns a lazy iterator; values are produced on demand and can be consumed only once: g = (x * x for x in range(4)); sum(g) = 14, then sum(g) = 0. list comprehension builds the whole list in memory. next(it) on an exhausted iterator raises StopIteration; next(it, default) avoids it. range is lazy and re-iterable; zip stops at the shortest input." },
      { t: "example", x: "Memoised recursion: cache = {}; def fib(n): if n < 2: return n; if n not in cache: cache[n] = fib(n−1) + fib(n−2); return cache[n]. fib(12) = 144 with 11 cache insertions; the naive version makes exponentially many calls (fib(5) naive makes 15 calls)." }
    ]},
    { cue: "Dicts, sets, exceptions", items: [
      { t: "formula", x: "dict preserves insertion order (Python 3.7+); re-assigning an existing key keeps its original position. d.get(k, default) never raises; d[k] raises KeyError. {**a, **b} merges with b winning. Dict keys must be hashable: lists cannot be keys, tuples can. set(iterable) drops duplicates; len(set('mississippi')) = 4." },
      { t: "formula", x: "try / except / else / finally: else runs only if no exception; finally always runs, even after a return in try or except — and a return inside finally overrides the earlier return value. Catching Exception does not catch KeyboardInterrupt/SystemExit. Uncaught ZeroDivisionError from 1/0; 1//0 also raises; 1.0/0 raises too (no inf)." },
      { t: "example", x: "Iteration helpers: list(enumerate('ab', 1)) → [(1, 'a'), (2, 'b')]; dict(zip('xy', [1, 2])) → {'x': 1, 'y': 2}; list(map(str, [1, 2])) → ['1', '2']; list(filter(None, [0, 1, '', 'a'])) → [1, 'a']. Modifying a list while iterating over it skips elements; iterate over a copy instead." }
    ]}
  ],

  summary: "Names bind, never copy: aliasing bites for list/dict/set, not for int/str/tuple; [[0]*n]*m shares rows; shallow vs deepcopy; is vs ==. Default args evaluate once at def. / is float, // floors to −∞, % follows the divisor's sign; ** is right-assoc and beats unary minus; round is half-to-even. Slices clip silently; s[::−1] reverses; sort/append return None; sorted is stable. LEGB; assignment makes a name local for the whole function (UnboundLocalError); nonlocal vs global; closures bind late. Generators are lazy and single-use; zip stops at the shortest. Dicts keep insertion order; sets drop duplicates. finally always runs and its return wins.",

  examples: [
    { q: "What is printed?\n\ndef f(x, acc=[]):\n    acc.append(x)\n    return len(acc)\n\nprint(f(10), f(20), f(30, []), f(40))",
      a: "3 calls share the single default list: f(10) → 1, f(20) → 2; f(30, []) uses a fresh list → 1; f(40) appends to the shared list again → 3. Output: 1 2 1 3." },
    { q: "What is printed?\n\nm = [[0] * 2] * 3\nm[1][0] = 5\nprint(m)",
      a: "All three rows are the same list object, so [[5, 0], [5, 0], [5, 0]]." },
    { q: "What is printed?\n\ndef outer():\n    n = 0\n    def inc():\n        nonlocal n\n        n += 2\n        return n\n    return inc\n\ng = outer()\ng(); g()\nprint(g())",
      a: "The closure keeps n alive and nonlocal lets inc rebind it: 2, 4, 6 — printed 6." }
  ],

  videos: [
    { title: "NPTEL — Programming, Data Structures and Algorithms using Python (Madhavan Mukund)", url: "https://onlinecourses.nptel.ac.in/noc24_cs45/preview", note: "The GATE DA syllabus for this section is essentially this course's weeks 1–3." },
    { title: "The Python Tutorial (official) — sections 3–5 and 8 (control flow, data structures, errors)", url: "https://docs.python.org/3/tutorial/", note: "Read 4.8 (default argument values) and 5.1 (list methods) slowly." },
    { title: "MIT OCW 6.0001 Introduction to Computer Science and Programming in Python", url: "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/", note: "Lectures 5–7 cover aliasing, recursion and testing." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'Programming in Python'." }
  ],

  flashcards: [
    { f: "b = a; b.append(1) — does a change?", b: "Yes for a list (same object). Rebinding b = b + [1] would not." },
    { f: "[[0]*3]*2 then m[0][0] = 1", b: "[[1,0,0],[1,0,0]] — both rows are the same list" },
    { f: "Mutable default argument", b: "created once at def time; shared across calls — use None sentinel" },
    { f: "7 // 2, −7 // 2, −7 % 2", b: "3, −4, 1 (floor toward −∞; % takes the divisor's sign)" },
    { f: "2 ** 3 ** 2 and −2 ** 2", b: "512 (right-assoc) and −4 (** binds before unary minus)" },
    { f: "round(0.5), round(1.5), round(2.5)", b: "0, 2, 2 — round half to even" },
    { f: "'abcdef'[::−1], [1:−1], [4:1], [::2]", b: "'fedcba', 'bcde', '', 'ace'" },
    { f: "x = lst.sort(); what is x?", b: "None — sort() mutates in place; sorted() returns a new list" },
    { f: "LEGB", b: "Local → Enclosing → Global → Built-in" },
    { f: "count += 1 in a function, count is global", b: "UnboundLocalError unless 'global count' is declared" },
    { f: "nonlocal vs global", b: "nonlocal rebinds in the enclosing function; global in module scope" },
    { f: "[lambda: i for i in range(3)] called", b: "[2, 2, 2] — late binding; use lambda i=i: i" },
    { f: "A generator after being fully consumed", b: "yields nothing more; sum(g) a second time is 0" },
    { f: "0 or 'x';  3 and 0;  '' or None", b: "'x', 0, None — and/or return operands" },
    { f: "is vs ==", b: "identity vs equality; [1] == [1] True, [1] is [1] False" },
    { f: "Dict ordering (3.7+)", b: "insertion order; reassigning a key keeps its position" },
    { f: "try/except/else/finally", b: "else if no exception; finally always, even after return (its own return wins)" },
    { f: "zip of unequal lengths", b: "stops at the shortest" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s4t01-L1-1", level: 1, type: "mcq", marks: 1, q: "Output of:\n\nprint(7 // 2, 7 % 2, 7 / 2)", options: ["3 1 3.5", "3 1 3", "4 1 3.5", "3.5 1 3.5"], answer: 0,
      why: "// floors, % is the remainder, / is true division." },
    { id: "s4t01-L1-2", level: 1, type: "mcq", marks: 1, q: "Output of:\n\na = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))", options: ["0", "Error", "4", "3"], answer: 2,
      why: "a and b name the same list." },
    { id: "s4t01-L1-3", level: 1, type: "nat", marks: 1, q: "The value of 3 ** 2 ** 2 is ______.", answer: 81, tol: 0.001,
      why: "Right-associative: 3 ** (2 ** 2) = 3 ** 4 = 81." },
    { id: "s4t01-L1-4", level: 1, type: "mcq", marks: 1, q: "Output of:\n\ns = 'gateda'\nprint(s[::-1])", options: ["gtd", "gateda", "aeg", "adetag"], answer: 3,
      why: "Step −1 reverses the string." },
    { id: "s4t01-L1-5", level: 1, type: "mcq", marks: 1, q: "Output of:\n\nx = [3, 1, 2]\ny = x.sort()\nprint(y)", options: ["[1, 2, 3]", "None", "[3, 1, 2]", "Error"], answer: 1,
      why: "sort() sorts in place and returns None." },
    { id: "s4t01-L1-6", level: 1, type: "nat", marks: 1, q: "The value of len(set([1, 2, 2, 3, 3, 3])) is ______.", answer: 3, tol: 0.001,
      why: "A set keeps one copy of each distinct element." },
    { id: "s4t01-L1-7", level: 1, type: "mcq", marks: 1, q: "Output of:\n\nprint(-11 // 4)", options: ["-3", "-2.75", "3", "-2"], answer: 0,
      why: "Floor division rounds −2.75 toward −∞, giving −3." },

    // ---------- Level 2 (8) ----------
    { id: "s4t01-L2-1", level: 2, type: "mcq", marks: 1, q: "Output of:\n\ndef f(x, lst=[]):\n    lst.append(x)\n    return lst\n\nf(1)\nprint(f(2))", options: ["[1]", "[1, 2]", "[2]", "Error"], answer: 1,
      why: "The default list is created once and reused by both calls." },
    { id: "s4t01-L2-2", level: 2, type: "mcq", marks: 1, q: "Output of:\n\nprint(round(4.5), round(5.5), round(6.5))", options: ["5 6 6", "4 5 6", "5 6 7", "4 6 6"], answer: 3,
      why: "Python rounds half to even: 4.5 → 4, 5.5 → 6, 6.5 → 6." },
    { id: "s4t01-L2-3", level: 2, type: "mcq", marks: 1, q: "Output of:\n\nprint(-7 % 3, 7 % -3)", options: ["1 -1", "-1 1", "2 -2", "2 2"], answer: 2,
      why: "The result takes the sign of the divisor: −7 = 3·(−3) + 2; 7 = (−3)·(−3) − 2." },
    { id: "s4t01-L2-4", level: 2, type: "nat", marks: 1, q: "Output of:\n\ns = 'programming'\nprint(len(s[2:8]))", answer: 6, tol: 0.001,
      why: "Indices 2..7 → 'ogramm', six characters." },
    { id: "s4t01-L2-5", level: 2, type: "mcq", marks: 1, q: "Output of:\n\nprint(0 or 'a', 5 and 0, [] or None)", options: ["a 0 None", "False False False", "a 5 None", "True 0 None"], answer: 0,
      why: "or returns the first truthy operand (or the last one); and returns the first falsy operand (or the last one)." },
    { id: "s4t01-L2-6", level: 2, type: "mcq", marks: 1, q: "Output of:\n\na = [1, 2]\nb = a[:]\nb.append(3)\nprint(a, b)", options: ["[1, 2] [1, 2]", "[1, 2, 3] [1, 2, 3]", "[1, 2] [1, 2, 3]", "Error"], answer: 2,
      why: "a[:] is a (shallow) copy, so a is untouched." },
    { id: "s4t01-L2-7", level: 2, type: "nat", marks: 1, q: "Output of:\n\nprint(-2 ** 2 + (-2) ** 2)", answer: 0, tol: 0.001,
      why: "−(2²) + (−2)² = −4 + 4." },
    { id: "s4t01-L2-8", level: 2, type: "msq", marks: 2, q: "Which expressions evaluate to True?", options: ["[1, 2] == [1, 2]", "(1, 2) == (1, 2)", "'5' == 5", "1 < 2 < 3"], answer: [0, 1, 3],
      why: "Equality compares values of the same kind; a string never equals an int; comparisons chain." },

    // ---------- Level 3 (8) ----------
    { id: "s4t01-L3-1", level: 3, type: "mcq", marks: 2, q: "Output of:\n\ng = [[0] * 2] * 2\ng[0][1] = 9\nprint(g)", options: ["[[9, 0], [9, 0]]", "[[0, 9], [0, 9]]", "Error", "[[0, 9], [0, 0]]"], answer: 1,
      why: "Both rows are the same inner list object." },
    { id: "s4t01-L3-2", level: 3, type: "nat", marks: 2, q: "Output of:\n\ndef f(n):\n    if n <= 1:\n        return 1\n    return n * f(n - 2)\n\nprint(f(7))", answer: 105, tol: 0.001,
      why: "7·5·3·f(1) = 7·5·3·1 = 105." },
    { id: "s4t01-L3-3", level: 3, type: "mcq", marks: 2, q: "Output of:\n\nx = 10\ndef f():\n    x += 1\n    return x\n\nprint(f())", options: ["11", "None", "10", "UnboundLocalError"], answer: 3,
      why: "Assignment inside f makes x local for the whole function, so the read in x += 1 happens before any local binding." },
    { id: "s4t01-L3-4", level: 3, type: "mcq", marks: 2, q: "Output of:\n\nd = {}\nd['b'] = 1\nd['a'] = 2\nd['b'] = 3\nprint(list(d))", options: ["['b', 'a']", "['b', 'a', 'b']", "['a', 'b']", "['a']"], answer: 0,
      why: "Dicts keep insertion order; reassigning 'b' keeps its original position." },
    { id: "s4t01-L3-5", level: 3, type: "nat", marks: 2, q: "Output of:\n\ng = (i * 2 for i in range(5))\nprint(sum(g) + sum(g))", answer: 20, tol: 0.001,
      why: "First sum consumes the generator: 0+2+4+6+8 = 20; the second sum over the exhausted generator is 0." },
    { id: "s4t01-L3-6", level: 3, type: "mcq", marks: 2, q: "Output of:\n\nwords = ['kiwi', 'fig', 'plum', 'date']\nprint(sorted(words, key=len))", options: ["['date', 'fig', 'kiwi', 'plum']", "['fig', 'plum', 'kiwi', 'date']", "['fig', 'kiwi', 'plum', 'date']", "['fig', 'date', 'kiwi', 'plum']"], answer: 2,
      why: "Stable sort by length: 'fig' (3) first, then the 4-letter words in their original order." },
    { id: "s4t01-L3-7", level: 3, type: "nat", marks: 2, q: "Output of:\n\nt = 0\nfor i in range(1, 6):\n    if i % 2 == 0:\n        continue\n    t += i\nelse:\n    t += 100\nprint(t)", answer: 109, tol: 0.001,
      why: "Odd i: 1 + 3 + 5 = 9; the loop finishes without break, so the else adds 100." },
    { id: "s4t01-L3-8", level: 3, type: "msq", marks: 2, q: "Which statements about Python are TRUE?", options: ["Strings are immutable", "Tuples can be dictionary keys", "list.append returns the updated list", "A set can contain a list"], answer: [0, 1],
      why: "append returns None; lists are unhashable so cannot be set members or dict keys." },

    // ---------- Level 4 (8) ----------
    { id: "s4t01-L4-1", level: 4, type: "mcq", marks: 2, q: "Output of:\n\nfs = [lambda x: x * i for i in range(1, 4)]\nprint([f(2) for f in fs])", options: ["Error", "[6, 6, 6]", "[2, 4, 6]", "[0, 2, 4]"], answer: 1,
      why: "Each lambda looks up i when called, and after the loop i is 3 (late binding): 2 × 3 for all three." },
    { id: "s4t01-L4-2", level: 4, type: "nat", marks: 2, q: "Output of:\n\ndef make():\n    total = 0\n    def add(v):\n        nonlocal total\n        total += v\n        return total\n    return add\n\na = make()\nb = make()\na(5); a(6)\nb(1)\nprint(a(0) + b(0))", answer: 12, tol: 0.001,
      why: "Each call to make() creates its own total: a's is 11, b's is 1." },
    { id: "s4t01-L4-3", level: 4, type: "mcq", marks: 2, q: "Output of:\n\ndef f():\n    try:\n        return 'try'\n    finally:\n        return 'finally'\n\nprint(f())", options: ["try finally", "Error", "try", "finally"], answer: 3,
      why: "finally always runs, and a return inside it overrides the earlier return." },
    { id: "s4t01-L4-4", level: 4, type: "nat", marks: 2, q: "Output of:\n\ncount = 0\ndef fib(n):\n    global count\n    count += 1\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nfib(6)\nprint(count)", answer: 25, tol: 0.001,
      why: "Calls C(n) = 1 + C(n−1) + C(n−2), C(0) = C(1) = 1: 1, 1, 3, 5, 9, 15, 25." },
    { id: "s4t01-L4-5", level: 4, type: "mcq", marks: 2, q: "Output of:\n\na = [1, 2, 3]\nb = a\na += [4]\na = a + [5]\nprint(b)", options: ["[1, 2, 3, 5]", "[1, 2, 3, 4]", "[1, 2, 3]", "[1, 2, 3, 4, 5]"], answer: 1,
      why: "+= extends the shared list in place; a + [5] then rebinds a to a new list that b does not see." },
    { id: "s4t01-L4-6", level: 4, type: "nat", marks: 2, q: "Output of:\n\nprint(len(list(zip('abc', [1, 2], range(10)))))", answer: 2, tol: 0.001,
      why: "zip stops at the shortest input, which has 2 elements." },
    { id: "s4t01-L4-7", level: 4, type: "mcq", marks: 2, q: "Output of:\n\ns = 'x,,y,,'\nparts = s.split(',')\nprint(len(parts), parts.count(''))", options: ["3 0", "4 2", "5 2", "5 3"], answer: 3,
      why: "split keeps empty fields between and after delimiters: ['x', '', 'y', '', '']." },
    { id: "s4t01-L4-8", level: 4, type: "msq", marks: 2, q: "Consider:\n\nimport copy\nx = [[1], [2]]\ny = list(x)\nz = copy.deepcopy(x)\nx[0].append(9)\nx.append([3])\n\nWhich statements are TRUE afterwards?", options: ["y[0] == [1, 9]", "z[0] == [1]", "len(y) == 2", "len(z) == 3"], answer: [0, 1, 2],
      why: "list(x) is shallow: y shares the inner lists but not the outer one. deepcopy shares nothing." },

    // ---------- Level 5 boss (9) ----------
    { id: "s4t01-L5-1", level: 5, type: "nat", marks: 1, q: "Output of:\n\nprint(17 // -5 + 17 % -5)", answer: -7, tol: 0.001,
      why: "17 // −5 = −4 (floor of −3.4), 17 % −5 = −3; sum −7." },
    { id: "s4t01-L5-2", level: 5, type: "mcq", marks: 1, q: "Output of:\n\nprint('algorithm'[1:-1:2])", options: ["lgrt", "loi", "loih", "algo"], answer: 2,
      why: "Indices 1, 3, 5, 7 (stop before index 8): 'l', 'o', 'i', 'h'." },
    { id: "s4t01-L5-3", level: 5, type: "nat", marks: 2, q: "Output of:\n\ndef f(*args, **kw):\n    return len(args) * 10 + len(kw)\n\nprint(f(1, 2, 3, a=4, b=5))", answer: 32, tol: 0.001,
      why: "Three positional arguments and two keyword arguments." },
    { id: "s4t01-L5-4", level: 5, type: "mcq", marks: 2, q: "Output of:\n\ndef gen():\n    yield 1\n    yield 2\n    return 3\n\ng = gen()\nprint(next(g), next(g), next(g, 'end'))", options: ["1 2 end", "StopIteration error", "1 2 None", "1 2 3"], answer: 0,
      why: "After two yields the generator is exhausted; next with a default returns the default instead of raising." },
    { id: "s4t01-L5-5", level: 5, type: "nat", marks: 2, q: "Output of:\n\nmemo = {}\ndef p(n):\n    if n in memo:\n        return memo[n]\n    if n < 3:\n        r = 1\n    else:\n        r = p(n - 1) + p(n - 3)\n    memo[n] = r\n    return r\n\nprint(p(9))", answer: 19, tol: 0.001,
      why: "n < 3 gives p(0) = p(1) = p(2) = 1. Then p(3) = p(2) + p(0) = 2, p(4) = 3, p(5) = 4, p(6) = p(5) + p(3) = 6, p(7) = p(6) + p(4) = 9, p(8) = p(7) + p(5) = 13, p(9) = p(8) + p(6) = 19 (the Padovan-like sequence)." },
    { id: "s4t01-L5-6", level: 5, type: "mcq", marks: 2, q: "Output of:\n\nx = 5\ndef outer():\n    x = 7\n    def inner():\n        global x\n        x = 9\n    inner()\n    return x\n\nprint(outer(), x)", options: ["9 5", "7 9", "7 5", "9 9"], answer: 1,
      why: "global x in inner rebinds the module-level x to 9; outer's local x stays 7." },
    { id: "s4t01-L5-7", level: 5, type: "nat", marks: 2, q: "Output of:\n\nnums = [4, 1, 3, 2]\nfor n in nums:\n    if n % 2 == 0:\n        nums.remove(n)\nprint(sum(nums))", answer: 4, tol: 0.001,
      why: "Removing while iterating shifts elements: index 0 (4) removed → list [1, 3, 2]; the loop then looks at index 1 (3), index 2 (2) removed → [1, 3]. Sum 4." },
    { id: "s4t01-L5-8", level: 5, type: "mcq", marks: 2, q: "Output of:\n\ndef f(a, b=2, *rest, c=3):\n    return a + b + sum(rest) + c\n\nprint(f(1, 5, 10, 20, c=0))", options: ["36", "39", "Error", "38"], answer: 0,
      why: "a = 1, b = 5, rest = (10, 20), c = 0: 1 + 5 + 30 + 0." },
    { id: "s4t01-L5-9", level: 5, type: "msq", marks: 2, q: "Consider:\n\ndef f(items):\n    items = items + [0]\n    return items\n\ndef g(items):\n    items.extend([0])\n    return items\n\nL = [1]\nf(L)\ng(L)\n\nWhich statements are TRUE afterwards?", options: ["L == [1, 0]", "f rebinds its local name and leaves the caller's list unchanged", "g mutates the caller's list", "L == [1, 0, 0]"], answer: [0, 1, 2],
      why: "items + [0] builds a new list bound only to the local name; extend mutates the shared object once." }
  ]
};

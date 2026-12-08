// Topic pack: s4t02 Stacks, queues and linked lists  (Heavy tier)
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s4t02"] = {
  id: "s4t02",
  title: "Stacks, queues and linked lists",
  whyItMatters: "These three structures are the vocabulary for everything later: DFS uses a stack, BFS a queue, hash-table chaining a linked list. GATE DA questions are short and computational — evaluate a postfix expression, count the stack permutations, trace a pointer reversal, or give the cost of an operation in a given implementation.",

  surveyQuestions: [
    "What are the O(1) operations of a stack and a queue, and which Python structures give them?",
    "How is an infix expression converted to postfix, and how is postfix evaluated with one stack?",
    "How many output orders can a stack produce for n pushes in order (and which ones are impossible)?",
    "How does a circular array queue tell 'full' from 'empty'?",
    "What is the cost of insertion at the front/back/middle for singly vs doubly linked lists, with and without a tail pointer?",
    "How does Floyd's tortoise-and-hare detect a cycle?"
  ],

  mindmap: {
    label: "Linear structures",
    children: [
      { label: "Stack (LIFO)", children: [
        { label: "push/pop/peek O(1)" },
        { label: "Python list append/pop" },
        { label: "balanced brackets" },
        { label: "infix→postfix (shunting-yard)" },
        { label: "postfix evaluation" },
        { label: "stack permutations: Catalan Cₙ" },
        { label: "function call stack / recursion" }
      ]},
      { label: "Queue (FIFO)", children: [
        { label: "enqueue/dequeue O(1)" },
        { label: "collections.deque; list.pop(0) is O(n)" },
        { label: "circular array: (rear+1)%cap" },
        { label: "queue from two stacks (amortised O(1))" },
        { label: "deque: both ends O(1)" },
        { label: "priority queue ≠ FIFO" }
      ]},
      { label: "Linked lists", children: [
        { label: "singly: next; doubly: prev+next" },
        { label: "head insert O(1); tail insert O(n) w/o tail ptr" },
        { label: "search O(n), no random access" },
        { label: "reversal with three pointers" },
        { label: "Floyd cycle detection" },
        { label: "middle via slow/fast" },
        { label: "circular lists" }
      ]},
      { label: "Comparisons", children: [
        { label: "array: O(1) index, O(n) insert-middle" },
        { label: "list: O(1) insert given node, O(n) index" },
        { label: "dynamic array amortised O(1) append" }
      ]}
    ]
  },

  notes: [
    { cue: "Stack mechanics", items: [
      { t: "def", x: "A stack is last-in-first-out: push, pop and peek (top) are O(1). A Python list is a stack via append() and pop(); collections.deque works too. Popping an empty stack is an underflow error; a fixed-capacity array stack overflows when size == capacity." },
      { t: "formula", x: "Balanced brackets: push every opener; on a closer, pop and check it matches; at the end the stack must be empty. '([)]' fails because the popped '(' does not match ']'. The maximum stack depth during the scan equals the maximum nesting depth." },
      { t: "formula", x: "Postfix evaluation: scan left to right, push operands, and on an operator pop the top two (second popped is the LEFT operand), apply, push. For '5 1 2 + 4 * + 3 −': 1 2 + → 3; 3 4 * → 12; 5 12 + → 17; 17 3 − → 14. A valid postfix string of n operands has n − 1 binary operators and the stack never goes below one item between tokens." },
      { t: "example", x: "Infix → postfix (shunting-yard): operands go straight out; an operator pops out every operator of higher-or-equal precedence (for left-assoc) before being pushed; '(' is pushed, ')' pops until '('. a + b * c − d → a b c * + d −. (a + b) * c → a b + c *. a − b − c → a b − c − (left-assoc). a ^ b ^ c → a b c ^ ^ (right-assoc)." },
      { t: "formula", x: "Stack permutations: pushing 1..n in order and popping at arbitrary times can produce exactly Cₙ = C(2n, n)/(n + 1) output sequences: C₃ = 5, C₄ = 14, C₅ = 42, C₆ = 132. A sequence is impossible iff it contains the pattern i < j < k appearing in the order k, i, j (e.g. 3 1 2). So for n = 3, only '3 1 2' is impossible among the 6 permutations." }
    ]},
    { cue: "Queues", items: [
      { t: "def", x: "A queue is first-in-first-out: enqueue at the rear, dequeue from the front, both O(1) with the right implementation. collections.deque gives O(1) append/appendleft/pop/popleft; using a Python list with pop(0) costs O(n) because every element shifts." },
      { t: "formula", x: "Circular array of capacity cap with indices front and rear: enqueue writes at rear then rear = (rear + 1) % cap; dequeue reads front then front = (front + 1) % cap. With a count variable, full ⇔ count == cap. Without a count, the classic trick keeps one slot empty: full ⇔ (rear + 1) % cap == front, empty ⇔ front == rear, so only cap − 1 items fit. Number of items = (rear − front + cap) % cap." },
      { t: "example", x: "Queue from two stacks: enqueue pushes on inbox; dequeue pops from outbox, and when outbox is empty first moves everything from inbox to outbox (reversing order). Each element is moved at most once, so dequeue is amortised O(1) although a single dequeue can cost O(n). Stack from two queues costs O(n) per pop (or per push)." },
      { t: "trap", x: "Josephus-style rotation: deque.rotate(k) moves the last k elements to the front (rotate(1) on [1,2,3,4] → [4,1,2,3]); rotate(−1) moves the first element to the back. A priority queue (heap) serves by priority, not arrival order, and is covered with trees." }
    ]},
    { cue: "Linked lists", items: [
      { t: "def", x: "A singly linked list node holds data and next; the list is reached through head. Insert/delete at the head is O(1). Insert at the tail is O(n) without a tail pointer and O(1) with one; delete at the tail is O(n) even with a tail pointer in a singly linked list, because the predecessor must be found. A doubly linked list (prev + next) deletes a given node in O(1) and walks both ways, at the cost of one extra pointer per node." },
      { t: "formula", x: "Searching, indexing (the k-th node) and length are O(n): there is no random access. Inserting after a node you already hold a reference to is O(1) in any linked list; in an array the same operation is O(n) because of shifting. Appending to a Python list (dynamic array) is amortised O(1) through doubling." },
      { t: "example", x: "Iterative reversal with three pointers:\nprev = None; cur = head\nwhile cur:\n    nxt = cur.next\n    cur.next = prev\n    prev = cur\n    cur = nxt\nhead = prev\nThis is O(n) time, O(1) extra space, and touches every node exactly once. The recursive version uses O(n) stack space." },
      { t: "formula", x: "Floyd's cycle detection: slow moves one step, fast two; if they ever meet there is a cycle, if fast hits None there is none — O(n) time, O(1) space. The same slow/fast walk finds the middle: with the usual 'while fast and fast.next' loop, slow stops at node ⌊n/2⌋ + 1 — the exact middle for odd n (9 nodes → 5th) and the second of the two middles for even n (10 nodes → 6th)." },
      { t: "trap", x: "Circular singly linked list: the last node's next is head, so a full traversal must stop when it returns to head, and insertion at the 'end' needs a pointer to the last node (keep a tail pointer — then both head insert and tail insert are O(1), since head is tail.next). Deleting the k-th node from the end: advance one pointer k steps, then move both until the leader hits the end." }
    ]}
  ],

  summary: "Stack: LIFO, push/pop O(1) (list append/pop). Brackets, postfix evaluation (second popped is the left operand), shunting-yard conversion; n ordered pushes give Cₙ = C(2n,n)/(n+1) possible pop sequences (5, 14, 42, 132 …), impossible iff pattern k i j with i<j<k. Queue: FIFO, use deque (list.pop(0) is O(n)); circular array with (rear+1)%cap, one-slot-empty trick holds cap−1 items; two-stack queue is amortised O(1). Linked lists: head insert O(1), tail insert O(1) only with a tail pointer, tail delete O(n) in singly, O(1) in doubly; search/index O(n); three-pointer reversal; Floyd slow/fast finds cycles and the middle in O(1) space.",

  examples: [
    { q: "Evaluate the postfix expression  8 2 3 ^ / 1 +  (^ is exponent).",
      a: "2 3 ^ → 8; 8 8 / → 1; 1 1 + → 2. Answer 2." },
    { q: "Elements 1, 2, 3, 4 are pushed in that order onto a stack, with pops allowed at any time. Is the output order 2 4 3 1 achievable? Is 4 1 3 2?",
      a: "2 4 3 1: push 1, push 2, pop 2, push 3, push 4, pop 4, pop 3, pop 1 — yes. 4 1 3 2: popping 4 first means 1, 2, 3 are all on the stack with 3 on top, so 1 cannot come next — impossible (pattern 4 1 3 is a k i j pattern)." },
    { q: "A circular queue of capacity 8 (one slot kept empty to distinguish full from empty) has front = 6 and rear = 2. How many elements does it hold, and how many more can be enqueued?",
      a: "(rear − front + 8) % 8 = (2 − 6 + 8) % 8 = 4 elements; usable capacity is 7, so 3 more." }
  ],

  videos: [
    { title: "NPTEL — Programming, Data Structures and Algorithms using Python (Madhavan Mukund): weeks on lists, stacks, queues", url: "https://onlinecourses.nptel.ac.in/noc24_cs45/preview", note: "Uses Python exactly the way GATE DA does." },
    { title: "MIT OCW 6.006 Introduction to Algorithms (Spring 2020) — Lecture 2: Data structures (sequence interface, linked lists, dynamic arrays)", url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", note: "The operation-cost table for arrays vs linked lists." },
    { title: "Python docs — collections.deque", url: "https://docs.python.org/3/library/collections.html#collections.deque", note: "O(1) at both ends, rotate(), maxlen." },
    { title: "NPTEL GATE topic map", url: "https://gate.nptel.ac.in/", note: "Official mapping for 'stacks, queues, linked lists'." }
  ],

  flashcards: [
    { f: "Stack order / core ops", b: "LIFO; push, pop, peek — all O(1)" },
    { f: "Queue order / core ops", b: "FIFO; enqueue at rear, dequeue at front — O(1) with deque or circular array" },
    { f: "Python list.pop(0) cost", b: "O(n) — use collections.deque.popleft() for O(1)" },
    { f: "Postfix evaluation rule", b: "push operands; on operator pop two (second popped = left operand), apply, push" },
    { f: "Infix a + b * c − d in postfix", b: "a b c * + d −" },
    { f: "Number of stack-sortable permutations of n", b: "Catalan Cₙ = C(2n,n)/(n+1): 1, 2, 5, 14, 42, 132" },
    { f: "Impossible stack output pattern", b: "k … i … j with i < j < k (e.g. 3 1 2)" },
    { f: "Circular queue: next rear index", b: "(rear + 1) % capacity" },
    { f: "Circular queue full test (one slot empty)", b: "(rear + 1) % cap == front; holds at most cap − 1 items" },
    { f: "Items in circular queue", b: "(rear − front + cap) % cap" },
    { f: "Queue from two stacks: dequeue cost", b: "amortised O(1); worst single call O(n)" },
    { f: "Singly linked list: insert at head / tail (no tail ptr)", b: "O(1) / O(n)" },
    { f: "Delete last node: singly with tail ptr vs doubly", b: "O(n) (need predecessor) vs O(1)" },
    { f: "Delete a given node when you hold its reference", b: "O(1) in a doubly linked list; O(n) in singly (need predecessor) unless you copy the successor" },
    { f: "Reverse a singly linked list in place", b: "three pointers prev/cur/nxt; O(n) time, O(1) space" },
    { f: "Floyd's algorithm", b: "slow +1, fast +2; meeting ⇒ cycle; O(1) extra space" },
    { f: "Find middle of linked list", b: "slow/fast pointers; one pass" },
    { f: "deque.rotate(1) on [1,2,3,4]", b: "[4, 1, 2, 3]" }
  ],

  questions: [
    // ---------- Level 1 (7) ----------
    { id: "s4t02-L1-1", level: 1, type: "mcq", marks: 1, q: "A stack is a ______ structure; a queue is a ______ structure.", options: ["FIFO; LIFO", "LIFO; LIFO", "LIFO; FIFO", "FIFO; FIFO"], answer: 2,
      why: "Last-in-first-out vs first-in-first-out." },
    { id: "s4t02-L1-2", level: 1, type: "nat", marks: 1, q: "Items 7, 3, 9 are pushed onto an empty stack in that order, then one pop is performed. The popped value is ______.", answer: 9, tol: 0.001,
      why: "The last pushed item is on top." },
    { id: "s4t02-L1-3", level: 1, type: "mcq", marks: 1, q: "Which Python operation gives O(1) removal from the front of a queue?", options: ["list.remove(x)", "collections.deque.popleft()", "list.pop()", "list.pop(0)"], answer: 1,
      why: "list.pop(0) shifts every remaining element: O(n)." },
    { id: "s4t02-L1-4", level: 1, type: "nat", marks: 1, q: "The value of the postfix expression  6 2 3 + *  is ______.", answer: 30, tol: 0.001,
      why: "2 3 + → 5; 6 5 * → 30." },
    { id: "s4t02-L1-5", level: 1, type: "mcq", marks: 1, q: "Inserting a new node at the head of a singly linked list (head pointer available) costs", options: ["O(1)", "O(log n)", "O(n²)", "O(n)"], answer: 0,
      why: "Point the new node at the old head and move head." },
    { id: "s4t02-L1-6", level: 1, type: "mcq", marks: 1, q: "In a singly linked list, each node stores", options: ["only data", "data and references to both neighbours", "data and its index", "data and a reference to the next node"], answer: 3,
      why: "Singly = one forward link; doubly adds prev." },
    { id: "s4t02-L1-7", level: 1, type: "nat", marks: 1, q: "Items 1, 2, 3, 4, 5 are enqueued into an empty queue in that order; then two dequeues are performed. The front element now is ______.", answer: 3, tol: 0.001,
      why: "FIFO removes 1 then 2." },

    // ---------- Level 2 (8) ----------
    { id: "s4t02-L2-1", level: 2, type: "nat", marks: 1, q: "The value of the postfix expression  4 7 2 − * 9 3 / +  is ______.", answer: 23, tol: 0.001,
      why: "7 2 − → 5; 4 5 * → 20; 9 3 / → 3; 20 3 + → 23." },
    { id: "s4t02-L2-2", level: 2, type: "mcq", marks: 1, q: "The postfix form of the infix expression  p * (q + r)  is", options: ["p * q r +", "p q r + *", "p q + r *", "p q * r +"], answer: 1,
      why: "The parenthesised sum must be computed first, then multiplied by p." },
    { id: "s4t02-L2-3", level: 2, type: "mcq", marks: 1, q: "Which bracket string is balanced?", options: ["{[(])}", "(()", "([)]", "{[()]()}"], answer: 3,
      why: "Every closer matches the most recent unmatched opener." },
    { id: "s4t02-L2-4", level: 2, type: "nat", marks: 1, q: "Checking '((()))()' with a stack, the maximum number of items on the stack at any moment is ______.", answer: 3, tol: 0.001,
      why: "Three openers are pushed before the first closer." },
    { id: "s4t02-L2-5", level: 2, type: "mcq", marks: 1, q: "In a circular array queue of capacity cap, after an enqueue the rear index becomes", options: ["(rear + 1) % cap", "rear + 1", "(rear − 1) % cap", "(front + 1) % cap"], answer: 0,
      why: "Wrap-around uses modulo." },
    { id: "s4t02-L2-6", level: 2, type: "mcq", marks: 1, q: "Deleting the LAST node of a singly linked list that has both head and tail pointers costs", options: ["O(1), because tail is known", "O(log n)", "O(n), because the predecessor of the tail must be found", "O(n²)"], answer: 2,
      why: "A singly linked list has no prev link; the new tail is found only by walking from head." },
    { id: "s4t02-L2-7", level: 2, type: "nat", marks: 1, q: "A singly linked list has 6 nodes. Iterative reversal with three pointers (prev, cur, nxt) executes the loop body ______ times.", answer: 6, tol: 0.001,
      why: "The loop advances cur by one node per iteration, so it runs once per node: 6 times." },
    { id: "s4t02-L2-8", level: 2, type: "msq", marks: 2, q: "Which operations are O(1) on a doubly linked list with head and tail pointers?", options: ["Insert at head", "Delete the tail node", "Delete a node given a reference to it", "Find the 10th node"], answer: [0, 1, 2],
      why: "prev links make tail deletion and in-place deletion constant time; indexing still walks the list." },

    // ---------- Level 3 (8) ----------
    { id: "s4t02-L3-1", level: 3, type: "nat", marks: 2, q: "The value of the postfix expression  3 4 2 * 1 5 − 2 ^ / +  is ______. (^ is exponent; / is ordinary division; 1 decimal place)", answer: 3.5, tol: 0.01,
      why: "4 2 * → 8; 1 5 − → −4; −4 2 ^ → 16; 8 16 / → 0.5; 3 + 0.5 = 3.5." },
    { id: "s4t02-L3-2", level: 3, type: "mcq", marks: 2, q: "The postfix form of  a − b − c * d  (usual precedence, left associativity) is", options: ["a b c d * − −", "a b − c − d *", "a b c − d * −", "a b − c d * −"], answer: 3,
      why: "(a − b) − (c·d): subtraction is left-associative and * binds tighter." },
    { id: "s4t02-L3-3", level: 3, type: "nat", marks: 2, q: "Elements 1 to 7 are pushed onto a stack in that order, and pops may happen at any time. The number of distinct output (pop) sequences is ______.", answer: 429, tol: 0.001,
      why: "Catalan number C₇ = C(14, 7)/8 = 3432/8 = 429." },
    { id: "s4t02-L3-4", level: 3, type: "mcq", marks: 2, q: "Elements 1, 2, 3, 4, 5 are pushed in order; pops may occur at any time. Which output sequence is IMPOSSIBLE?", options: ["2 1 5 4 3", "5 1 2 3 4", "1 5 4 3 2", "5 4 3 2 1"], answer: 1,
      why: "Once 5 is popped first, 1–4 are all on the stack with 4 on top, so 1 cannot follow (pattern 5 1 2 is k i j)." },
    { id: "s4t02-L3-5", level: 3, type: "nat", marks: 2, q: "A circular queue of capacity 10 keeps one slot empty to distinguish full from empty. It has front = 7 and rear = 3. The number of elements currently stored is ______.", answer: 6, tol: 0.001,
      why: "(rear − front + cap) % cap = (3 − 7 + 10) % 10 = 6." },
    { id: "s4t02-L3-6", level: 3, type: "mcq", marks: 2, q: "A queue is implemented with two stacks (inbox for enqueue, outbox for dequeue; when outbox is empty, all of inbox is moved to it). The amortised cost of a dequeue is", options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], answer: 2,
      why: "Every element is moved from inbox to outbox at most once in its lifetime." },
    { id: "s4t02-L3-7", level: 3, type: "nat", marks: 2, q: "Output of:\n\nfrom collections import deque\nd = deque([1, 2, 3, 4, 5])\nd.rotate(2)\nd.appendleft(0)\nprint(d[0] + d[1] + d[-1])", answer: 7, tol: 0.001,
      why: "rotate(2) → [4, 5, 1, 2, 3]; appendleft → [0, 4, 5, 1, 2, 3]; 0 + 4 + 3 = 7." },
    { id: "s4t02-L3-8", level: 3, type: "msq", marks: 2, q: "A singly linked list is reversed in place with the three-pointer loop. Which statements are TRUE?", options: ["It runs in O(n) time", "It uses O(1) extra space", "It allocates a new node for every element", "After the loop, the new head is the old tail"], answer: [0, 1, 3],
      why: "Only pointers are rewritten; no nodes are created." },

    // ---------- Level 4 (8) ----------
    { id: "s4t02-L4-1", level: 4, type: "mcq", marks: 2, q: "Output of:\n\nclass Node:\n    def __init__(self, v, nxt=None):\n        self.v, self.next = v, nxt\n\nhead = Node(1, Node(2, Node(3, Node(4))))\nprev, cur = None, head\nwhile cur:\n    nxt = cur.next\n    cur.next = prev\n    prev, cur = cur, nxt\nhead = prev\nprint(head.v, head.next.v)", options: ["4 3", "3 4", "1 2", "4 1"], answer: 0,
      why: "The list is reversed in place; the new head is the old tail 4, followed by 3." },
    { id: "s4t02-L4-2", level: 4, type: "nat", marks: 2, q: "Output of:\n\ndef ev(tokens):\n    st = []\n    for t in tokens:\n        if t in '+-*':\n            b, a = st.pop(), st.pop()\n            st.append(a + b if t == '+' else a - b if t == '-' else a * b)\n        else:\n            st.append(int(t))\n    return st[0]\n\nprint(ev('9 2 3 * - 4 2 - *'.split()))", answer: 6, tol: 0.001,
      why: "2 3 * → 6; 9 6 − → 3; 4 2 − → 2; 3 2 * → 6." },
    { id: "s4t02-L4-3", level: 4, type: "mcq", marks: 2, q: "Elements 1, 2, 3, 4, 5, 6 are pushed in order; pops may occur at any time. Which output sequence IS achievable?", options: ["4 2 1 3 6 5", "3 2 5 4 6 1", "2 4 1 3 5 6", "1 3 2 6 4 5"], answer: 1,
      why: "3 2 5 4 6 1: push 1,2,3; pop 3,2; push 4,5; pop 5,4; push 6; pop 6; pop 1. The others contain a k i j pattern (4 2 … 3; 6 4 5; 4 1 3)." },
    { id: "s4t02-L4-4", level: 4, type: "nat", marks: 2, q: "A circular queue of capacity 6 (full/empty distinguished by a count variable, so all 6 slots are usable) starts empty with front = rear = 0. Operations: enqueue ×5, dequeue ×3, enqueue ×3. The value of rear afterwards is ______.", answer: 2, tol: 0.001,
      why: "rear advances once per enqueue: 8 enqueues → 8 % 6 = 2." },
    { id: "s4t02-L4-5", level: 4, type: "mcq", marks: 2, q: "A singly linked list has 1,000,000 nodes and only a head pointer. Which operation is cheapest?", options: ["Inserting a node at the head", "Appending a node at the tail", "Finding the 500,000th node", "Deleting the last node"], answer: 0,
      why: "Head insertion is O(1); the others walk the list." },
    { id: "s4t02-L4-6", level: 4, type: "nat", marks: 2, q: "A singly linked list has 11 nodes (1st to 11th). slow and fast start at the head; while fast and fast.next exist, slow advances 1 and fast advances 2. When the loop stops, slow is at the ______-th node.", answer: 6, tol: 0.001,
      why: "fast visits nodes 1, 3, 5, 7, 9, 11 (5 moves) and stops because fast.next is None; slow has moved 5 times: node 6." },
    { id: "s4t02-L4-7", level: 4, type: "mcq", marks: 2, q: "Infix expression  x ^ y * z  (^ has higher precedence than * and is right-associative) converts to postfix", options: ["x y z * ^", "x y ^ z ^", "x y ^ z *", "x y z ^ *"], answer: 2,
      why: "(x ^ y) * z: the power is applied first, then the product." },
    { id: "s4t02-L4-8", level: 4, type: "msq", marks: 2, q: "A stack is implemented with two FIFO queues (push enqueues onto the non-empty queue; pop moves all but the last element to the other queue, then dequeues it). Which statements are TRUE?", options: ["push is O(1)", "pop is O(n)", "pop is amortised O(1)", "The two queues are never both non-empty between operations"], answer: [0, 1, 3],
      why: "Every pop re-moves n − 1 elements, so repeated pops cost Θ(n) each — no amortisation saves it." },

    // ---------- Level 5 boss (9) ----------
    { id: "s4t02-L5-1", level: 5, type: "nat", marks: 1, q: "The value of the postfix expression  2 3 4 * + 5 6 − *  is ______.", answer: -14, tol: 0.001,
      why: "3 4 * → 12; 2 12 + → 14; 5 6 − → −1; 14 × −1." },
    { id: "s4t02-L5-2", level: 5, type: "mcq", marks: 1, q: "Elements 1, 2, 3, 4, 5 are pushed onto a stack in that order, with pops allowed at any time. The number of distinct output sequences in which 1 is popped LAST is", options: ["42", "24", "5", "14"], answer: 3,
      why: "1 stays at the bottom throughout, so the other four elements form an independent stack permutation: C₄ = 14." },
    { id: "s4t02-L5-3", level: 5, type: "nat", marks: 2, q: "Output of:\n\nfrom collections import deque\nq = deque()\nfor i in range(1, 8):\n    q.append(i)\nwhile len(q) > 1:\n    q.rotate(-1)\n    q.popleft()\nprint(q[0])", answer: 7, tol: 0.001,
      why: "Each round skips one person and removes the next (Josephus with k = 2): eliminated 2, 4, 6, 1, 5, 3; survivor 7. (For n = 7 = 2² + 3 the survivor is 2·3 + 1 = 7.)" },
    { id: "s4t02-L5-4", level: 5, type: "mcq", marks: 2, q: "The postfix form of  (a + b * c) / (d − e) ^ f  with ^ highest precedence and right-associative is", options: ["a b c * + d e − / f ^", "a b + c * d e − f ^ /", "a b c * + d e − f ^ /", "a b c * + d e f ^ − /"], answer: 2,
      why: "(a + (b·c)) / ((d − e) ^ f): the parenthesised difference is raised to f, then divides." },
    { id: "s4t02-L5-5", level: 5, type: "nat", marks: 2, q: "A circular queue of capacity 8 keeps one slot empty (full ⇔ (rear+1)%8 == front). Currently front = 5 and rear = 3. The number of further elements that can be enqueued before it reports full is ______.", answer: 1, tol: 0.001,
      why: "Stored = (3 − 5 + 8) % 8 = 6; only cap − 1 = 7 slots are usable, so one more." },
    { id: "s4t02-L5-6", level: 5, type: "mcq", marks: 2, q: "Output of:\n\nclass N:\n    def __init__(self, v, nxt=None):\n        self.v, self.next = v, nxt\n\na = N(1); b = N(2); c = N(3); d = N(4)\na.next, b.next, c.next, d.next = b, c, d, b\nslow = fast = a\nwhile fast and fast.next:\n    slow, fast = slow.next, fast.next.next\n    if slow is fast:\n        break\nprint(slow.v)", options: ["3", "2", "The loop never ends", "4"], answer: 3,
      why: "Cycle 2→3→4→2. Steps: slow 2 / fast 3; slow 3 / fast 2; slow 4 / fast 4 — meet at node 4." },
    { id: "s4t02-L5-7", level: 5, type: "nat", marks: 2, q: "Output of:\n\ndef depth(s):\n    st, best = [], 0\n    for ch in s:\n        if ch == '(':\n            st.append(ch)\n            best = max(best, len(st))\n        elif ch == ')':\n            st.pop()\n    return best\n\nprint(depth('(()(()))((()))') * 10 + depth('()()'))", answer: 31, tol: 0.001,
      why: "First string reaches depth 3 (inside '(()(' … ')'); second reaches 1. 3·10 + 1." },
    { id: "s4t02-L5-8", level: 5, type: "mcq", marks: 2, q: "A doubly linked list node X (with X.prev and X.next both non-null) is deleted in O(1). The correct pointer updates are", options: ["X.prev = X.next; X.next = X.prev", "X.prev.next = X.next; X.next.prev = X.prev", "X.prev.next = X; X.next.prev = X", "X.next.next = X.prev; X.prev.prev = X.next"], answer: 1,
      why: "The neighbours are linked to each other, bypassing X." },
    { id: "s4t02-L5-9", level: 5, type: "msq", marks: 2, q: "Which statements are TRUE?", options: ["A valid postfix expression with 7 operands (binary operators only) contains exactly 6 operators", "Evaluating postfix needs at most one stack", "Converting infix to postfix never requires a stack", "During postfix evaluation the stack can hold at most 2 items at once"], answer: [0, 1],
      why: "n operands need n − 1 binary operators; conversion needs an operator stack; the operand stack can grow larger than 2 (e.g. '1 2 3 4 + + +')." }
  ]
};

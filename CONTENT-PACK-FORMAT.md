# Content pack format

One file per topic at `data/content/<topicId>.js`. Topic ids and names come from `data/syllabus.js`; do not invent new ids.
The file registers itself:

```js
window.GATE_CONTENT = window.GATE_CONTENT || {};
window.GATE_CONTENT["s1t04"] = { ...pack... };
```

## Pack fields (all required)

| Field | Shape | Notes |
|---|---|---|
| `id` | `"s1t04"` | must equal the key and the file name |
| `title` | string | topic name from the syllabus |
| `whyItMatters` | string | 1–2 sentences: where this shows up in the paper |
| `surveyQuestions` | `string[]` (4–6) | SQ3R guiding questions |
| `mindmap` | `{label, children:[…]}` | 2–3 levels deep, ≤ 8 branches, each leaf a formula or fact |
| `notes` | `[{cue, items:[{t, x}]}]` | Cornell blocks. `t` ∈ `def` · `formula` · `example` · `trap` · `text` |
| `summary` | string | the Cornell summary; the blurt step compares against this |
| `examples` | `[{q, a}]` (3) | fully worked, GATE-style |
| `videos` | `[{title, url, note}]` | **real URLs only** (playlist or course page); never guess a video link |
| `flashcards` | `[{f, b}]` (12–18) | one fact per card |
| `questions` | see below | ≥ 6 per level, 5 levels |

## Question object

```js
{ id: "s1t04-L3-2",       // <topic>-L<level>-<n>, unique
  level: 3,               // 1 concept · 2 standard · 3 GATE 1-mark · 4 GATE 2-mark/traps · 5 boss paper
  type: "mcq" | "msq" | "nat",
  marks: 1 | 2,
  q: "question text",
  options: ["A","B","C","D"],   // mcq/msq only; exactly 4; no duplicates
  answer: 1,                    // mcq: index · msq: [indexes] (1–3 correct) · nat: number
  tol: 0.003,                   // nat only (optional); default is 0.5% of the key
  why: "explanation shown after answering (≥ 15 chars, says why the right answer is right and why the tempting wrong one is wrong)" }
```

## Level design rules

- L1: definitions, one-step recall, no traps. L2: textbook application. L3: looks like a GATE 1-mark or easy 2-mark.
  L4: multi-step, MSQ, the classic traps. L5: 8 questions mixing 1- and 2-mark, MCQ/MSQ/NAT, PYQ-patterned; it is timed with negative marking.
- Every numeric answer must be checked by computation before the pack is accepted (brute force where possible).
- NAT questions must state the rounding ("3 decimal places") when the key is not an integer.
- `why` must be a real explanation, not a restatement of the answer.
- The engine shuffles option order on every attempt, so the stored position of the key is not a cue on screen; still vary it in the file so the data reads naturally.
- Because of that shuffle, an explanation must never refer to an option by position ("the first option", "option B", "(c) is false"): name the content instead ("P(A ∪ B) = P(A) + P(B) needs disjoint events"). The validator rejects position words.
- Vary how many MSQ options are correct (1, 2 or 3 of 4) within a pack; never make every MSQ "3 of 4".
- Do not print neighbouring keys inside a `why`: if two questions share a graph/array, the earlier explanation must not spell out the later answer.
- Practice questions must NOT reuse the numbers of the notes, worked examples or flashcards in the same pack; the notes
  teach the method, the questions test it on fresh numbers.
- No stem may state the key of another question in the pack ("with χ² = 4 from above…"). Re-state the setup instead.
- Vary MSQ answer counts across a pack (some with 1, some with 2, some with 3 correct options).
- Avoid keying several questions in one pack to the same number with the same supplied table value.
- Tiers: Heavy 7/8/8/8/9 questions per level with 18 flashcards; Standard 6/7/7/7/8 with 15; Light 5/6/6/6/7 with 12.

## Register the pack

Add `<script src="data/content/<topicId>.js"></script>` in `index.html` under the other packs.
Reload; the route shows the topic without the "pack not loaded yet" note.

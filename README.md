# GATE DA 2027 Quest 🌱

A personal, gated learning game for the **GATE Data Science & AI** paper, in a cozy pixel-art forest.
46 syllabus topics in exam order; each one is a six-step learn phase (mind map → guiding questions → Cornell notes →
blurting → flashcards → teach-back) followed by five practice levels. The next topic stays locked until the current one is
cleared. Wrong answers live in an error log and keep coming back first until you get them right on two different days.

No build step, no server, no accounts. Open `index.html` from disk or host it on GitHub Pages.

![Dashboard](docs/screenshots/home.png)

| Route | Topic page |
|---|---|
| ![Route](docs/screenshots/route.png) | ![Topic](docs/screenshots/topic.png) |

## What's inside

- **1,645 questions** (MCQ / MSQ / NAT, GATE marking) and **719 flashcards** across all 46 topics, written to the rules in
  `CONTENT-PACK-FORMAT.md`: practice numbers never repeat the notes, explanations never leak the next answer, option order
  is shuffled on every attempt.
- **Study-method engine**: SQ3R stepper, blurting and Feynman teach-back (typed or dictated with the 🎤), Cornell notes with
  colour-coded definition / formula / example / trap, Leitner flashcards (Anki export), spaced topic reviews
  (1 → 3 → 7 → 14 → 30 → 45 days), interleaved mixed drills, Pomodoro timer, XP, streaks and badges.
- **Gated route**: Levels 1–2 pass at ≥85 %, Levels 3–4 at ≥90 %, Level 5 is a timed "boss paper" with GATE negative
  marking that clears the topic at ≥85 % of marks. Know a topic already? The 30-minute challenge test (all L3+L4
  questions, ≥90 %) clears it in one go.
- **Error log** that resurfaces every wrong answer first, until it has been answered correctly on two separate days.
- **Revision mode** once all 46 topics are cleared: reviews, drills and flashcards keep running until exam day.
- **Cozy forest theme**: sunlit greens, sticker cards, string lights, and a pixel landscape for every section (dice on the
  hill for Probability, farm plots for Linear Algebra, a barn and silo for Databases, a robot watering a plant for ML …).
  All art is hand-placed pixel SVG generated from character maps in `tools/theme/`, so the whole app is still dependency-free.

## Run it locally

```bash
git clone https://github.com/<your-username>/gate-da-quest.git
cd gate-da-quest
# any static server works; or just double-click index.html
python3 -m http.server 8000      # then open http://localhost:8000
```

Progress is stored in the browser's `localStorage`. **Export it from Settings after each session** (one JSON file) if you
study from more than one device or browser; import it on the other side.

## Deploy to GitHub Pages (5 minutes)

1. Create an empty repository on GitHub named `gate-da-quest` (public or private — Pages works for both on a paid plan,
   public on the free plan).
2. From inside this folder:

   ```bash
   git init -b main
   git add .
   git commit -m "GATE DA 2027 Quest: 46 topics, cozy forest theme"
   git remote add origin https://github.com/<your-username>/gate-da-quest.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save.**
   (`.nojekyll` is already in the repo so Pages serves the files as-is.)
4. Wait about a minute, then open `https://<your-username>.github.io/gate-da-quest/`.

Every later change is just `git add . && git commit -m "…" && git push` — Pages redeploys automatically.

### Repository About & topics

Paste into **Settings → General → About** (or the ⚙ next to *About* on the repo home page):

> **Description:** Cozy pixel-art learning game for GATE Data Science & AI 2027 — 46 gated topics, 1,645 audited questions, spaced repetition, Leitner flashcards, error log, Pomodoro. Vanilla JS, runs on GitHub Pages.
>
> **Website:** `https://<your-username>.github.io/gate-da-quest/`
>
> **Topics:** `gate` `gate-da` `gate-2027` `data-science` `machine-learning` `exam-prep` `study-app` `learning-game`
> `spaced-repetition` `flashcards` `leitner` `active-recall` `pomodoro` `quiz` `vanilla-javascript` `github-pages`
> `pixel-art` `cozy` `no-build`

## Project layout

```
index.html                      app shell; one <script> per content pack
src/app.js                      engine: routing, gating, runner, error log, spaced reviews, Leitner, Pomodoro, dashboard
src/styles/main.css             the theme (generated — edit tools/theme/, not this file)
data/syllabus.js                the 46-topic route (order, section, hours), exam date & learning deadline defaults
data/content/s1t01.js … s8t03.js   one pack per topic: mind map, Cornell notes, examples, videos, flashcards, L1–L5 questions
CONTENT-PACK-FORMAT.md          the contract every pack follows (schema, budgets, no-reuse / no-leak rules)
tools/validate_data.js          schema + rule checks over every pack   (node tools/validate_data.js)
tools/e2e.py                    clears the whole route in headless Chrome (python3 tools/e2e.py, needs playwright + Chrome)
tools/theme/cozy.css.tpl        stylesheet with {{sprite}} placeholders
tools/theme/pixelart.py         small sprites (cup, plant, cat, padlock, star, section icons) from character maps
tools/theme/banners.py          the 96×32 landscape banners, one per section
tools/theme/build_theme.py      renders main.css from the three files above
docs/screenshots/               the images in this README
```

Sections: 1 Probability & Statistics (10 topics) · 2 Linear Algebra (5) · 3 Calculus & Optimization (3) ·
4 Programming, DS & Algorithms (6) · 5 DBMS & Warehousing (6) · 6 Machine Learning (8) · 7 AI (5) · 8 General Aptitude (3).

## How a topic runs

| Phase | What you must do | Gate |
|---|---|---|
| 1 Survey | read the mind map | click |
| 2 Question | hold 5 guiding questions in mind | click |
| 3 Read | Cornell notes (colour-coded), worked examples, video links | click |
| 4 Blurt | write everything you remember (≥60 words), then compare with the summary | word count |
| 5 Flashcards | first pass through the deck; cards enter the Leitner boxes | finish deck |
| 6 Teach back | explain the topic to a 12-year-old (≥80 words) | word count |
| Level 1–2 | 5–8 questions each (by topic weight); pass ≥85 % | sequential |
| Level 3–4 | 6–8 questions each; pass ≥90 % | sequential |
| Level 5 | timed boss paper, GATE negative marking (MCQ −1/3 or −2/3), pass ≥85 % of marks | clears the topic |

Challenge test: all L3+L4 questions, 30 min, ≥90 % clears the topic. Spaced reviews pass at ≥80 %.

## Keeping it honest

- Every numeric key was recomputed independently (brute force, enumeration, numpy/sympy, SQLite) during the build, every
  pack was audited by a separate reviewer with no memory of writing it (wrong keys, ambiguity, duplicates, off-syllabus
  content, answer leaks between neighbouring questions), and the whole route was cleared end-to-end in headless Chrome.
- Practice questions deliberately use different numbers from the notes and worked examples, so you cannot answer from
  memory of the notes.
- Voice input (🎤 on the Blurt and Teach-back steps) uses the browser's speech recognition: Chrome, Edge or Safari, on a
  page allowed to use the microphone (GitHub Pages or a local copy; some embedded viewers block it).
- Flag any question with ⚑ after answering; the list in Settings is what to paste back for the next audit. Ids are stable
  (`s1t02-L4-6` = section 1, topic 2, level 4, question 6).

## Editing content or the theme

- **Packs** are plain JS. To replace one, ask Claude *"Regenerate `s6t03` using CONTENT-PACK-FORMAT.md"*, save it over
  `data/content/s6t03.js`, then run `node tools/validate_data.js`.
- **Theme**: edit `tools/theme/cozy.css.tpl` (colours live in `:root`), the character maps in `pixelart.py`, or a scene in
  `banners.py`, then `python3 tools/theme/build_theme.py`. Fonts (Fredoka, Nunito, VT323) load from Google Fonts with
  system fallbacks, so the app still works offline.
- **Full check** before pushing: `node tools/validate_data.js && python3 tools/e2e.py`
  (`pip install playwright` once; the e2e script expects Google Chrome at `/usr/bin/google-chrome` — edit the path at the
  top of the file if yours differs).

## License

MIT — see `LICENSE`. Content packs were written for personal study; reuse them freely, but re-verify before relying on
any key for anything that matters.

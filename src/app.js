/* GATE DA Quest — personal learning game engine
   Data-driven: syllabus in data/syllabus.js, topic packs in data/content/*.js.
   Progress in localStorage (export/import as JSON). No build step, no server needed. */
(function () {
  "use strict";

  // ---------- helpers ----------
  const $ = (sel, el = document) => el.querySelector(sel);
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") el.className = v;
      else if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (v !== null && v !== undefined) el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined) el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return el;
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const todayStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (s, n) => { const d = new Date(s + "T00:00:00"); d.setDate(d.getDate() + n); return todayStr(d); };
  const daysBetween = (a, b) => Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 86400000);
  const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;

  // ---------- data ----------
  const SYL = window.GATE_SYLLABUS;
  const CONTENT = window.GATE_CONTENT || {};
  const TOPICS = [];            // ordered
  const TOPIC_BY_ID = {};
  SYL.sections.forEach((sec, si) => sec.topics.forEach((t, ti) => {
    const row = { ...t, sectionId: sec.id, sectionName: sec.name, color: sec.color, order: TOPICS.length, si, ti };
    TOPICS.push(row); TOPIC_BY_ID[t.id] = row;
  }));
  const Q_BY_ID = {};
  Object.values(CONTENT).forEach(c => (c.questions || []).forEach(q => { q.topicId = c.id; Q_BY_ID[q.id] = q; }));
  const hasContent = tid => !!(CONTENT[tid] && CONTENT[tid].questions && CONTENT[tid].questions.length);

  const LEVEL_META = {
    1: { name: "Concept check", pass: 0.85, desc: "Definitions and one-step recall." },
    2: { name: "Standard", pass: 0.85, desc: "Textbook applications, one idea each." },
    3: { name: "GATE 1-mark", pass: 0.9, desc: "Real exam flavour, 1-mark and easy 2-mark." },
    4: { name: "GATE 2-mark", pass: 0.9, desc: "Multi-step, traps, MSQ." },
    5: { name: "Boss: timed paper", pass: 0.85, desc: "Negative marking, timer, mixed 1/2 marks." }
  };
  const SRS_INTERVALS = [1, 3, 7, 14, 30, 45];   // days between topic reviews after clearing
  const LEITNER = [0, 1, 3, 7, 14, 30];           // flashcard box → days until due (index = box-1)
  const L5_MINUTES = 25;
  const CHALLENGE_MINUTES = 30;

  // ---------- state ----------
  const KEY = "gateQuest.v1";
  const defaultState = () => ({
    version: 1,
    settings: { examDate: SYL.examDateDefault, learnDeadline: SYL.learnDeadlineDefault, hoursPerDay: 3, name: "" },
    xp: 0, badges: {},
    topics: {}, errors: {}, cards: {}, teach: {}, blurts: {},
    sessions: {}, log: [], pomodoros: 0, flags: {}
  });
  let S = load();
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) { const s = JSON.parse(raw); return Object.assign(defaultState(), s, { settings: Object.assign(defaultState().settings, s.settings || {}) }); } } catch (e) { console.warn("state load failed", e); }
    return defaultState();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn("save failed", e); } }
  function tstate(tid) {
    if (!S.topics[tid]) S.topics[tid] = { learnStep: 0, learnDone: false, levels: {}, cleared: false, clearedAt: null, srs: null, reviews: [] };
    return S.topics[tid];
  }
  function session(d = todayStr()) { if (!S.sessions[d]) S.sessions[d] = { minutes: 0, q: 0, correct: 0, topics: [] }; return S.sessions[d]; }
  function logEvent(type, detail) { S.log.unshift({ at: new Date().toISOString(), type, detail }); if (S.log.length > 400) S.log.length = 400; }
  function addXP(n, why) { S.xp = Math.max(0, S.xp + n); toast(`${n >= 0 ? "+" : ""}${n} XP · ${why}`, n >= 0 ? "ok" : "bad"); }
  function award(id, label) { if (!S.badges[id]) { S.badges[id] = { at: todayStr(), label }; toast(`🏅 Badge: ${label}`, "ok"); } }

  // ---------- route / gating ----------
  const isCleared = tid => !!tstate(tid).cleared;
  const currentTopic = () => TOPICS.find(t => !isCleared(t.id)) || TOPICS[TOPICS.length - 1];
  const isUnlocked = tid => { const t = TOPIC_BY_ID[tid]; return t.order === 0 || isCleared(TOPICS[t.order - 1].id) || isCleared(tid); };
  const streak = () => {
    let n = 0, d = todayStr();
    if (!(S.sessions[d] && (S.sessions[d].q > 0 || S.sessions[d].minutes > 0))) d = addDays(d, -1);
    while (S.sessions[d] && (S.sessions[d].q > 0 || S.sessions[d].minutes > 0)) { n++; d = addDays(d, -1); }
    return n;
  };
  const errorList = (tid = null) => Object.entries(S.errors).filter(([id, e]) => e.status === "error" && Q_BY_ID[id] && (!tid || e.tid === tid)).map(([id]) => Q_BY_ID[id]);
  const clearedList = () => Object.entries(S.errors).filter(([id, e]) => e.status === "cleared" && Q_BY_ID[id]).map(([id]) => Q_BY_ID[id]);
  const dueReviews = () => TOPICS.filter(t => { const ts = tstate(t.id); return ts.cleared && ts.srs && ts.srs.due <= todayStr(); });
  const dueCards = (tid = null) => {
    const out = [];
    Object.values(CONTENT).forEach(c => { if (tid && c.id !== tid) return; (c.flashcards || []).forEach((fc, i) => { const cid = `${c.id}-fc${i}`; const cs = S.cards[cid]; if (!cs || cs.due <= todayStr()) out.push({ ...fc, cid, tid: c.id, box: cs ? cs.box : 1 }); }); });
    return out;
  };

  // ---------- answer checking ----------
  function checkAnswer(q, given) {
    if (q.type === "mcq") return given === q.answer;
    if (q.type === "msq") { if (!Array.isArray(given)) return false; const a = [...q.answer].sort().join(","), g = [...given].sort().join(","); return a === g; }
    if (q.type === "nat") { const v = parseFloat(given); if (isNaN(v)) return false; const tol = q.tol !== undefined ? q.tol : Math.max(1e-9, Math.abs(q.answer) * 0.005); return Math.abs(v - q.answer) <= tol + 1e-12; }
    return false;
  }
  function recordResult(q, correct, mode) {
    const ss = session(); ss.q++; if (correct) ss.correct++; if (!ss.topics.includes(q.topicId)) ss.topics.push(q.topicId);
    const e = S.errors[q.id];
    if (!correct) {
      if (e) { e.misses++; e.streak = 0; e.status = "error"; e.lastMiss = todayStr(); e.lastSeen = todayStr(); }
      else S.errors[q.id] = { tid: q.topicId, misses: 1, streak: 0, status: "error", firstMiss: todayStr(), lastMiss: todayStr(), lastSeen: todayStr(), lastCorrect: null };
    } else if (e && e.status === "error") {
      // a correct answer counts toward clearing only once per day: two correct answers on two different days clear it
      if (e.lastCorrect !== todayStr()) e.streak++;
      e.lastCorrect = todayStr(); e.lastSeen = todayStr();
      if (e.streak >= 2) { e.status = "cleared"; e.clearedAt = todayStr(); addXP(15, "error cleared"); }
    }
    if (ss.q === 100) award("q100", "100 questions answered");
    if (ss.q >= 1 && streak() >= 7) award("streak7", "7-day streak");
  }

  // ---------- UI shell ----------
  const app = $("#app");
  let pomo = { running: false, mode: "work", secs: 25 * 60, round: 0, timer: null };
  function toast(msg, kind = "") { const box = $("#toasts"); while (box.children.length >= 4) box.firstChild.remove(); const t = h("div", { class: "toast " + kind }, msg); box.append(t); setTimeout(() => t.classList.add("show"), 10); setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 2600); }

  function renderShell() {
    const nav = $("#nav"); nav.innerHTML = "";
    const errs = errorList().length, due = dueReviews().length, cards = dueCards().length;
    const items = [["#home", "Dashboard"], ["#route", "Route"], ["#errors", `Error log${errs ? ` (${errs})` : ""}`], ["#reviews", `Reviews${due ? ` (${due})` : ""}`], ["#flashcards", `Flashcards${cards ? ` (${cards})` : ""}`], ["#mindmaps", "Mind maps"], ["#mixed", "Mixed drill"], ["#setup", "Settings"]];
    items.forEach(([href, label]) => nav.append(h("a", { href, class: location.hash === href || (href === "#home" && (location.hash === "" || location.hash === "#")) ? "active" : "" }, label)));
    $("#xp").textContent = `${S.xp} XP`;
    $("#streak").textContent = `🔥 ${streak()}`;
    renderPomo();
  }
  function renderPomo() {
    const m = Math.floor(pomo.secs / 60), s = pomo.secs % 60;
    $("#pomo-time").textContent = `${pad(m)}:${pad(s)}`;
    $("#pomo-mode").textContent = pomo.mode === "work" ? "focus" : "break";
    $("#pomo-btn").textContent = pomo.running ? "Pause" : "Start";
    $("#pomo").classList.toggle("running", pomo.running);
  }
  function beep() { try { const ctx = new (window.AudioContext || window.webkitAudioContext)(); const o = ctx.createOscillator(); const g = ctx.createGain(); o.connect(g); g.connect(ctx.destination); o.frequency.value = 880; g.gain.value = 0.15; o.start(); setTimeout(() => { o.stop(); ctx.close(); }, 500); } catch (e) { } }
  function pomoToggle() {
    if (pomo.running) { clearInterval(pomo.timer); pomo.running = false; renderPomo(); return; }
    pomo.running = true; renderPomo();
    pomo.timer = setInterval(() => {
      pomo.secs--; if (pomo.secs <= 0) {
        clearInterval(pomo.timer); pomo.running = false; beep();
        if (pomo.mode === "work") { session().minutes += 25; S.pomodoros++; pomo.round++; pomo.mode = "break"; pomo.secs = (pomo.round % 4 === 0 ? 15 : 5) * 60; addXP(10, "pomodoro done"); if (S.pomodoros === 10) award("pomo10", "10 pomodoros"); save(); toast("Focus block done. Take the break.", "ok"); }
        else { pomo.mode = "work"; pomo.secs = 25 * 60; toast("Break over. Next focus block.", ""); }
        renderShell();
      }
      renderPomo();
    }, 1000);
  }
  function pomoReset() { clearInterval(pomo.timer); pomo = { running: false, mode: "work", secs: 25 * 60, round: pomo.round, timer: null }; renderPomo(); }

  // ---------- views ----------
  const views = {};

  views.dashboard = () => {
    const today = todayStr(), exam = S.settings.examDate, deadline = S.settings.learnDeadline;
    const dExam = daysBetween(today, exam), dLearn = daysBetween(today, deadline);
    const cleared = TOPICS.filter(t => isCleared(t.id)).length, total = TOPICS.length;
    const remaining = total - cleared;
    const needPerDay = dLearn > 0 ? (remaining / dLearn) : remaining;
    const last7 = Array.from({ length: 7 }, (_, i) => addDays(today, -i));
    const clearedLast7 = TOPICS.filter(t => tstate(t.id).clearedAt && last7.includes(tstate(t.id).clearedAt)).length;
    const cur = currentTopic(); const cs = tstate(cur.id);
    const errs = errorList(), due = dueReviews(), cards = dueCards();
    const ss = session();
    const paceClass = clearedLast7 / 7 >= needPerDay ? "ok" : (cleared === 0 ? "" : "bad");

    const plan = [];
    if (due.length) plan.push(["Spaced review due", `${due.length} topic${due.length > 1 ? "s" : ""}: ${due.map(t => t.name.split(":")[0]).join(", ")}`, "#reviews"]);
    if (errs.length) plan.push(["Error drill", `${errs.length} question${errs.length > 1 ? "s" : ""} still in the error log`, "#errors"]);
    if (cards.length) plan.push(["Flashcards due", `${cards.length} card${cards.length > 1 ? "s" : ""}`, "#flashcards"]);
    const allDone = cleared === TOPICS.length;
    if (allDone) plan.push(["Route complete — revision mode", "Every topic is cleared. Rotate: spaced reviews, error drill, mixed drills, flashcards, then timed boss replays of your weakest topics.", "#route"]);
    else plan.push([cs.learnDone ? "Continue practice" : "Learn the current topic", cur.name, `#topic-${cur.id}`]);
    if (cleared >= 2) plan.push(["Interleave", "10 mixed questions from cleared topics", "#mixed"]);

    return h("div", { class: "view" },
      h("div", { class: "banner", "data-sec": "home", role: "img", "aria-label": "A cottage on a green hill" }),
      h("div", { class: "hero" },
        h("div", {}, h("h1", {}, `GATE DA 2027 Quest`), h("p", { class: "muted" }, S.settings.name ? `Welcome back, ${S.settings.name}.` : "One topic at a time. Nothing unlocks until the current one is cleared.")),
        h("div", { class: "countdown" },
          h("div", { class: "cd" }, h("b", {}, dExam), h("span", {}, `days to exam (${exam})`)),
          h("div", { class: "cd" }, h("b", {}, dLearn), h("span", {}, `days to finish learning (${deadline})`)))
      ),
      h("div", { class: "grid4" },
        stat("Topics cleared", `${cleared} / ${total}`, `${pct(cleared, total)}% of route`),
        stat("Pace needed", `${needPerDay.toFixed(2)} / day`, `last 7 days: ${clearedLast7} cleared`, paceClass),
        stat("Error log", `${errs.length}`, `${clearedList().length} all-cleared`),
        stat("Today", `${ss.correct}/${ss.q} correct`, `${ss.minutes} focus min · streak ${streak()}`)
      ),
      h("h2", {}, "Today's plan"),
      h("ol", { class: "plan" }, plan.map(([t, d, href]) => h("li", {}, h("a", { href }, h("b", {}, t), h("span", {}, d))))),
      h("div", { class: "grid2" },
        h("div", { class: "card" }, h("h3", {}, "Current topic"), h("p", {}, h("span", { class: "chip", style: `--c:${cur.color}` }, cur.sectionName), " ", h("b", {}, cur.name)),
          levelDots(cur.id), h("p", { class: "muted" }, cs.learnDone ? "Learn phase done. Practice levels are open." : `Learn phase: step ${cs.learnStep} of 6.`),
          h("a", { class: "btn", href: `#topic-${cur.id}` }, "Open")),
        h("div", { class: "card" }, h("h3", {}, "Badges"), Object.keys(S.badges).length ? h("ul", { class: "badges" }, Object.values(S.badges).map(b => h("li", {}, `🏅 ${b.label} · ${b.at}`))) : h("p", { class: "muted" }, "None yet. First topic cleared earns the first one."))
      ),
      h("h2", {}, "Method map"),
      h("p", { class: "muted" }, "Every technique from your study-methods sheet, and where it lives in this game:"),
      h("div", { class: "methods" }, [
        ["Pomodoro", "Header timer: 25/5, long break every 4th round; focus minutes feed the streak."],
        ["Active recall / Retrieval practice", "Every level is retrieval; notes are never shown during practice."],
        ["Spaced repetition", "Topic reviews at 1, 3, 7, 14, 30, 45 days; flashcards in Leitner boxes."],
        ["Feynman / Teaching", "Learn step 6: teach-back box. You cannot practise until you've written an explanation."],
        ["Mind mapping", "Learn step 1 (Survey) and the Mind maps tab for anytime revisits."],
        ["SQ3R", "Learn stepper = Survey → Question → Read → Recite (blurt) → Review (flashcards)."],
        ["Blurting", "Learn step 4: write everything you remember, then compare with the summary."],
        ["Cornell notes", "Notes are cue | notes | summary, with colour-coded definition / formula / example / trap."],
        ["Leitner", "Flashcards: Again → box 1; Good → next box; boxes due at 0/1/3/7/14/30 days."],
        ["Interleaving", "Mixed drill pulls random questions across cleared topics."],
        ["Past paper", "Level 5 is a timed boss paper with GATE negative marking, pass at 85% of marks; L5 banks are PYQ-patterned."],
        ["Chunking", "The syllabus is cut into 46 topics; each is one learn + 5 levels."],
        ["Color coding", "Blue = definition, amber = formula, green = example, red = trap."],
        ["Error log", "Wrong answers resurface first in every practice set until answered right on two different days."]
      ].map(([a, b]) => h("div", { class: "method" }, h("b", {}, a), h("span", {}, b))))
    );
  };
  const stat = (label, val, sub, cls = "") => h("div", { class: "stat " + cls }, h("span", { class: "label" }, label), h("b", {}, val), h("span", { class: "sub" }, sub));
  const levelDots = tid => { const ts = tstate(tid); return h("div", { class: "dots" }, [1, 2, 3, 4, 5].map(l => { const lv = ts.levels[l]; return h("span", { class: "dot " + (lv && lv.passed ? "pass" : lv ? "tried" : ""), title: `Level ${l}: ${lv ? (lv.passed ? "passed" : `best ${lv.best}%`) : "not attempted"}` }, l); })); };

  views.route = () => {
    const wrap = h("div", { class: "view" }, h("h1", {}, "Route"), h("p", { class: "muted" }, "Sequential and gated: the next topic unlocks only when the current one clears all five levels (or you pass its challenge test at 90%)."));
    SYL.sections.forEach(sec => {
      const done = sec.topics.filter(t => isCleared(t.id)).length;
      const secEl = h("details", { class: "section", "data-sec": sec.id, open: sec.topics.some(t => t.id === currentTopic().id) ? "" : null, style: `--c:${sec.color}` },
        h("summary", {}, h("span", { class: "chip", style: `--c:${sec.color}` }, sec.id.toUpperCase()), h("b", {}, sec.name), h("span", { class: "muted" }, ` · ${sec.marks} marks · ${done}/${sec.topics.length} cleared`)));
      sec.topics.forEach(t => {
        const ts = tstate(t.id); const unlocked = isUnlocked(t.id); const cur = currentTopic().id === t.id;
        const row = h("div", { class: "trow " + (ts.cleared ? "cleared" : unlocked ? "open" : "locked") + (cur ? " current" : "") },
          h("span", { class: "status" }, ts.cleared ? "✅" : unlocked ? "▶" : "🔒"),
          h("div", { class: "tname" }, h("b", {}, t.name), h("span", { class: "muted" }, ` ~${t.hours} h${hasContent(t.id) ? "" : " · pack not loaded yet"}`)),
          levelDots(t.id),
          unlocked ? h("a", { class: "btn small", href: `#topic-${t.id}` }, ts.cleared ? "Revisit" : "Open") : h("span", { class: "muted" }, "locked"));
        secEl.append(row);
      });
      wrap.append(secEl);
    });
    if (done_all()) award("route", "Entire route cleared");
    return wrap;
  };
  const done_all = () => TOPICS.every(t => isCleared(t.id));

  // ---- topic hub ----
  views.topic = (tid) => {
    const t = TOPIC_BY_ID[tid]; if (!t) return h("p", {}, "Unknown topic.");
    const ts = tstate(tid); const c = CONTENT[tid];
    const wrap = h("div", { class: "view" },
      h("p", {}, h("a", { href: "#route" }, "← Route"), " ", h("span", { class: "chip", style: `--c:${t.color}` }, t.sectionName)),
      h("div", { class: "banner", "data-sec": t.sectionId || tid.slice(0, 2), role: "img", "aria-label": t.sectionName + " banner" }),
      h("h1", {}, t.name));
    if (!isUnlocked(tid)) { wrap.append(h("p", { class: "warn" }, "Locked. Clear the previous topic first.")); return wrap; }
    if (!c) { wrap.append(h("div", { class: "card" }, h("p", {}, "This topic's content pack hasn't been generated yet."), h("p", { class: "muted" }, "Ask Claude: “generate the pack for " + tid + " (" + t.name + ")” and drop the file into data/content/, then add a <script> tag for it in index.html. The format is documented in CONTENT-PACK-FORMAT.md."))); return wrap; }
    wrap.append(h("p", { class: "why" }, c.whyItMatters || ""));
    if (!ts.learnDone) {
      wrap.append(learnStepper(t, c, ts));
    } else {
      wrap.append(h("div", { class: "card" }, h("h3", {}, "Practice"), h("p", { class: "muted" }, "Pass marks: Levels 1–2 at 85%, Levels 3–4 at 90%, Level 5 at 85% of marks (timed, with negative marking). Wrong answers go to the error log and come back first next time."),
        h("div", { class: "levels" }, [1, 2, 3, 4, 5].map(l => {
          const lv = ts.levels[l]; const prevOk = l === 1 || (ts.levels[l - 1] && ts.levels[l - 1].passed);
          const n = c.questions.filter(q => q.level === l).length;
          return h("div", { class: "level " + (lv && lv.passed ? "pass" : prevOk ? "open" : "locked") },
            h("b", {}, `Level ${l} · ${LEVEL_META[l].name}`), h("span", { class: "muted" }, `${LEVEL_META[l].desc} ${n} questions.`),
            h("span", { class: "muted" }, lv ? `best ${lv.best}% · ${lv.attempts} attempt${lv.attempts > 1 ? "s" : ""}` : "not attempted"),
            prevOk ? h("a", { class: "btn small", href: `#practice-${tid}-${l}` }, lv && lv.passed ? "Replay" : "Start") : h("span", { class: "muted" }, "locked"));
        })),
        ts.cleared ? h("p", { class: "ok" }, `Cleared on ${ts.clearedAt}. Next spaced review: ${ts.srs ? ts.srs.due : "—"}.`) : null));
      wrap.append(h("div", { class: "grid2" },
        h("div", { class: "card" }, h("h3", {}, "Revisit the material"), h("div", { class: "row" },
          h("a", { class: "btn small ghost", href: `#notes-${tid}` }, "Notes & examples"),
          h("a", { class: "btn small ghost", href: `#mindmaps-${tid}` }, "Mind map"),
          h("a", { class: "btn small ghost", href: `#flashcards-${tid}` }, "Flashcards"),
          errorList(tid).length ? h("a", { class: "btn small ghost", href: `#errors-${tid}` }, `Error drill (${errorList(tid).length})`) : null)),
        h("div", { class: "card" }, h("h3", {}, "Your teach-back"), h("p", { class: "teach" }, S.teach[tid] || "—"), h("button", { class: "btn small ghost", onclick: () => { ts.learnDone = false; ts.learnStep = 5; save(); route(); } }, "Rewrite"))));
    }
    if (!ts.cleared) wrap.append(h("div", { class: "card challenge" }, h("h3", {}, "Already know this? Challenge test"),
      h("p", { class: "muted" }, `All Level 3 + 4 questions, ${CHALLENGE_MINUTES} minutes, no notes. Score ≥ 90% and the topic is marked cleared (Level 5 still available as a boss replay). Misses still land in the error log.`),
      h("a", { class: "btn small ghost", href: `#practice-${tid}-challenge` }, "Take the challenge")));
    return wrap;
  };

  // ---- voice dictation (Web Speech API; Chrome/Edge/Safari; needs mic permission; not available inside some embedded viewers) ----
  function dictation(ta) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const wrap = h("div", { class: "dict" });
    if (!SR) { wrap.append(h("span", { class: "muted" }, "🎤 Voice input needs Chrome, Edge or Safari (use the GitHub Pages copy if this viewer blocks the microphone). Typing works everywhere.")); return wrap; }
    const lang = h("select", { class: "dict-lang", title: "Recognition language" }, h("option", { value: "en-IN" }, "English (India)"), h("option", { value: "en-US" }, "English (US)"), h("option", { value: "hi-IN" }, "Hindi"));
    lang.value = S.settings.dictLang || "en-IN";
    lang.addEventListener("change", () => { S.settings.dictLang = lang.value; save(); });
    const status = h("span", { class: "muted dict-status" }, "");
    let rec = null, base = "", finalText = "";
    const btn = h("button", { class: "btn small ghost", type: "button" }, "🎤 Speak");
    const stop = () => { if (rec) { try { rec.stop(); } catch (e) { } } };
    btn.addEventListener("click", () => {
      if (rec) { stop(); return; }
      rec = new SR(); rec.lang = lang.value; rec.continuous = true; rec.interimResults = true;
      base = ta.value ? ta.value.replace(/\s+$/, "") + " " : ""; finalText = ""; status.textContent = "";
      rec.onresult = ev => { let interim = ""; for (let k = ev.resultIndex; k < ev.results.length; k++) { const r = ev.results[k]; if (r.isFinal) finalText += r[0].transcript.trim() + " "; else interim += r[0].transcript; } ta.value = base + finalText + interim; ta.dispatchEvent(new Event("input")); };
      rec.onerror = ev => { status.textContent = ev.error === "not-allowed" ? "Microphone blocked. Allow it in the browser's site settings, or type." : ev.error === "no-speech" ? "No speech heard." : "Mic error: " + ev.error; };
      rec.onend = () => { rec = null; btn.textContent = "🎤 Speak"; btn.classList.remove("live"); ta.value = base + finalText; ta.dispatchEvent(new Event("input")); if (!status.textContent) status.textContent = "Stopped. Edit the text if a word came out wrong."; };
      try { rec.start(); btn.textContent = "■ Stop"; btn.classList.add("live"); status.textContent = "Listening… speak in full sentences; pause to let it catch up."; } catch (e) { status.textContent = "Could not start the microphone."; rec = null; }
    });
    wrap.append(btn, lang, status);
    return wrap;
  }
  const wordCount = ta => ta.value.trim().split(/\s+/).filter(Boolean).length;
  const counter = (ta, min) => { const c = h("span", { class: "muted wc" }); const upd = () => { const n = wordCount(ta); c.textContent = `${n} / ${min} words`; c.classList.toggle("ok", n >= min); }; ta.addEventListener("input", upd); upd(); return c; };

  // ---- learn stepper (SQ3R + blurting + flashcards + Feynman) ----
  function learnStepper(t, c, ts) {
    const steps = ["Survey", "Question", "Read", "Blurt", "Flashcards", "Teach back"];
    const step = Math.min(ts.learnStep, 5);
    const card = h("div", { class: "card learn" });
    card.append(h("div", { class: "stepper" }, steps.map((s, i) => h("span", { class: "st " + (i < step ? "done" : i === step ? "cur" : "") }, `${i + 1}. ${s}`))));
    const next = (label = "Done, next step") => h("button", { class: "btn", onclick: () => { ts.learnStep = step + 1; addXP(5, steps[step] + " done"); save(); route(); } }, label);
    if (step === 0) card.append(h("h3", {}, "1 · Survey the mind map"), h("p", { class: "muted" }, "Get the shape of the topic before any detail. Read every branch once; say each out loud."), mindmapEl(c.mindmap), next());
    if (step === 1) card.append(h("h3", {}, "2 · Hold these questions in mind"), h("p", { class: "muted" }, "SQ3R: read with questions, not passively. You'll answer them from memory in step 4."), h("ol", { class: "sq" }, (c.surveyQuestions || []).map(q => h("li", {}, q))), next());
    if (step === 2) card.append(h("h3", {}, "3 · Read: Cornell notes, worked examples, videos"), notesEl(c), next("I've read it all"));
    if (step === 3) {
      const ta = h("textarea", { placeholder: "Close everything else. Write every formula, rule, trap and example you can recall from this topic. Minimum 60 words. Don't look back.", rows: 10 }, S.blurts[t.id] || "");
      const cmp = h("div", { class: "hidden" }, h("h4", {}, "Now compare with the summary"), h("p", { class: "summary" }, c.summary), h("p", { class: "muted" }, "Mark what you missed; those are the first things to re-read."), next("Compared. Next step"));
      card.append(h("h3", {}, "4 · Blurt (recite from memory)"), h("p", { class: "muted" }, "Type it or say it: the mic transcribes into the box and you can fix any word before revealing."), ta, h("div", { class: "row" }, dictation(ta), counter(ta, 60)), h("button", { class: "btn", onclick: () => { const words = wordCount(ta); if (words < 60) { toast(`${words} words. Keep going to 60.`, "bad"); return; } S.blurts[t.id] = ta.value; save(); cmp.classList.remove("hidden"); } }, "Reveal summary"), cmp);
    }
    if (step === 4) card.append(h("h3", {}, "5 · Flashcards: first pass"), h("p", { class: "muted" }, "Go through every card once. They enter the Leitner system from here and come back on their own schedule."), flashSession(c.id, true, () => { ts.learnStep = 5; addXP(5, "first flashcard pass"); save(); route(); }));
    if (step === 5) {
      const ta = h("textarea", { rows: 8, placeholder: "Explain this topic to a smart 12-year-old. Plain words, one concrete example, say where people go wrong. Minimum 80 words." }, S.teach[t.id] || "");
      card.append(h("h3", {}, "6 · Teach it back (Feynman)"), h("p", { class: "muted" }, "If you can't explain it simply you don't own it yet. Say it out loud with the mic (teaching works better spoken) or type it. This unlocks practice."), ta, h("div", { class: "row" }, dictation(ta), counter(ta, 80)),
        h("button", { class: "btn", onclick: () => { const words = wordCount(ta); if (words < 80) { toast(`${words} words. Reach 80.`, "bad"); return; } S.teach[t.id] = ta.value; ts.learnStep = 6; ts.learnDone = true; addXP(25, "teach-back written"); logEvent("learnDone", t.id); save(); route(); } }, "Submit and unlock practice"));
    }
    return card;
  }

  function mindmapEl(node, depth = 0) {
    if (!node) return h("p", { class: "muted" }, "No mind map in this pack.");
    const el = h("div", { class: "mm d" + depth }, h("span", { class: "mm-label" }, node.label));
    if (node.children && node.children.length) el.append(h("div", { class: "mm-kids" }, node.children.map(k => mindmapEl(k, depth + 1))));
    return el;
  }
  function notesEl(c) {
    const wrap = h("div", { class: "notes" });
    (c.notes || []).forEach(block => wrap.append(h("div", { class: "cornell" }, h("div", { class: "cue" }, block.cue), h("div", { class: "body" }, block.items.map(it => h("p", { class: "n " + it.t }, h("span", { class: "tag" }, { def: "definition", formula: "formula", example: "example", trap: "trap", text: "" }[it.t] || ""), " ", it.x))))));
    wrap.append(h("div", { class: "cornell sum" }, h("div", { class: "cue" }, "Summary"), h("div", { class: "body" }, h("p", {}, c.summary))));
    if (c.examples && c.examples.length) wrap.append(h("h4", {}, "Worked examples"), ...c.examples.map((ex, i) => { const d = h("details", { class: "ex" }, h("summary", {}, `Example ${i + 1}: ${ex.q}`), h("p", {}, ex.a)); return d; }));
    if (c.videos && c.videos.length) wrap.append(h("h4", {}, "Video references"), h("ul", { class: "videos" }, c.videos.map(v => h("li", {}, h("a", { href: v.url, target: "_blank", rel: "noopener" }, v.title), v.note ? h("span", { class: "muted" }, ` — ${v.note}`) : null))));
    return wrap;
  }
  views.notes = tid => { const c = CONTENT[tid]; if (!c) return h("p", {}, "No pack."); return h("div", { class: "view" }, h("p", {}, h("a", { href: `#topic-${tid}` }, "← Topic")), h("h1", {}, c.title), notesEl(c)); };

  // ---- practice runner (levels, challenge, error drill, review, mixed) ----
  views.practice = (tid, level) => {
    const t = TOPIC_BY_ID[tid]; const c = CONTENT[tid]; if (!t || !c) return h("p", {}, "No pack.");
    const ts = tstate(tid);
    let qs, mode, timed = null, title;
    if (level === "challenge") { qs = shuffle(c.questions.filter(q => q.level === 3 || q.level === 4)); mode = "challenge"; timed = CHALLENGE_MINUTES * 60; title = `${t.name} · Challenge test`; }
    else {
      const L = parseInt(level, 10);
      if (!ts.learnDone) return h("p", { class: "warn" }, "Finish the learn phase first.");
      if (L > 1 && !(ts.levels[L - 1] && ts.levels[L - 1].passed)) return h("p", { class: "warn" }, `Pass Level ${L - 1} first.`);
      const base = shuffle(c.questions.filter(q => q.level === L));
      const errs = shuffle(errorList(tid).filter(q => q.level !== L)).slice(0, 3);   // error-log questions from other levels come first
      qs = [...errs.map(q => ({ ...q, fromErrorLog: true })), ...base];
      mode = "level"; title = `${t.name} · Level ${L}: ${LEVEL_META[L].name}`;
      if (L === 5) timed = L5_MINUTES * 60;
    }
    return runner({ title, qs, timed, negative: mode === "challenge" || level === "5", onDone: (res) => {
      if (mode === "challenge") {
        const ok = res.pctMarks >= 90;
        if (ok) { ts.learnDone = true; [1, 2, 3, 4].forEach(l => { ts.levels[l] = ts.levels[l] || { best: 0, attempts: 0 }; ts.levels[l].passed = true; ts.levels[l].best = Math.max(ts.levels[l].best, res.pctMarks); }); clearTopic(tid); }
        return { passed: ok, msg: ok ? "Challenge passed at ≥90%. Topic marked cleared." : "Below 90%. Go through the learn phase; your misses are in the error log." };
      }
      const L = parseInt(level, 10); const lv = ts.levels[L] = ts.levels[L] || { best: 0, attempts: 0, passed: false };
      lv.attempts++; const score = L === 5 ? res.pctMarks : res.pctBase; lv.best = Math.max(lv.best, score);
      const passed = score >= LEVEL_META[L].pass * 100;
      if (passed && !lv.passed) { lv.passed = true; addXP(50, `Level ${L} passed`); }
      if (passed && L === 5) clearTopic(tid);
      logEvent("level", { tid, L, score, passed }); save();
      return { passed, msg: passed ? (L === 5 ? "Boss cleared. Topic complete; next topic unlocked." : `Level ${L} passed. Level ${L + 1} is open.`) : `Need ${LEVEL_META[L].pass * 100}%. Review the explanations above, revisit notes if needed, and replay.` };
    } });
  };
  function clearTopic(tid) {
    const ts = tstate(tid); if (ts.cleared) return;
    ts.cleared = true; ts.clearedAt = todayStr(); ts.srs = { stage: 0, due: addDays(todayStr(), SRS_INTERVALS[0]) };
    addXP(200, "topic cleared"); award("first", "First topic cleared"); logEvent("cleared", tid);
    const sec = SYL.sections.find(s => s.topics.some(t => t.id === tid)); if (sec.topics.every(t => isCleared(t.id))) award("sec-" + sec.id, `${sec.name} cleared`);
    save();
  }

  views.errors = (tid) => {
    const list = errorList(tid), cleared = clearedList();
    const wrap = h("div", { class: "view" }, h("h1", {}, tid ? `Error drill · ${TOPIC_BY_ID[tid].name}` : "Error log"), h("p", { class: "muted" }, "A question leaves this log only after you answer it correctly on two different days. Drills show the explanation after every answer."));
    if (list.length) wrap.append(h("a", { class: "btn", href: `#drill-${tid || "all"}` }, `Drill ${list.length} question${list.length > 1 ? "s" : ""}`));
    wrap.append(h("h3", {}, `In the log (${list.length})`), list.length ? h("ul", { class: "qlist" }, list.map(q => { const e = S.errors[q.id]; return h("li", {}, h("span", { class: "chip" }, q.id), ` ${q.q.slice(0, 110)}${q.q.length > 110 ? "…" : ""}`, h("span", { class: "muted" }, ` · missed ${e.misses}× · correct streak ${e.streak}/2`)); })) : h("p", { class: "ok" }, "Empty. Nice."));
    wrap.append(h("h3", {}, `All-cleared log (${cleared.length})`), cleared.length ? h("ul", { class: "qlist dim" }, cleared.map(q => h("li", {}, h("span", { class: "chip" }, q.id), ` ${q.q.slice(0, 90)}… · cleared ${S.errors[q.id].clearedAt}`))) : h("p", { class: "muted" }, "Nothing cleared yet."));
    if (!list.length && cleared.length) award("errzero", "Error log emptied");
    return wrap;
  };
  views.drill = (which) => {
    const qs = shuffle(errorList(which === "all" ? null : which)); if (!qs.length) return h("p", {}, "Error log is empty.");
    return runner({ title: "Error drill", qs: qs.map(q => ({ ...q, fromErrorLog: true })), timed: null, negative: false, onDone: res => ({ passed: true, msg: `${res.correct}/${res.n} right. Questions answered correctly today move one step closer to All-cleared.` }) });
  };

  views.reviews = () => {
    const due = dueReviews(); const upcoming = TOPICS.filter(t => tstate(t.id).cleared && tstate(t.id).srs && tstate(t.id).srs.due > todayStr()).sort((a, b) => tstate(a.id).srs.due.localeCompare(tstate(b.id).srs.due));
    return h("div", { class: "view" }, h("h1", {}, "Spaced reviews"), h("p", { class: "muted" }, "Schedule after a topic clears: 1 → 3 → 7 → 14 → 30 → 45 days. Pass a review (≥80%) to advance; fail and it resets to tomorrow."),
      h("h3", {}, `Due today (${due.length})`), due.length ? h("ul", { class: "qlist" }, due.map(t => h("li", {}, h("b", {}, t.name), ` · stage ${tstate(t.id).srs.stage} · due ${tstate(t.id).srs.due} `, h("a", { class: "btn small", href: `#review-${t.id}` }, "Review")))) : h("p", { class: "ok" }, "Nothing due."),
      h("h3", {}, "Upcoming"), upcoming.length ? h("ul", { class: "qlist dim" }, upcoming.map(t => h("li", {}, `${tstate(t.id).srs.due} · ${t.name} (stage ${tstate(t.id).srs.stage})`))) : h("p", { class: "muted" }, "Clear a topic to start its schedule."));
  };
  views.review = tid => {
    const c = CONTENT[tid]; const ts = tstate(tid); if (!c || !ts.cleared) return h("p", {}, "Not reviewable yet.");
    const errs = errorList(tid); const pool = shuffle(c.questions.filter(q => q.level >= 3 && !errs.some(e => e.id === q.id)));
    const qs = [...errs.map(q => ({ ...q, fromErrorLog: true })), ...pool].slice(0, 8);
    return runner({ title: `Review · ${c.title}`, qs, timed: null, negative: false, onDone: res => {
      const ok = res.pctBase >= 80;
      if (ok) { ts.srs.stage = Math.min(ts.srs.stage + 1, SRS_INTERVALS.length - 1); ts.srs.due = addDays(todayStr(), SRS_INTERVALS[ts.srs.stage]); addXP(40, "review passed"); }
      else { ts.srs.stage = 0; ts.srs.due = addDays(todayStr(), 1); }
      ts.reviews.push({ at: todayStr(), score: res.pctBase, ok }); logEvent("review", { tid, score: res.pctBase, ok }); save();
      return { passed: ok, msg: ok ? `Review passed. Next review ${ts.srs.due}.` : "Below 80%. Schedule reset: review again tomorrow, and drill the error log." };
    } });
  };

  views.mixed = () => {
    const clearedT = TOPICS.filter(t => isCleared(t.id) && hasContent(t.id));
    if (clearedT.length < 2) return h("div", { class: "view" }, h("h1", {}, "Mixed drill (interleaving)"), h("p", { class: "muted" }, "Unlocks once two topics are cleared. Interleaving only helps when there is something to mix."));
    const pool = shuffle(clearedT.flatMap(t => CONTENT[t.id].questions.filter(q => q.level >= 2 && q.level <= 4))).slice(0, 10);
    return runner({ title: `Mixed drill · ${clearedT.length} topics`, qs: pool, timed: null, negative: false, onDone: res => { addXP(20, "mixed drill"); return { passed: true, msg: `${res.correct}/${res.n}. Mixed practice is where topics stop being separate boxes.` }; } });
  };

  // ---- the question runner ----
  function runner({ title, qs, timed, negative, onDone }) {
    const wrap = h("div", { class: "view runner" });
    let i = 0, answered = {}, marksGot = 0, marksMax = qs.reduce((a, q) => a + q.marks, 0), correct = 0, correctBase = 0, nBase = qs.filter(q => !q.fromErrorLog).length;
    let left = timed, tick = null;
    const head = h("div", { class: "rhead" }, h("h2", {}, title), h("span", { class: "timer" }, timed ? fmt(left) : ""));
    const body = h("div", {}); wrap.append(head, body);
    if (timed) tick = setInterval(() => { left--; head.querySelector(".timer").textContent = fmt(left); if (left <= 0) { clearInterval(tick); finish(true); } }, 1000);
    function fmt(s) { return `⏱ ${pad(Math.floor(s / 60))}:${pad(s % 60)}`; }
    function showQ() {
      body.innerHTML = ""; if (i >= qs.length) return finish(false);
      const q = qs[i]; let given = q.type === "msq" ? [] : null;
      const card = h("div", { class: "qcard" + (q.fromErrorLog ? " fromlog" : ""), "data-qid": q.id },
        h("div", { class: "qmeta" }, h("span", {}, `${i + 1} / ${qs.length}`), h("span", { class: "chip" }, q.type.toUpperCase()), h("span", { class: "chip" }, `${q.marks} mark${q.marks > 1 ? "s" : ""}`), q.fromErrorLog ? h("span", { class: "chip red" }, "from error log") : null, negative && q.type === "mcq" ? h("span", { class: "muted" }, `−${q.marks === 1 ? "⅓" : "⅔"} if wrong`) : null),
        h("p", { class: "qtext" }, q.q));
      const opts = h("div", { class: "opts" });
      if (q.type === "nat") { const inp = h("input", { type: "text", inputmode: "decimal", placeholder: "numeric answer", class: "nat" }); inp.addEventListener("keydown", e => { if (e.key === "Enter") submit(); }); opts.append(inp); given = () => inp.value; setTimeout(() => inp.focus(), 50); }
      else {
        // options are shown in a fresh random order every attempt, so the key's position never becomes a cue
        const perm = q.options.map((_, k) => k); for (let a = perm.length - 1; a > 0; a--) { const b = Math.floor(Math.random() * (a + 1)); [perm[a], perm[b]] = [perm[b], perm[a]]; }
        perm.forEach((orig, k) => { const o = q.options[orig]; const b = h("button", { class: "opt", "data-orig": String(orig), onclick: () => { if (q.type === "mcq") { given = orig; opts.querySelectorAll(".opt").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); } else { const idx = given.indexOf(orig); if (idx >= 0) given.splice(idx, 1); else given.push(orig); b.classList.toggle("sel"); } } }, h("span", { class: "key" }, "ABCD"[k]), o); opts.append(b); });
      }
      const fb = h("div", { class: "feedback hidden" });
      let submitted = false;
      const btn = h("button", { class: "btn", onclick: () => { if (submitted) { i++; showQ(); } else submit(); } }, "Submit");
      const skip = h("button", { class: "btn ghost small", onclick: () => { answered[q.id] = "skip"; i++; showQ(); } }, "Skip (no marks)");
      card.append(opts, h("div", { class: "row" }, btn, skip), fb); body.append(card);
      function submit() {
        const g = typeof given === "function" ? given() : given;
        if (g === null || (Array.isArray(g) && !g.length) || (q.type === "nat" && String(g).trim() === "")) { toast("Pick or type an answer, or skip.", "bad"); return; }
        submitted = true;
        const ok = checkAnswer(q, g); answered[q.id] = ok;
        if (ok) { correct++; marksGot += q.marks; if (!q.fromErrorLog) correctBase++; addXP(5 + 3 * q.level, "correct"); }
        else { if (negative && q.type === "mcq") marksGot -= q.marks / 3; addXP(-2, "wrong"); }
        recordResult(q, ok, title); save();
        opts.querySelectorAll(".opt").forEach(b => { const k = Number(b.dataset.orig); const isAns = q.type === "mcq" ? k === q.answer : q.answer.includes(k); if (isAns) b.classList.add("right"); else if (b.classList.contains("sel")) b.classList.add("wrong"); b.disabled = true; });
        if (q.type === "nat") { const inp = opts.querySelector("input"); inp.disabled = true; inp.classList.add(ok ? "right" : "wrong"); }
        fb.className = "feedback " + (ok ? "ok" : "bad"); fb.innerHTML = `<b>${ok ? "Correct." : "Not quite."}</b> ${q.type === "nat" ? `Key: <b>${q.answer}</b>. ` : ""}${esc(q.why)}`;
        const flagBtn = h("button", { class: "btn small ghost flag", type: "button", onclick: () => { let note = ""; try { note = prompt("What's wrong with this question? (optional)") || ""; } catch (e) { } S.flags[q.id] = { at: todayStr(), note }; save(); flagBtn.textContent = "Flagged for audit"; flagBtn.disabled = true; toast("Flagged. It shows in Settings → Flagged questions.", "ok"); } }, S.flags[q.id] ? "Flagged for audit" : "⚑ Flag this question");
        if (S.flags[q.id]) flagBtn.disabled = true;
        fb.append(h("div", { class: "row" }, flagBtn));
        btn.textContent = i + 1 < qs.length ? "Next" : "Finish"; skip.remove(); btn.focus();
      }
    }
    function finish(timeout) {
      if (tick) clearInterval(tick);
      const n = qs.length; const pctBase = pct(correctBase, nBase || n); const pctMarks = Math.max(0, Math.round(100 * marksGot / (marksMax || 1)));
      const res = { n, correct, correctBase, nBase, pctBase, pctMarks, marksGot: Math.round(marksGot * 100) / 100, marksMax };
      const out = onDone(res) || {}; save(); renderShell();
      body.innerHTML = "";
      body.append(h("div", { class: "card result " + (out.passed ? "pass" : "fail") },
        h("h2", {}, out.passed ? "Passed" : (timeout ? "Time's up" : "Not yet")),
        h("p", {}, `${correct} of ${n} correct${nBase !== n ? ` (${correctBase}/${nBase} on this level's own questions)` : ""}. Marks: ${res.marksGot} / ${marksMax}${negative ? " with negative marking" : ""}.`),
        h("p", {}, out.msg || ""),
        h("div", { class: "row" }, h("button", { class: "btn", onclick: () => history.back() }, "Back"), h("button", { class: "btn ghost", onclick: () => route() }, "Replay"))));
      const missed = qs.filter(q => answered[q.id] === false); if (missed.length) body.append(h("div", { class: "card" }, h("h3", {}, "Missed this round"), h("ul", { class: "qlist" }, missed.map(q => h("li", {}, h("b", {}, q.q), h("br"), h("span", { class: "muted" }, q.why))))));
    }
    showQ(); return wrap;
  }

  // ---- flashcards (Leitner) ----
  views.flashcards = tid => {
    const due = dueCards(tid); const all = []; Object.values(CONTENT).forEach(c => { if (tid && c.id !== tid) return; (c.flashcards || []).forEach((_, i) => all.push(`${c.id}-fc${i}`)); });
    const boxes = [0, 0, 0, 0, 0, 0]; all.forEach(id => { const b = S.cards[id] ? S.cards[id].box : 1; boxes[b]++; });
    const wrap = h("div", { class: "view" }, h("h1", {}, tid ? `Flashcards · ${CONTENT[tid].title}` : "Flashcards"), h("p", { class: "muted" }, "Leitner boxes. Again → box 1 (today). Good → next box: due in 1, 3, 7, 14, 30 days."),
      h("div", { class: "boxes" }, [1, 2, 3, 4, 5].map(b => h("div", { class: "box" }, h("b", {}, boxes[b]), h("span", {}, `box ${b}`)))),
      h("div", { class: "row" }, due.length ? h("button", { class: "btn", onclick: () => { wrap.querySelector(".fsess")?.remove(); wrap.append(h("div", { class: "fsess" }, flashSession(tid, false, () => route()))); } }, `Study ${due.length} due`) : h("span", { class: "ok" }, "Nothing due."),
        h("button", { class: "btn ghost", onclick: () => { wrap.querySelector(".fsess")?.remove(); wrap.append(h("div", { class: "fsess" }, flashSession(tid, true, () => route(), true))); } }, "Browse all (no scheduling)"),
        h("button", { class: "btn ghost", onclick: exportAnki }, "Export to Anki (TSV)")));
    if (!tid) wrap.append(h("h3", {}, "By topic"), h("ul", { class: "qlist" }, Object.values(CONTENT).map(c => h("li", {}, h("a", { href: `#flashcards-${c.id}` }, c.title), h("span", { class: "muted" }, ` · ${(c.flashcards || []).length} cards · ${dueCards(c.id).length} due`)))));
    return wrap;
  };
  function flashSession(tid, firstPass, onEnd, browse = false) {
    let cards = firstPass || browse ? [] : dueCards(tid);
    if (firstPass || browse) Object.values(CONTENT).forEach(c => { if (tid && c.id !== tid) return; (c.flashcards || []).forEach((fc, i) => cards.push({ ...fc, cid: `${c.id}-fc${i}`, tid: c.id, box: S.cards[`${c.id}-fc${i}`] ? S.cards[`${c.id}-fc${i}`].box : 1 })); });
    if (!browse) cards = shuffle(cards);
    let i = 0; const wrap = h("div", { class: "flash" });
    function show() {
      wrap.innerHTML = ""; if (i >= cards.length) { wrap.append(h("p", { class: "ok" }, "Deck done."), h("button", { class: "btn", onclick: onEnd }, "Continue")); return; }
      const c = cards[i]; let flipped = false;
      const card = h("div", { class: "fcard", onclick: () => { flipped = true; card.classList.add("flipped"); } }, h("div", { class: "front" }, c.f), h("div", { class: "back" }, c.b));
      const grade = ok => { if (!browse) { const cs = S.cards[c.cid] || { box: 1, due: todayStr() }; if (ok) { cs.box = Math.min(cs.box + 1, 5); } else cs.box = 1; cs.due = addDays(todayStr(), LEITNER[cs.box - 1]); S.cards[c.cid] = cs; save(); } i++; show(); };
      wrap.append(h("p", { class: "muted" }, `${i + 1} / ${cards.length} · box ${c.box} · tap the card to flip`), card,
        h("div", { class: "row" }, browse ? h("button", { class: "btn ghost", onclick: () => { i++; show(); } }, "Next") : [h("button", { class: "btn bad", onclick: () => grade(false) }, "Again"), h("button", { class: "btn ok", onclick: () => grade(true) }, "Good")]));
    }
    show(); return wrap;
  }
  function exportAnki() {
    const rows = []; Object.values(CONTENT).forEach(c => (c.flashcards || []).forEach(fc => rows.push(`${fc.f.replace(/\t|\n/g, " ")}\t${fc.b.replace(/\t|\n/g, " ")}\t${c.id}`)));
    download("gate-da-flashcards.txt", rows.join("\n")); toast("TSV ready: Anki → Import, fields Front/Back/Tags.", "ok");
  }

  views.mindmaps = tid => {
    const wrap = h("div", { class: "view" }, h("h1", {}, "Mind maps"));
    const list = Object.values(CONTENT).filter(c => c.mindmap);
    if (tid && CONTENT[tid]) { wrap.append(h("p", {}, h("a", { href: `#topic-${tid}` }, "← Topic")), h("h2", {}, CONTENT[tid].title), mindmapEl(CONTENT[tid].mindmap)); return wrap; }
    list.forEach(c => wrap.append(h("details", { class: "section" }, h("summary", {}, h("b", {}, c.title), h("span", { class: "muted" }, isUnlocked(c.id) ? "" : " · not reached yet")), mindmapEl(c.mindmap))));
    return wrap;
  };

  views.settings = () => {
    const st = S.settings;
    const f = (label, key, type = "text") => { const inp = h("input", { type, value: st[key] || "" }); inp.addEventListener("change", () => { st[key] = type === "number" ? parseFloat(inp.value) : inp.value; save(); renderShell(); toast("Saved", "ok"); }); return h("label", { class: "field" }, label, inp); };
    const imp = h("input", { type: "file", accept: "application/json" }); imp.addEventListener("change", () => { const fr = new FileReader(); fr.onload = () => { try { const s = JSON.parse(fr.result); if (!s.topics) throw 0; S = Object.assign(defaultState(), s); save(); toast("Progress imported", "ok"); route(); } catch (e) { toast("Not a valid progress file", "bad"); } }; fr.readAsText(imp.files[0]); });
    const days = Object.entries(S.sessions).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 14);
    return h("div", { class: "view" }, h("h1", {}, "Settings & log"),
      h("div", { class: "card" }, f("Your name", "name"), f("Exam date (set your DA slot once the admit card is out)", "examDate", "date"), f("Learning deadline (revision after this)", "learnDeadline", "date"), f("Hours per day", "hoursPerDay", "number")),
      h("div", { class: "card" }, h("h3", {}, "Progress backup"), h("p", { class: "muted" }, "Progress lives in this browser's localStorage. Export after each session if you switch devices or clear browser data."),
        h("div", { class: "row" }, h("button", { class: "btn", onclick: () => download(`gate-quest-progress-${todayStr()}.json`, JSON.stringify(S, null, 1)) }, "Export progress JSON"), h("label", { class: "btn ghost" }, "Import JSON ", imp),
          h("button", { class: "btn bad ghost", onclick: () => { if (confirm("Wipe ALL progress? Export first if unsure.")) { localStorage.removeItem(KEY); S = defaultState(); save(); route(); } } }, "Reset everything"))),
      h("div", { class: "card" }, h("h3", {}, "Study log (last 14 days)"), h("table", { class: "tbl" }, h("tr", {}, h("th", {}, "Day"), h("th", {}, "Focus min"), h("th", {}, "Questions"), h("th", {}, "Correct"), h("th", {}, "Topics touched")), days.map(([d, s]) => h("tr", {}, h("td", {}, d), h("td", {}, s.minutes), h("td", {}, s.q), h("td", {}, s.correct), h("td", {}, s.topics.map(t => TOPIC_BY_ID[t] ? TOPIC_BY_ID[t].id : t).join(", ")))))),
      h("div", { class: "card" }, h("h3", {}, `Flagged questions (${Object.keys(S.flags).length})`), h("p", { class: "muted" }, "Questions you flagged during practice. Copy this list into the chat and ask for an audit of exactly these ids."),
        Object.keys(S.flags).length ? h("ul", { class: "qlist" }, Object.entries(S.flags).map(([id, f]) => h("li", {}, h("span", { class: "chip" }, id), ` ${f.at}${f.note ? " · " + f.note : ""} `, h("button", { class: "btn small ghost", onclick: () => { delete S.flags[id]; save(); route(); } }, "unflag")))) : h("p", { class: "muted" }, "None."),
        Object.keys(S.flags).length ? h("button", { class: "btn small", onclick: () => download("flagged-questions.txt", Object.entries(S.flags).map(([id, f]) => `${id}\t${f.at}\t${f.note}`).join("\n")) }, "Copy / export list") : null),
      h("div", { class: "card" }, h("h3", {}, "Content packs loaded"), h("p", { class: "muted" }, `${Object.keys(CONTENT).length} of ${TOPICS.length} topics have packs: ${Object.keys(CONTENT).join(", ")}`)),
      h("div", { class: "card" }, h("h3", {}, "Recent events"), h("ul", { class: "qlist dim" }, S.log.slice(0, 20).map(e => h("li", {}, `${e.at.slice(0, 16).replace("T", " ")} · ${e.type} · ${typeof e.detail === "string" ? e.detail : JSON.stringify(e.detail)}`)))));
  };

  function download(name, text) {
    try { const a = h("a", { href: URL.createObjectURL(new Blob([text], { type: "text/plain" })), download: name }); document.body.append(a); a.click(); a.remove(); } catch (e) { }
    const ta = h("textarea", { rows: 8, readonly: "" }, text);
    const box = h("div", { class: "card exportbox" }, h("h3", {}, name), h("p", { class: "muted" }, "If the download didn't start (some viewers block it), copy this text and save it as the file."), ta,
      h("div", { class: "row" }, h("button", { class: "btn small", onclick: () => { ta.select(); try { navigator.clipboard.writeText(text).then(() => toast("Copied", "ok"), () => document.execCommand("copy")); } catch (e) { document.execCommand("copy"); } } }, "Copy"), h("button", { class: "btn small ghost", onclick: () => box.remove() }, "Close")));
    app.prepend(box);
  }

  // ---------- router ----------
  function route() {
    const parts = (location.hash || "#home").slice(1).split("-").filter(Boolean);
    const [v, a, b] = parts;
    let el;
    try {
      if (!v || v === "home") el = views.dashboard();
      else if (v === "topic") el = views.topic(a);
      else if (v === "practice") el = views.practice(a, b);
      else if (v === "notes") el = views.notes(a);
      else if (v === "errors") el = views.errors(a);
      else if (v === "drill") el = views.drill(a);
      else if (v === "review") el = views.review(a);
      else if (v === "flashcards") el = views.flashcards(a);
      else if (v === "mindmaps") el = views.mindmaps(a);
      else if (v === "setup") el = views.settings();
      else if (views[v]) el = views[v](a, b);
      else el = h("p", {}, "Not found.");
    } catch (e) { console.error(e); el = h("p", { class: "warn" }, "Something broke rendering this view: " + e.message); }
    app.innerHTML = ""; app.append(el); window.scrollTo(0, 0); renderShell();
  }
  window.addEventListener("hashchange", route);
  $("#pomo-btn").addEventListener("click", pomoToggle);
  $("#pomo-reset").addEventListener("click", pomoReset);
  window.GATEQ = { state: () => S, topics: TOPICS, content: CONTENT, check: checkAnswer };   // for console / tests
  route();
})();

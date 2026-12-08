// Schema validation of syllabus + packs, loaded exactly as the browser would.
const vm = require("vm"), fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
const ctx = { window: {} }; ctx.window.window = ctx.window;
for (const f of ["data/syllabus.js", ...fs.readdirSync(root + "/data/content").map(x => "data/content/" + x)]) vm.runInNewContext(fs.readFileSync(root + "/" + f, "utf8"), ctx, { filename: f });
const SYL = ctx.window.GATE_SYLLABUS, C = ctx.window.GATE_CONTENT;
const probs = []; const ids = new Set(); const tids = new Set();
SYL.sections.forEach(s => s.topics.forEach(t => { if (tids.has(t.id)) probs.push("dup topic " + t.id); tids.add(t.id); }));
for (const [tid, c] of Object.entries(C)) {
  if (!tids.has(tid)) probs.push("pack for unknown topic " + tid);
  if (c.id !== tid) probs.push("pack id mismatch " + tid);
  for (const k of ["title", "mindmap", "notes", "summary", "examples", "videos", "flashcards", "questions", "surveyQuestions"]) if (!c[k]) probs.push(`${tid} missing ${k}`);
  const perLevel = {};
  c.questions.forEach(q => {
    if (ids.has(q.id)) probs.push("dup qid " + q.id); ids.add(q.id);
    if (!q.id.startsWith(tid + "-L" + q.level + "-")) probs.push("id/level mismatch " + q.id);
    perLevel[q.level] = (perLevel[q.level] || 0) + 1;
    if (!["mcq", "msq", "nat"].includes(q.type)) probs.push("bad type " + q.id);
    if (![1, 2].includes(q.marks)) probs.push("bad marks " + q.id);
    if (!q.why || q.why.length < 15) probs.push("thin explanation " + q.id);
    if (q.why && (/\b(first|second|third|fourth|last) (option|choice)\b|\boption [A-D]\b/i.test(q.why) || /(^|[^A-Za-z])\([a-d]\) (is|holds|says|fails|and)\b/.test(q.why))) probs.push("explanation refers to an option position (engine shuffles options) " + q.id);
    if (q.type === "mcq") { if (!Array.isArray(q.options) || q.options.length !== 4) probs.push("mcq needs 4 options " + q.id); if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4)) probs.push("bad mcq answer " + q.id); if (new Set(q.options).size !== q.options.length) probs.push("duplicate options " + q.id); }
    if (q.type === "msq") { if (!Array.isArray(q.answer) || !q.answer.length || q.answer.length >= q.options.length) probs.push("bad msq answer " + q.id); if (q.answer && q.answer.some(a => a < 0 || a >= q.options.length)) probs.push("msq index range " + q.id); }
    if (q.type === "nat") { if (typeof q.answer !== "number") probs.push("nat answer not number " + q.id); if (q.options) probs.push("nat has options " + q.id); }
  });
  [1, 2, 3, 4, 5].forEach(l => { const minQ = l === 1 ? 5 : 6; if (!perLevel[l] || perLevel[l] < minQ) probs.push(`${tid} level ${l} has ${perLevel[l] || 0} questions (<${minQ})`); });
  if (c.flashcards.length < 10) probs.push(tid + " fewer than 10 flashcards");
  c.flashcards.forEach((fc, i) => { if (!fc.f || !fc.b) probs.push(`${tid} flashcard ${i} incomplete`); });
  c.videos.forEach(v => { if (!/^https:\/\//.test(v.url)) probs.push(`${tid} bad video url ${v.url}`); });
  (function walk(n, d) { if (!n.label) probs.push(tid + " mindmap node without label"); (n.children || []).forEach(k => walk(k, d + 1)); })(c.mindmap, 0);
}
const nq = Object.values(C).reduce((a, c) => a + c.questions.length, 0), nf = Object.values(C).reduce((a, c) => a + c.flashcards.length, 0);
console.log(`topics in route: ${tids.size} · packs: ${Object.keys(C).length} · questions: ${nq} · flashcards: ${nf}`);
console.log(probs.length ? "PROBLEMS:\n" + probs.join("\n") : "Data checks passed");
process.exit(probs.length ? 1 : 0);

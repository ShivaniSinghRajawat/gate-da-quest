/* GATE DA Quest — cozy forest theme (sunlit greens, sticker cards, pixel landscapes) */
@import url("https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:ital,wght@0,400;0,600;0,700;1,400&family=VT323&display=swap");
:root {
  --bg: #eef3e4; --bg2: #e2ebd6; --card: #fbfdf6; --line: #2f4a2e; --line2: #c5d4b8;
  --ink: #26352a; --muted: #6c7f66; --accent: #a7cf7f; --accent2: #3f7a45; --amber: #f3d27a; --sun: #ffe9a8;
  --ok: #5f9e63; --bad: #d9796a; --blue: #6fa3c6; --purple: #a692c8; --pink: #f2b7c6;
  --radius: 18px; --font: "Nunito", "Segoe UI", system-ui, -apple-system, Roboto, sans-serif;
  --display: "Fredoka", "Varela Round", "Nunito", system-ui, sans-serif; --pixel: "VT323", "Courier New", monospace;
  --shadow: 4px 4px 0 var(--line);
}
* { box-sizing: border-box; }
html, body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.55 var(--font); }
body { background-image: radial-gradient(rgba(47,74,46,.07) 1px, transparent 1px); background-size: 14px 14px; }
a { color: var(--accent2); text-decoration: none; }
a:hover { text-decoration: underline; }
h1, h2, h3, h4 { font-family: var(--display); font-weight: 700; letter-spacing: .01em; margin: .6em 0 .3em; color: var(--line); }
h1 { font-size: 2.3rem; line-height: 1.1; } h2 { font-size: 1.5rem; } h3 { font-size: 1.2rem; }
.muted { color: var(--muted); }
.ok { color: var(--ok); } .bad { color: var(--bad); } .warn { color: var(--accent2); }
.hidden { display: none !important; }
::selection { background: var(--amber); }

/* ---- header with string lights ---- */
header#top { position: sticky; top: 0; z-index: 10; display: flex; align-items: center; gap: 18px; padding: 12px 20px; background: rgba(238,243,228,.94); backdrop-filter: blur(8px); border-bottom: 3px solid var(--line); flex-wrap: wrap; }
header#top::after { content: ""; position: absolute; left: 0; right: 0; bottom: -40px; height: 40px; pointer-events: none; background: url("{{lights}}") repeat-x top left / 120px 40px; animation: twinkle 2.6s ease-in-out infinite; }
@keyframes twinkle { 0%, 100% { filter: brightness(1) drop-shadow(0 0 2px rgba(255,233,168,.4)); } 50% { filter: brightness(1.08) drop-shadow(0 0 6px rgba(255,233,168,.9)); } }
.brand { font-family: var(--display); font-weight: 700; font-size: 1.4rem; color: var(--line); letter-spacing: .01em; display: flex; align-items: center; gap: 8px; }
.brand::before { content: ""; width: 28px; height: 28px; background: url("{{cup}}") no-repeat center / contain; image-rendering: pixelated; }
.brand span { color: var(--accent2); }
.brand::before { background-image: url("{{sprout}}"); }
#nav { display: flex; gap: 4px; flex-wrap: wrap; flex: 1; }
#nav a { padding: 6px 12px; border-radius: 999px; color: var(--muted); font-size: .92rem; font-weight: 600; border: 2px solid transparent; }
#nav a.active, #nav a:hover { background: var(--card); color: var(--line); border-color: var(--line); text-decoration: none; box-shadow: 2px 2px 0 var(--line); }
.hud { display: flex; align-items: center; gap: 12px; font-size: .95rem; font-weight: 700; }
#xp { font-family: var(--pixel); font-size: 1.25rem; color: var(--accent2); }
#pomo { display: flex; align-items: center; gap: 6px; padding: 4px 10px; border: 2px solid var(--line); border-radius: 12px; background: var(--card); box-shadow: 2px 2px 0 var(--line); }
#pomo.running { background: var(--sun); }
#pomo b { font-family: var(--pixel); font-size: 1.35rem; font-variant-numeric: tabular-nums; line-height: 1; }
#pomo-mode { color: var(--muted); font-size: .75rem; text-transform: uppercase; letter-spacing: .06em; }
.mini { background: var(--accent); color: var(--line); border: 2px solid var(--line); border-radius: 8px; padding: 2px 8px; cursor: pointer; font-weight: 700; font-family: inherit; }
.mini.ghost { background: transparent; border-color: transparent; color: var(--muted); }

body { min-height: 100vh; display: flex; flex-direction: column; }
main#app { max-width: 980px; width: 100%; margin: 0 auto; padding: 54px 20px 40px; flex: 1; }
.view > h1:first-child { margin-top: 0; }
.card, .stat, .cd, .qcard, .box, .fcard, details.section { background: var(--card); border: 3px solid var(--line); border-radius: var(--radius); box-shadow: var(--shadow); }
.card { padding: 18px; margin: 14px 0; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin: 18px 0; }
@media (max-width: 760px) { .grid2, .grid4 { grid-template-columns: 1fr 1fr; } }
.stat { padding: 14px; display: flex; flex-direction: column; }
.stat .label { color: var(--muted); font-size: .78rem; text-transform: uppercase; letter-spacing: .08em; font-weight: 700; }
.stat b { font-family: var(--pixel); font-size: 2rem; line-height: 1; margin: 6px 0 2px; color: var(--line); }
.stat .sub { color: var(--muted); font-size: .85rem; }
.stat.ok b { color: var(--ok); } .stat.bad b { color: var(--bad); }

/* ---- pixel landscape banners ---- */
.banner { height: 128px; border: 3px solid var(--line); border-radius: var(--radius); box-shadow: var(--shadow); background: #cfe6ee url("{{b_home}}") repeat-x center / auto 100%; image-rendering: pixelated; margin: 4px 0 18px; }
.banner[data-sec="s1"] { background-image: url("{{b_s1}}"); } .banner[data-sec="s2"] { background-image: url("{{b_s2}}"); } .banner[data-sec="s3"] { background-image: url("{{b_s3}}"); } .banner[data-sec="s4"] { background-image: url("{{b_s4}}"); }
.banner[data-sec="s5"] { background-image: url("{{b_s5}}"); } .banner[data-sec="s6"] { background-image: url("{{b_s6}}"); } .banner[data-sec="s7"] { background-image: url("{{b_s7}}"); } .banner[data-sec="s8"] { background-image: url("{{b_s8}}"); }
@media (max-width: 640px) { .banner { height: 96px; } }

/* ---- hero ---- */
.hero { display: flex; justify-content: space-between; align-items: flex-start; gap: 20px; flex-wrap: wrap; position: relative; padding-left: 76px; min-height: 90px; }
.hero::before { content: ""; position: absolute; left: 0; top: 6px; width: 64px; height: 64px; background: url("{{cup}}") no-repeat center / contain; image-rendering: pixelated; }
.hero::after { content: ""; position: absolute; left: 0; top: 6px; width: 64px; height: 64px; background: url("{{steam}}") no-repeat center / contain; image-rendering: pixelated; animation: steam 2.6s ease-in-out infinite; opacity: .8; }
@keyframes steam { 0% { transform: translateY(4px); opacity: 0; } 30% { opacity: .9; } 100% { transform: translateY(-10px); opacity: 0; } }
.hero h1 { margin-bottom: .1em; }
.countdown { display: flex; gap: 12px; }
.cd { padding: 10px 16px; text-align: center; min-width: 150px; }
.cd b { display: block; font-family: var(--pixel); font-size: 2.6rem; color: var(--accent2); line-height: 1; }
.cd span { color: var(--muted); font-size: .8rem; }
.plan { padding-left: 0; list-style: none; counter-reset: plan; }
.plan li { margin: 8px 0; counter-increment: plan; display: flex; gap: 12px; align-items: flex-start; }
.plan li::before { content: counter(plan); font-family: var(--display); font-weight: 700; width: 30px; height: 30px; border: 2px solid var(--line); border-radius: 50%; background: var(--amber); display: grid; place-items: center; flex: none; box-shadow: 2px 2px 0 var(--line); }
.plan a { display: flex; flex-direction: column; color: var(--ink); }
.plan a b { color: var(--line); font-family: var(--display); font-size: 1.05rem; }
.plan a span { color: var(--muted); font-size: .9rem; }
.badges { list-style: none; padding: 0; margin: 0; }
.badges li { padding: 4px 0; border-bottom: 1px dashed var(--line2); }
.methods { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
@media (max-width: 760px) { .methods { grid-template-columns: 1fr; } }
.method { background: var(--card); border: 2px dashed var(--line2); border-radius: 12px; padding: 8px 12px; font-size: .88rem; display: flex; flex-direction: column; }
.method b { color: var(--accent2); font-family: var(--display); }

.chip { display: inline-block; padding: 2px 10px; border-radius: 999px; background: color-mix(in srgb, var(--c, var(--accent)) 35%, var(--card)); color: var(--line); border: 2px solid color-mix(in srgb, var(--c, var(--accent)) 70%, var(--line)); font-size: .75rem; font-weight: 700; letter-spacing: .03em; }
.chip.red { --c: var(--bad); }

.btn { display: inline-block; background: var(--accent); color: var(--line); border: 2px solid var(--line); border-radius: 12px; padding: 9px 16px; font-weight: 700; cursor: pointer; font-size: .95rem; font-family: var(--display); box-shadow: 3px 3px 0 var(--line); transition: transform .08s, box-shadow .08s; }
.btn:hover { text-decoration: none; filter: brightness(1.04); }
.btn:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--line); }
.btn.small { padding: 5px 12px; font-size: .85rem; box-shadow: 2px 2px 0 var(--line); }
.btn.ghost { background: var(--card); color: var(--line); }
.btn.ok { background: var(--ok); } .btn.bad { background: var(--bad); color: var(--card); }
.btn.bad.ghost { background: var(--card); color: var(--bad); border-color: var(--bad); box-shadow: 3px 3px 0 var(--bad); }
.btn:disabled { opacity: .6; cursor: default; transform: none; }
.row { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 10px; }

/* ---- route ---- */
details.section { padding: 10px 14px; margin: 14px 0; border-left-width: 3px; position: relative; }
details.section summary { cursor: pointer; display: flex; gap: 10px; align-items: center; flex-wrap: wrap; list-style: none; font-size: 1.02rem; }
details.section summary::-webkit-details-marker { display: none; }
details.section summary::before { content: ""; width: 30px; height: 30px; flex: none; image-rendering: pixelated; background: var(--c, var(--accent)) url("{{s1}}") no-repeat center / 22px 22px; border: 2px solid var(--line); border-radius: 9px; box-shadow: 2px 2px 0 var(--line); }
details.section[data-sec="s2"] summary::before { background-image: url("{{s2}}"); }
details.section[data-sec="s3"] summary::before { background-image: url("{{s3}}"); }
details.section[data-sec="s4"] summary::before { background-image: url("{{s4}}"); }
details.section[data-sec="s5"] summary::before { background-image: url("{{s5}}"); }
details.section[data-sec="s6"] summary::before { background-image: url("{{s6}}"); }
details.section[data-sec="s7"] summary::before { background-image: url("{{s7}}"); }
details.section[data-sec="s8"] summary::before { background-image: url("{{s8}}"); }
details.section:not([data-sec]) summary::before { background-image: url("{{sprout}}"); }
details.section summary b { font-family: var(--display); font-size: 1.1rem; }
details.section[open] summary { border-bottom: 2px dashed var(--line2); padding-bottom: 8px; margin-bottom: 4px; }
.trow { display: grid; grid-template-columns: 30px 1fr auto auto; gap: 10px; align-items: center; padding: 8px 4px; border-top: 1px dashed var(--line2); }
.trow:first-of-type { border-top: 0; }
.trow.locked { opacity: .6; }
.trow.current { background: color-mix(in srgb, var(--amber) 45%, var(--card)); border-radius: 12px; outline: 2px dashed var(--accent2); outline-offset: -2px; }
.trow .status { font-size: 0; width: 26px; height: 26px; image-rendering: pixelated; background: url("{{lock}}") no-repeat center / contain; }
.trow.open .status { background-image: url("{{sprout}}"); }
.trow.cleared .status { background-image: url("{{star}}"); }
.trow .tname { display: flex; flex-direction: column; }
.trow .tname b { font-weight: 700; }
.dots { display: flex; gap: 4px; }
.dot { width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--line2); display: inline-flex; align-items: center; justify-content: center; font-size: .72rem; font-weight: 700; color: var(--muted); background: var(--card); }
.dot.tried { border-color: var(--accent2); color: var(--accent2); background: var(--amber); }
.dot.pass { background: var(--ok); border-color: var(--line); color: var(--card); }

/* ---- learn ---- */
.why { font-style: italic; color: var(--muted); border-left: 4px solid var(--accent); padding-left: 12px; }
.stepper { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
.st { padding: 4px 12px; border-radius: 999px; border: 2px solid var(--line2); font-size: .8rem; color: var(--muted); font-weight: 700; background: var(--card); }
.st.done { border-color: var(--ok); color: var(--ok); }
.st.cur { background: var(--amber); color: var(--line); border-color: var(--line); box-shadow: 2px 2px 0 var(--line); }
textarea, input[type=text], input[type=date], input[type=number] { width: 100%; background: var(--card); color: var(--ink); border: 2px solid var(--line); border-radius: 12px; padding: 10px 12px; font: inherit; box-shadow: inset 2px 2px 0 rgba(47,74,46,.08); }
textarea:focus, input:focus { outline: 3px solid var(--amber); outline-offset: 1px; }
textarea { resize: vertical; margin: 8px 0; }
.sq li { margin: 6px 0; }
.summary { background: color-mix(in srgb, var(--ok) 15%, var(--card)); border: 2px solid var(--ok); padding: 10px 12px; border-radius: 12px; }
.teach { white-space: pre-wrap; background: var(--bg2); padding: 10px; border-radius: 12px; max-height: 220px; overflow: auto; font-size: .92rem; border: 2px dashed var(--line2); }

/* mind map: horizontal tree */
.mm { display: flex; align-items: flex-start; gap: 14px; margin: 4px 0; position: relative; }
.mm-label { display: inline-block; padding: 6px 12px; border-radius: 999px; background: var(--card); border: 2px solid var(--line2); white-space: nowrap; font-size: .9rem; }
.mm.d0 > .mm-label { background: var(--accent); color: var(--line); font-weight: 700; font-family: var(--display); font-size: 1.05rem; border-color: var(--line); box-shadow: 2px 2px 0 var(--line); }
.mm.d1 > .mm-label { border-color: var(--accent2); color: var(--accent2); font-weight: 700; }
.mm.d2 > .mm-label { white-space: normal; }
.mm-kids { display: flex; flex-direction: column; gap: 4px; border-left: 3px dotted var(--line2); padding-left: 14px; }
@media (max-width: 760px) { .mm { flex-direction: column; gap: 4px; } .mm-kids { margin-left: 10px; } .mm-label { white-space: normal; } }

/* Cornell notes */
.cornell { display: grid; grid-template-columns: 160px 1fr; border: 2px solid var(--line); border-radius: 14px; margin: 12px 0; overflow: hidden; background: var(--card); }
.cornell .cue { background: var(--bg2); padding: 12px; font-family: var(--display); font-weight: 600; color: var(--accent2); border-right: 2px solid var(--line); }
.cornell .body { padding: 8px 14px; }
.cornell.sum .cue { color: var(--ok); }
.n { margin: 8px 0; padding-left: 10px; border-left: 4px solid var(--line2); }
.n .tag { font-size: .7rem; text-transform: uppercase; letter-spacing: .08em; font-weight: 800; margin-right: 4px; }
.n.def { border-color: var(--blue); } .n.def .tag { color: var(--blue); }
.n.formula { border-color: var(--accent2); } .n.formula .tag { color: var(--accent2); }
.n.example { border-color: var(--ok); } .n.example .tag { color: var(--ok); }
.n.trap { border-color: var(--bad); } .n.trap .tag { color: var(--bad); }
@media (max-width: 640px) { .cornell { grid-template-columns: 1fr; } .cornell .cue { border-right: 0; border-bottom: 2px solid var(--line); } }
details.ex { background: var(--bg2); border: 2px dashed var(--line2); border-radius: 12px; padding: 8px 12px; margin: 8px 0; }
details.ex summary { cursor: pointer; color: var(--accent2); font-weight: 700; }
.videos li { margin: 6px 0; }

.levels { display: grid; gap: 10px; }
.level { display: grid; grid-template-columns: 1fr auto; grid-template-areas: "a c" "b c" "d c"; gap: 2px 12px; align-items: center; padding: 10px 14px; border: 2px solid var(--line2); border-radius: 14px; background: var(--card); }
.level > b { grid-area: a; font-family: var(--display); font-size: 1.05rem; } .level > .muted:nth-of-type(1) { grid-area: b; } .level > .muted:nth-of-type(2) { grid-area: d; font-size: .85rem; } .level > .btn, .level > span:last-child { grid-area: c; }
.level.pass { border-color: var(--ok); background: color-mix(in srgb, var(--ok) 12%, var(--card)); } .level.locked { opacity: .55; } .level.open { border: 3px solid var(--line); box-shadow: var(--shadow); background: color-mix(in srgb, var(--amber) 35%, var(--card)); }
.challenge { border-style: dashed; }

/* ---- runner ---- */
.rhead { display: flex; justify-content: space-between; align-items: center; }
.timer { font-family: var(--pixel); font-size: 1.4rem; font-variant-numeric: tabular-nums; color: var(--accent2); font-weight: 400; }
.qcard { padding: 20px; }
.qcard.fromlog { border-color: var(--bad); box-shadow: 4px 4px 0 var(--bad); }
.qmeta { display: flex; gap: 8px; align-items: center; color: var(--muted); font-size: .85rem; flex-wrap: wrap; }
.qtext { font-size: 1.12rem; margin: 12px 0; white-space: pre-wrap; }
.opts { display: grid; gap: 10px; }
.opt { text-align: left; background: var(--card); color: var(--ink); border: 2px solid var(--line2); border-radius: 12px; padding: 10px 12px; cursor: pointer; font: inherit; display: flex; gap: 10px; align-items: flex-start; transition: transform .08s; }
.opt:not(:disabled):hover { border-color: var(--line); box-shadow: 2px 2px 0 var(--line); transform: translate(-1px, -1px); }
.opt .key { color: var(--line); font-weight: 800; min-width: 1.6em; height: 1.6em; border: 2px solid var(--line); border-radius: 8px; display: grid; place-items: center; font-size: .8rem; background: var(--bg2); flex: none; }
.opt.sel { border-color: var(--line); background: color-mix(in srgb, var(--amber) 55%, var(--card)); box-shadow: 2px 2px 0 var(--line); }
.opt.right { border-color: var(--ok); background: color-mix(in srgb, var(--ok) 22%, var(--card)); box-shadow: 2px 2px 0 var(--ok); }
.opt.wrong { border-color: var(--bad); background: color-mix(in srgb, var(--bad) 20%, var(--card)); animation: shake .3s; }
.opt:disabled { cursor: default; }
input.nat { max-width: 260px; font-size: 1.1rem; font-family: var(--pixel); font-size: 1.5rem; }
input.nat.right { border-color: var(--ok); } input.nat.wrong { border-color: var(--bad); }
.feedback { margin-top: 12px; padding: 12px 14px; border-radius: 12px; background: var(--bg2); border: 2px solid var(--line2); }
.feedback.ok { border-color: var(--ok); background: color-mix(in srgb, var(--ok) 14%, var(--card)); } .feedback.bad { border-color: var(--bad); background: color-mix(in srgb, var(--bad) 12%, var(--card)); }
@keyframes shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
.result { position: relative; overflow: hidden; }
.result.pass { border-color: var(--ok); box-shadow: 4px 4px 0 var(--ok); animation: pop .35s; }
.result.pass h2::after { content: ""; display: inline-block; width: 26px; height: 26px; margin-left: 8px; vertical-align: -5px; background: url("{{star}}") no-repeat center / contain; image-rendering: pixelated; animation: spin-in .6s; }
.result.fail { border-color: var(--bad); box-shadow: 4px 4px 0 var(--bad); }
@keyframes pop { 0% { transform: scale(.96); } 60% { transform: scale(1.02); } 100% { transform: none; } }
@keyframes spin-in { from { transform: rotate(-120deg) scale(0); } to { transform: none; } }
.qlist { padding-left: 1.2em; } .qlist li { margin: 6px 0; } .qlist.dim { color: var(--muted); font-size: .9rem; }

/* ---- flashcards ---- */
.boxes { display: flex; gap: 10px; margin: 12px 0; flex-wrap: wrap; }
.box { padding: 8px 14px; text-align: center; box-shadow: 2px 2px 0 var(--line); border-width: 2px; border-radius: 12px; }
.box b { display: block; font-family: var(--pixel); font-size: 1.6rem; line-height: 1; color: var(--accent2); } .box span { color: var(--muted); font-size: .8rem; }
.fcard { position: relative; min-height: 190px; padding: 26px; cursor: pointer; display: grid; place-items: center; text-align: center; font-size: 1.15rem; margin: 12px 0; background: var(--card) url("{{heart}}") no-repeat right 14px bottom 12px / 20px 20px; image-rendering: pixelated; transition: transform .12s; }
.fcard:hover { transform: rotate(-.6deg); }
.fcard .back { display: none; color: var(--accent2); font-weight: 700; }
.fcard.flipped { background-color: color-mix(in srgb, var(--amber) 40%, var(--card)); }
.fcard.flipped .front { display: none; } .fcard.flipped .back { display: block; }

.tbl { width: 100%; border-collapse: collapse; font-size: .9rem; }
.tbl th, .tbl td { text-align: left; padding: 6px 8px; border-bottom: 1px dashed var(--line2); }
.tbl th { font-family: var(--display); color: var(--line); }
.field { display: block; margin: 8px 0; color: var(--muted); font-size: .9rem; font-weight: 700; }
.field input { margin-top: 4px; }

#toasts { position: fixed; bottom: 16px; right: 16px; display: flex; flex-direction: column; gap: 8px; z-index: 20; }
.toast { background: var(--card); border: 2px solid var(--line); border-left: 6px solid var(--accent); padding: 8px 14px; border-radius: 12px; box-shadow: 3px 3px 0 var(--line); opacity: 0; transform: translateY(8px); transition: .25s; font-size: .9rem; font-weight: 700; }
.toast.show { opacity: 1; transform: none; }
.toast.ok { border-left-color: var(--ok); } .toast.bad { border-left-color: var(--bad); }

.exportbox { border-color: var(--accent2); }

.dict { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.dict-lang { background: var(--card); color: var(--ink); border: 2px solid var(--line); border-radius: 10px; padding: 5px 8px; font: inherit; font-size: .85rem; }
.btn.live { border-color: var(--bad); color: var(--bad); animation: pulse 1.2s infinite; }
@keyframes pulse { 0%,100% { box-shadow: 3px 3px 0 var(--bad), 0 0 0 0 rgba(224,122,106,.5); } 50% { box-shadow: 3px 3px 0 var(--bad), 0 0 0 6px rgba(224,122,106,0); } }
.wc { margin-left: auto; font-variant-numeric: tabular-nums; font-family: var(--pixel); font-size: 1.2rem; } .wc.ok { color: var(--ok); }
.btn.flag { margin-top: 8px; }

/* ---- cozy footer shelf ---- */
footer.shelf { max-width: 980px; width: 100%; margin: 10px auto 26px; padding: 0 20px; }
footer.shelf .row2 { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; border-bottom: 5px solid var(--line); padding: 0 10px; border-radius: 0 0 4px 4px; box-shadow: 0 4px 0 -1px var(--line2); }
footer.shelf .deco { display: flex; align-items: flex-end; gap: 10px; }
footer.shelf i { display: block; image-rendering: pixelated; background: no-repeat center bottom / contain; margin-bottom: -1px; }
footer.shelf .plant { width: 56px; height: 56px; background-image: url("{{plant}}"); }
footer.shelf .cat { width: 72px; height: 54px; background-image: url("{{cat}}"); animation: breathe 3s ease-in-out infinite; transform-origin: bottom; }
footer.shelf .cup { width: 40px; height: 40px; background-image: url("{{cup}}"); }
footer.shelf .sprout { width: 36px; height: 36px; background-image: url("{{sprout}}"); }
@keyframes breathe { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(1.04); } }
footer.shelf small { color: var(--muted); font-size: .8rem; white-space: nowrap; margin-bottom: 6px; }
@media (max-width: 640px) { .hero { padding-left: 0; } .hero::before, .hero::after { display: none; }  }
@media (prefers-reduced-motion: reduce) { .lights i, .hero::after, footer.shelf .cat, .result.pass, .result.pass h2::after { animation: none; } }

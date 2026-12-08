"""End-to-end run of the game in headless Chrome: learn stepper → all 5 levels → topic cleared → next unlocked,
plus error-log, review scheduling and flashcard flows. Takes screenshots along the way."""
import json, re, sys, threading, http.server, socketserver, os
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
PORT = 8791
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a): pass
socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.TCPServer(("127.0.0.1", PORT), Q); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{PORT}/index.html"
SHOTS = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "docs", "e2e-shots")); os.makedirs(SHOTS, exist_ok=True)
errors = []

def answer_all(page, correct=True, wrong_first=0):
    """Answer every question in the current runner. wrong_first: deliberately miss the first n."""
    n = 0
    while True:
        if page.locator(".result").count(): break
        qid = None
        # find question by matching text to content
        qid = page.locator(".qcard").get_attribute("data-qid")
        q = page.evaluate("""(id)=>{const all=Object.values(GATEQ.content).flatMap(c=>c.questions);const q=all.find(x=>x.id===id);return q?{id:q.id,type:q.type,answer:q.answer,n:(q.options||[]).length}:null}""", qid)
        assert q, "question not found: " + str(qid)
        miss = n < wrong_first or not correct
        if q["type"] == "nat":
            page.fill("input.nat", str(q["answer"] + 1000) if miss else str(q["answer"]))
        elif q["type"] == "mcq":
            idx = (q["answer"] + 1) % q["n"] if miss else q["answer"]
            page.locator(f'.opt[data-orig="{idx}"]').click()
        else:
            idxs = [i for i in range(q["n"]) if i not in q["answer"]][:1] if miss else q["answer"]
            for i in idxs: page.locator(f'.opt[data-orig="{i}"]').click()
        page.locator(".qcard .btn", has_text="Submit").click()
        if n == 0 and wrong_first: page.once("dialog", lambda d: d.accept("key looks off")); page.click(".btn.flag"); assert "Flagged" in page.locator(".btn.flag").inner_text()
        fb = page.locator(".feedback").inner_text()
        if miss: assert fb.startswith("Not quite"), fb
        else: assert fb.startswith("Correct"), (q["id"], fb)
        page.locator(".qcard .btn").first.click()
        n += 1
    return n

with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    pg = b.new_page(viewport={"width": 1200, "height": 900})
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    pg.goto(URL); pg.wait_for_selector(".hero")
    pg.screenshot(path=f"{SHOTS}/01-dashboard.png", full_page=True)
    assert "46" in pg.locator(".stat").first.inner_text()
    pg.goto(URL + "#route"); pg.wait_for_selector(".trow"); pg.screenshot(path=f"{SHOTS}/02-route.png", full_page=True)
    assert pg.locator(".trow.locked").count() == 45 and pg.locator(".trow.open").count() == 1

    # --- learn stepper for s1t01 ---
    pg.goto(URL + "#topic-s1t01"); pg.wait_for_selector(".stepper")
    pg.screenshot(path=f"{SHOTS}/03-learn-survey.png", full_page=True)
    assert pg.locator(".mm").count() > 10
    pg.click("text=Done, next step"); pg.wait_for_selector(".sq"); pg.click("text=Done, next step")
    pg.wait_for_selector(".cornell"); pg.screenshot(path=f"{SHOTS}/04-learn-notes.png", full_page=True)
    assert pg.locator(".n.trap").count() >= 3 and pg.locator("details.ex").count() == 3
    pg.click("text=I've read it all"); pg.wait_for_selector("textarea")
    assert pg.locator(".dict .btn").count() == 1, "mic button missing on blurt"
    pg.click(".dict .btn"); pg.wait_for_timeout(600); assert pg.locator(".dict-status").inner_text() != "", "no status after mic click"
    if pg.locator(".btn.live").count(): pg.click(".dict .btn")
    pg.fill("textarea", "short"); assert "1 / 60" in pg.locator(".wc").inner_text()
    pg.click("text=Reveal summary"); assert pg.locator(".summary").is_visible() is False
    pg.fill("textarea", " ".join(["word"] * 65)); pg.click("text=Reveal summary"); pg.wait_for_selector(".summary:visible")
    pg.click("text=Compared. Next step"); pg.wait_for_selector(".fcard")
    pg.screenshot(path=f"{SHOTS}/05-flashcards.png", full_page=True)
    cards = 0
    while pg.locator(".fcard").count():
        pg.click(".fcard"); assert pg.locator(".fcard.flipped").count() == 1
        pg.click("text=Good"); cards += 1
    assert cards == 16, cards
    pg.click("text=Continue"); pg.wait_for_selector("textarea")
    assert pg.locator(".dict .btn").count() == 1, "mic button missing on teach-back"
    pg.fill("textarea", " ".join(["teach"] * 85)); assert pg.locator(".wc.ok").count() == 1
    pg.click("text=Submit and unlock practice")
    pg.wait_for_selector(".levels"); pg.screenshot(path=f"{SHOTS}/06-practice-hub.png", full_page=True)
    assert pg.locator(".level.open").count() == 1 and pg.locator(".level.locked").count() == 4

    # --- Level 1: miss 2 of 6 first (fail at 67%), then pass ---
    pg.goto(URL + "#practice-s1t01-1"); pg.wait_for_selector(".qcard")
    pg.screenshot(path=f"{SHOTS}/07-question.png", full_page=True)
    n = answer_all(pg, wrong_first=2); assert n == 6
    assert "Not yet" in pg.locator(".result h2").inner_text()
    pg.screenshot(path=f"{SHOTS}/08-fail.png", full_page=True)
    st = pg.evaluate("GATEQ.state()"); assert len([e for e in st["errors"].values() if e["status"] == "error"]) == 2
    pg.goto(URL + "#errors"); pg.wait_for_selector(".qlist"); assert "2" in pg.locator("h3").first.inner_text()
    pg.goto(URL + "#practice-s1t01-1"); pg.wait_for_selector(".qcard"); answer_all(pg)
    assert "Passed" in pg.locator(".result h2").inner_text()
    # --- Levels 2-5 ---
    for L in (2, 3, 4, 5):
        pg.goto(URL + f"#practice-s1t01-{L}"); pg.wait_for_selector(".qcard")
        if L == 2: assert pg.locator(".chip.red").count() >= 1, "error-log question should be injected first"
        if L == 5: assert "⏱" in pg.locator(".timer").inner_text()
        answer_all(pg); assert "Passed" in pg.locator(".result h2").inner_text(), L
    pg.screenshot(path=f"{SHOTS}/09-boss-cleared.png", full_page=True)
    st = pg.evaluate("GATEQ.state()")
    assert st["topics"]["s1t01"]["cleared"] and st["topics"]["s1t01"]["srs"]["stage"] == 0
    assert "first" in st["badges"]
    pg.goto(URL + "#route"); pg.wait_for_selector(".trow")
    assert pg.locator(".trow.cleared").count() == 1 and pg.locator(".trow.open").count() == 1 and pg.locator(".trow.locked").count() == 44
    assert pg.locator(".trow.open").inner_text().find("axioms") > 0

    # --- error log: the two misses, answered right today once → streak 1, still in log ---
    st = pg.evaluate("GATEQ.state()")
    errs = [e for e in st["errors"].values() if e["status"] == "error"]; assert len(errs) == 2 and all(e["streak"] == 1 for e in errs), errs
    # simulate a different day for the second correct answer
    pg.evaluate("""()=>{const s=GATEQ.state();for(const e of Object.values(s.errors)){e.lastCorrect='2026-01-01';}localStorage.setItem('gateQuest.v1',JSON.stringify(s));}""")
    pg.goto(URL + "#drill-all"); pg.reload(); pg.wait_for_selector(".qcard"); answer_all(pg)
    st = pg.evaluate("GATEQ.state()")
    assert all(e["status"] == "cleared" for e in st["errors"].values()), st["errors"]
    pg.goto(URL + "#errors"); pg.wait_for_selector("h1"); pg.screenshot(path=f"{SHOTS}/10-errors-cleared.png", full_page=True)

    # --- review: make it due, pass it, stage advances ---
    pg.evaluate("""()=>{const s=GATEQ.state();s.topics.s1t01.srs.due='2026-01-01';localStorage.setItem('gateQuest.v1',JSON.stringify(s));}""")
    pg.goto(URL + "#reviews"); pg.reload(); pg.wait_for_selector("text=Review"); assert pg.locator("a.btn", has_text="Review").count() == 1
    pg.goto(URL + "#review-s1t01"); pg.wait_for_selector(".qcard"); answer_all(pg)
    st = pg.evaluate("GATEQ.state()"); assert st["topics"]["s1t01"]["srs"]["stage"] == 1
    # --- challenge test on s1t02 clears it without the learn phase ---
    pg.goto(URL + "#practice-s1t02-challenge"); pg.wait_for_selector(".qcard"); n = answer_all(pg); assert n == 14
    st = pg.evaluate("GATEQ.state()"); assert st["topics"]["s1t02"]["cleared"]
    # --- every remaining pack: challenge test clears it, then the Level 5 boss replay (covers all L3/L4/L5 questions in-engine) ---
    for tid in ["s1t03","s1t04","s1t05","s1t06","s1t07","s1t08","s1t09","s1t10","s2t01","s2t02","s2t03","s2t04","s2t05","s3t01","s3t02","s3t03","s4t01","s4t02","s4t03","s4t04","s4t05","s4t06","s5t01","s5t02","s5t03","s5t04","s5t05","s5t06","s6t01","s6t02","s6t03","s6t04","s6t05","s6t06","s6t07","s6t08","s7t01","s7t02","s7t03","s7t04","s7t05","s8t01","s8t02","s8t03"]:
        pg.goto(URL + f"#practice-{tid}-challenge"); pg.wait_for_selector(".qcard"); n = answer_all(pg); assert n in (12, 14, 16), (tid, n)
        st = pg.evaluate("GATEQ.state()"); assert st["topics"][tid]["cleared"], tid
        pg.goto(URL + f"#practice-{tid}-5"); pg.wait_for_selector(".qcard"); n = answer_all(pg); assert n in (7, 8, 9), (tid, n)
        assert "Passed" in pg.locator(".result h2").inner_text(), tid
    pg.goto(URL + "#route"); pg.wait_for_selector(".trow", state="attached")
    assert pg.locator(".trow.cleared").count() == 46 and pg.locator(".trow.open").count() == 0 and pg.locator(".trow.locked").count() == 0, "all 46 cleared"
    pg.goto(URL + "#home"); pg.wait_for_selector(".hero"); assert "Route complete" in pg.inner_text("#app")
    pg.screenshot(path=f"{SHOTS}/14-route-section1-done.png", full_page=True)
    # mind maps tab lists all ten packs
    pg.goto(URL + "#mindmaps"); pg.wait_for_selector("details.section"); assert pg.locator("details.section").count() == 46
    # --- mixed drill now available ---
    pg.goto(URL + "#mixed"); pg.wait_for_selector(".qcard"); n = answer_all(pg); assert n == 10
    # --- export/import round trip ---
    pg.goto(URL + "#setup"); pg.wait_for_selector(".tbl")
    pg.screenshot(path=f"{SHOTS}/11-settings.png", full_page=True)
    assert "Flagged questions (1)" in pg.inner_text("#app") and "key looks off" in pg.inner_text("#app")
    st2 = pg.evaluate("JSON.parse(localStorage.getItem('gateQuest.v1'))"); assert st2["xp"] > 500, st2["xp"]
    # mobile viewport sanity
    m = b.new_page(viewport={"width": 390, "height": 844}); m.goto(URL + "#topic-s1t01"); m.wait_for_selector(".stepper"); m.screenshot(path=f"{SHOTS}/12-mobile.png", full_page=True)
    b.close()
srv.shutdown()
print("errors:", errors if errors else "none")
print("E2E PASSED" if not errors else "E2E had console errors")
sys.exit(1 if errors else 0)

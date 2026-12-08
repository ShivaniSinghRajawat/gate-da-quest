"""Pixel landscape banners (96x32 tiles, seamless horizontally) in a Ghibli-green palette, one per section + home."""
import urllib.parse, json, math, random, os
HERE = os.path.dirname(os.path.abspath(__file__))

PAL = {"S": "#cfe6ee", "s": "#e4f0f3", "W": "#ffffff", "w": "#f4f8f2", "H": "#b7d7a0", "G": "#8fbf6a", "g": "#5f9e63", "D": "#3f7a45", "k": "#2f4a2e",
       "t": "#8b6a4b", "T": "#5e4632", "y": "#f3d27a", "Y": "#ffe9a8", "r": "#d9796a", "R": "#b4534a", "b": "#86b7d6", "B": "#4f7fa6", "e": "#d8d2c4", "E": "#a9a398",
       "p": "#f2b7c6", "c": "#efe2cf", "o": "#e59a55", "a": "#f0c777", "n": "#8c76b8"}
W, H = 96, 32

def canvas(): return [["S"] * W for _ in range(H)]
def put(c, x, y, ch):
    if 0 <= x < W and 0 <= y < H: c[y][x] = ch
def rect(c, x, y, w, h, ch):
    for yy in range(y, y + h):
        for xx in range(x, x + w): put(c, xx, yy, ch)
def sprite(c, x, y, rows):
    for dy, row in enumerate(rows):
        for dx, ch in enumerate(row):
            if ch != ".": put(c, x + dx, y + dy, ch)
def hill(c, base, amp, phase, ch, top_ch=None):
    """fill below a smooth seamless profile: y = base - amp*(sin)"""
    for x in range(W):
        yy = int(round(base - amp * (0.6 * math.sin(2 * math.pi * (x / W) + phase) + 0.4 * math.sin(4 * math.pi * (x / W) + phase * 1.7))))
        for y in range(yy, H): put(c, x, y, ch)
        if top_ch: put(c, x, yy, top_ch)
def cloud(c, x, y, w):
    rect(c, x, y, w, 2, "W"); rect(c, x + 1, y - 1, w - 2, 1, "W"); rect(c, x + w // 3, y - 2, max(2, w // 3), 1, "W")
def tree(c, x, y, big=False):
    if big:
        sprite(c, x, y, ["..gDg..", ".gDDDg.", "gDDDDDg", "gDDgDDg", ".gDDDg.", "...T...", "...T..."])
    else:
        sprite(c, x, y, [".gg.", "gDDg", "gDgg", ".TT."])
def bush(c, x, y): sprite(c, x, y, [".gg.", "gggg"])
def flowers(c, seed):
    rnd = random.Random(seed)
    for _ in range(14):
        x = rnd.randrange(W); y = rnd.randrange(24, 31)
        if c[y][x] in "Gg": put(c, x, y, rnd.choice("ypWa"))
def base_scene(seed, sky_y=1):
    c = canvas()
    rect(c, 0, 0, W, 6, "s")  # pale upper sky
    cloud(c, 8, 5, 9); cloud(c, 40, 3, 12); cloud(c, 72, 6, 8)
    hill(c, 19, 3, 0.6 + seed, "H")
    hill(c, 24, 3, 2.3 + seed, "G", "g")
    rect(c, 0, 30, W, 2, "g")
    return c

def fin(c): return ["".join(r) for r in c]

SCENES = {}
# home: cottage with smoke
c = base_scene(0); tree(c, 4, 15, True); tree(c, 80, 14, True); tree(c, 60, 20); bush(c, 30, 26)
sprite(c, 38, 13, ["....k....", "...kRk...", "..kRRRk..", ".kRRRRRk.", "kkkkkkkkk", ".kccccck.", ".kcbkbck.", ".kcckkck.", ".kkkkkkk."])
sprite(c, 44, 8, ["e..", ".e.", "e..", ".e."]); flowers(c, 1)
SCENES["home"] = fin(c)
# s1 probability: dice + coins floating
c = base_scene(1); tree(c, 70, 15, True); tree(c, 10, 20)
sprite(c, 36, 16, ["kkkkkkk", "kWWWWWk", "kWkWWWk", "kWWWkWk", "kWkWWWk", "kWWWWWk", "kkkkkkk"])
sprite(c, 46, 19, ["kkkkk", "kyyyk", "kyakk", "kyyyk", "kkkkk"]); sprite(c, 28, 9, [".kkk.", "kyyyk", "kyayk", "kyyyk", ".kkk."]); flowers(c, 2)
SCENES["s1"] = fin(c)
# s2 linear algebra: farm plots in a grid + fence
c = base_scene(2); tree(c, 84, 14, True)
for i, x in enumerate(range(20, 68, 8)):
    for yy in range(25, 30): rect(c, x, yy, 7, 1, ("D" if yy % 2 else "G") if i % 2 else ("g" if yy % 2 else "H"))
for x in range(20, 69, 8): rect(c, x - 1, 24, 1, 6, "T")
rect(c, 19, 24, 49, 1, "T")
sprite(c, 6, 20, ["T.T.T.T", "TTTTTTT", "T.T.T.T", "TTTTTTT"]); flowers(c, 3)
SCENES["s2"] = fin(c)
# s3 calculus: winding path over a hill + signpost
c = base_scene(3); tree(c, 76, 16, True); tree(c, 14, 19)
for x in range(0, W):
    yy = int(round(26 - 3 * math.sin(2 * math.pi * x / W * 2)))
    if x % 3 != 1: put(c, x, yy, "t")
sprite(c, 48, 14, ["kkkkkk", "kyyyyk", "kkkkkk", "..TT..", "..TT..", "..TT..", "..TT.."]); flowers(c, 4)
SCENES["s3"] = fin(c)
# s4 programming: laptop on a stump, cat beside
c = base_scene(4); tree(c, 6, 14, True); tree(c, 82, 18)
sprite(c, 40, 18, ["kkkkkkkkk", "kbbbbbbbk", "kbgbgbgbk", "kbbbbbbbk", "kkkkkkkkk", "EEEEEEEEE"])
sprite(c, 40, 24, ["TTTTTTTTT", ".TTTTTTT."])
sprite(c, 54, 22, ["k...k", "kooook", "koookk", "ooooo", "k.k.k"]); flowers(c, 5)
SCENES["s4"] = fin(c)
# s5 databases: red barn + silo (cylinder = database)
c = base_scene(5); tree(c, 84, 15, True)
sprite(c, 30, 12, ["...kkkk...", "..kRRRRk..", ".kRRRRRRk.", "kRRRRRRRRk", "kkkkkkkkkk", "kRRkccRRRk", "kRRkccRRRk", "kRRkkkRRRk", "kkkkkkkkkk"])
sprite(c, 44, 10, [".kkkk.", "keeeek", "kkkkkk", "keeeek", "kkkkkk", "keeeek", "kkkkkk", "keeeek", "kkkkkk", "keeeek", "kkkkkk"]); flowers(c, 6)
SCENES["s5"] = fin(c)
# s6 machine learning: friendly robot watering a plant
c = base_scene(6); tree(c, 8, 15, True); tree(c, 78, 20)
sprite(c, 40, 13, ["....kk....", "..kkkkkk..", ".kaaaaaak.", ".kakkaaakk", ".kakkaakak", ".kaaaaaak.", ".kakkkkak.", ".kaaaaaak.", "..kkkkkk..", ".kk.kk.kk.", "kaak..kaak", "kkkk..kkkk"])
sprite(c, 54, 20, ["..gg..", ".gDDg.", "..gg..", "...g..", ".kkkk.", ".kTTk.", ".kkkk."]); sprite(c, 52, 15, ["b.", ".b", "b."]); flowers(c, 7)
SCENES["s6"] = fin(c)
# s7 AI: lantern on a tree + chess-ish pawn stones
c = base_scene(7); tree(c, 20, 12, True); tree(c, 70, 17)
sprite(c, 24, 18, [".kk.", "kyyk", "kYYk", "kYYk", "kyyk", ".kk."]); sprite(c, 25, 24, ["Y", "y"])
sprite(c, 44, 20, ["..WW..", ".WWWW.", "..ee..", ".eeee.", "eEEEEe"]); sprite(c, 54, 18, ["..kk..", ".kkkk.", "..ee..", "..ee..", ".eEEe.", "eEEEEe"]); flowers(c, 8)
SCENES["s7"] = fin(c)
# s8 aptitude: signboard with speech bubbles, mailbox
c = base_scene(8); tree(c, 82, 14, True); tree(c, 4, 20)
sprite(c, 34, 12, ["kkkkkkkkkk", "kWWWWWWWWk", "kWkWkWkWWk", "kWWWWWWWWk", "kWkWkWWWWk", "kkkkkkkkkk", "..kWk.....", "..kk......"])
sprite(c, 56, 16, [".kkkk.", "kbbbbk", "kbbbbk", "kkkkkk", "..TT..", "..TT..", "..TT.."]); flowers(c, 9)
SCENES["s8"] = fin(c)

def svg(rows):
    rects = []
    for y, row in enumerate(rows):
        x = 0
        while x < W:
            ch = row[x]; x0 = x
            while x < W and row[x] == ch: x += 1
            rects.append(f'<rect x="{x0}" y="{y}" width="{x-x0}" height="1" fill="{PAL[ch]}"/>')
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" shape-rendering="crispEdges">' + "".join(rects) + "</svg>"
    return "data:image/svg+xml;utf8," + urllib.parse.quote(s, safe="/:=,-")

out = {k: svg(v) for k, v in SCENES.items()}
json.dump(out, open(os.path.join(HERE, "banners.json"), "w"))
# preview png for a quick look (optional, needs Pillow)
if __name__ == "__main__":
    try:
        from PIL import Image
        for k, rows in SCENES.items():
            im = Image.new("RGB", (W, H))
            for y, r in enumerate(rows):
                for x, ch in enumerate(r): im.putpixel((x, y), tuple(int(PAL[ch][i:i+2], 16) for i in (1, 3, 5)))
            im.resize((W * 6, H * 6), Image.NEAREST).save(os.path.join(HERE, "..", "..", "docs", "screenshots", f"banner-{k}.png"))
        print("previews written")
    except Exception as e: print("no preview", e)
    print({k: len(v) for k, v in out.items()})

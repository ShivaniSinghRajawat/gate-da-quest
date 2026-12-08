"""Generate pixel-art SVG data URIs for the cozy theme from character maps."""
import urllib.parse, json, os
HERE = os.path.dirname(os.path.abspath(__file__))

PAL = {"k": "#2f4a2e", "w": "#fbfdf6", "c": "#eef3e4", "r": "#e07a6a", "R": "#c4524a", "a": "#e9b36a", "A": "#c9712f", "y": "#ffe08a",
       "g": "#7fb77e", "G": "#4f8a52", "b": "#8fb5d9", "B": "#5b86b4", "p": "#b6a2d6", "P": "#8c74b8", "t": "#a9826b", "T": "#7a5a45", "s": "#c5d4b8", "e": "#efe2cf", "n": "#6b4a39", "m": "#6c7f66", "o": "#f0b7a4"}

def svg(rows, scale=1):
    H = len(rows); W = max(len(r) for r in rows)
    rects = []
    for y, row in enumerate(rows):
        x = 0
        while x < len(row):
            ch = row[x]
            if ch == ".": x += 1; continue
            x0 = x
            while x < len(row) and row[x] == ch: x += 1
            rects.append(f'<rect x="{x0}" y="{y}" width="{x-x0}" height="1" fill="{PAL[ch]}"/>')
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" shape-rendering="crispEdges">' + "".join(rects) + "</svg>"
    return "data:image/svg+xml;utf8," + urllib.parse.quote(s, safe="/:=,-")

ART = {}
ART["cup"] = [
"................",
"................",
"................",
"................",
"....kkkkkkkk....",
"...kwwwwwwwwk...",
"...kwAAAAAAwkkk.",
"...kwAAAAAAwkck.",
"...kwrrrrrrwkck.",
"...kwrrrrrrwkk..",
"...kwrrrrrrwk...",
"....kwrrrrwk....",
".....kkkkkk.....",
"...kssssssssk...",
"..kssssssssssk..",
"...kkkkkkkkkk...",
]
ART["steam"] = [
"......m.........",
".....m..m.......",
"......m..m......",
".....m..m.......",
"......m.........",
"................",
"................",
"................",
"................",
"................",
"................",
"................",
"................",
"................",
"................",
"................",
]
ART["plant"] = [
"................",
".......gg.......",
"......gGgg......",
"..gg..gGGg..gg..",
".gGgg.gGg..gGg..",
".gGGg..g..gGGg..",
"..gGg..g..gGg...",
"...gGg.g.gGg....",
"....gGgggGg.....",
".....kkkkk......",
"....kTTTTTk.....",
"....kTtttTk.....",
"....kTtttTk.....",
".....kTTTk......",
".....kkkkk......",
"................",
]
ART["sprout"] = [
"............",
"............",
".....gg.....",
"....gGgg....",
"...gG..gg...",
"..gGg...gG..",
"......g.....",
"......g.....",
"......g.....",
"....kkkkk...",
"....kTTTk...",
"....kkkkk...",
]
ART["lock"] = [
"............",
"....kkkk....",
"...kssssk...",
"...ks..sk...",
"...ks..sk...",
"..kkkkkkkk..",
"..kaaaaaak..",
"..kaaakaak..",
"..kaaakaak..",
"..kaaaaaak..",
"..kkkkkkkk..",
"............",
]
ART["star"] = [
"............",
".....yy.....",
".....yy.....",
"....yyyy....",
"yyyyyyyyyyyy",
".yyyyyyyyyy.",
"..yyyyyyyy..",
"...yyyyyy...",
"...yyyyyy...",
"..yyy..yyy..",
".yy......yy.",
"............",
]
ART["check"] = [
"............",
"............",
"..........g.",
".........gG.",
"........gGg.",
"..g....gGg..",
".gG...gGg...",
"..gG.gGg....",
"...gGGg.....",
"....gg......",
"............",
"............",
]
# section icons 12x12
ART["s1"] = [  # dice
"............",
".kkkkkkkkkk.",
".kwwwwwwwwk.",
".kwkkwwwwwk.",
".kwkkwwwwwk.",
".kwwwwkkwwk.",
".kwwwwkkwwk.",
".kwwwwwwkkk.",
".kwkkwwwwkk.",
".kwkkwwwwwk.",
".kkkkkkkkkk.",
"............",
]
ART["s2"] = [  # matrix grid
"............",
".kkkkkkkkkk.",
".kbbkbbkbbk.",
".kbbkbbkbbk.",
".kkkkkkkkkk.",
".kbbkBBkbbk.",
".kbbkBBkbbk.",
".kkkkkkkkkk.",
".kbbkbbkbbk.",
".kbbkbbkbbk.",
".kkkkkkkkkk.",
"............",
]
ART["s3"] = [  # curve with minimum
"............",
".k........k.",
".k........k.",
".kp......pk.",
".kp......pk.",
".k.p....p.k.",
".k.p....p.k.",
".k..pp.pp.k.",
".k...pp...k.",
".k........k.",
".kkkkkkkkkk.",
"............",
]
ART["s4"] = [  # </> code
"............",
"............",
"...g....g...",
"..g......g..",
".g........g.",
"..g......g..",
"...g....g...",
"............",
".....GG.....",
"....GG......",
"............",
"............",
]
ART["s5"] = [  # database cylinder
"............",
"..kkkkkkkk..",
".koooooooook",
".kkkkkkkkkk.",
".krrrrrrrrk.",
".kkkkkkkkkk.",
".krrrrrrrrk.",
".kkkkkkkkkk.",
".krrrrrrrrk.",
".kkkkkkkkkk.",
"............",
"............",
]
ART["s6"] = [  # robot head
"............",
".....kk.....",
".kkkkkkkkkk.",
".kaaaaaaaak.",
".kakkaakkak.",
".kakkaakkak.",
".kaaaaaaaak.",
".kakkkkkkak.",
".kaaaaaaaak.",
".kkkkkkkkkk.",
"..kk....kk..",
"............",
]
ART["s7"] = [  # lightbulb
"............",
"....yyyy....",
"...yyyyyy...",
"..yyyyyyyy..",
"..yyyyyyyy..",
"..yyyyyyyy..",
"...yyyyyy...",
"....kkkk....",
"....kssk....",
"....kssk....",
".....kk.....",
"............",
]
ART["s8"] = [  # speech bubble
"............",
".kkkkkkkkkk.",
".kwwwwwwwwk.",
".kwkwkwkwwk.",
".kwwwwwwwwk.",
".kwkwkwwwwk.",
".kwwwwwwwwk.",
".kkkkkkkkkk.",
"...kwk......",
"...kk.......",
"............",
"............",
]
ART["bulb"] = [  # string-light bulb 8x12
"...kk...",
"...kk...",
"..kkkk..",
"..yyyy..",
".yyyyyy.",
".yyyyyy.",
".yyyyyy.",
".yyyyyy.",
"..yyyy..",
"...yy...",
"........",
"........",
]
ART["cat"] = [  # sleeping cat 16x12
"................",
"................",
"...kk.....kk....",
"..kttk...kttk...",
"..kttttttttkkk..",
".ktttttttttttk..",
".kttkttttkttttk.",
".ktttttttttttttk",
"..kttttttttttkk.",
"...kttttttttk...",
"....kkkkkkkk....",
"................",
]
ART["heart"] = [
"........",
".rr..rr.",
"rrrrrrrr",
"rrrrrrrr",
".rrrrrr.",
"..rrrr..",
"...rr...",
"........",
]
out = {k: svg(v) for k, v in ART.items()}
json.dump(out, open(os.path.join(HERE, "pixelart.json"), "w"))
if __name__ == "__main__":
    for k, v in out.items(): print(k, len(v))

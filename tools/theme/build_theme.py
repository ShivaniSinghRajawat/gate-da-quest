"""Render src/styles/main.css from cozy.css.tpl + the pixel sprites and landscape banners.
Run after editing any of the three files:  python3 tools/theme/build_theme.py"""
import json, os, re, urllib.parse, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable, os.path.join(HERE, "pixelart.py")], check=True)
subprocess.run([sys.executable, os.path.join(HERE, "banners.py")], check=True)
art = json.load(open(os.path.join(HERE, "pixelart.json")))
for k, v in json.load(open(os.path.join(HERE, "banners.json"))).items(): art["b_" + k] = v
# string-lights tile: a sagging wire with two pixel bulbs, repeats every 120 px
K, Y, A = "#2f4a2e", "#f3d27a", "#e9b36a"
def bulb(cx, top):
    return (f'<rect x="{cx-3}" y="{top}" width="6" height="4" fill="{K}"/><rect x="{cx-3}" y="{top+4}" width="6" height="2" fill="{Y}"/><rect x="{cx-5}" y="{top+6}" width="10" height="8" fill="{Y}"/>'
            f'<rect x="{cx-3}" y="{top+14}" width="6" height="2" fill="{Y}"/><rect x="{cx-3}" y="{top+7}" width="2" height="3" fill="#fff6d0"/><rect x="{cx-5}" y="{top+6}" width="1" height="8" fill="{A}"/><rect x="{cx+4}" y="{top+6}" width="1" height="8" fill="{A}"/>')
halo = lambda cx, top: f'<rect x="{cx-7}" y="{top+4}" width="14" height="14" rx="7" fill="{Y}" opacity=".55" filter="url(#g)"/>'
tile = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40"><defs><filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5"/></filter></defs>'
        f'<path d="M0 2 Q30 16 60 2 T120 2" fill="none" stroke="{K}" stroke-width="2"/>' + halo(30, 8) + halo(90, 8) + bulb(30, 8) + bulb(90, 8) + '</svg>')
art["lights"] = "data:image/svg+xml;utf8," + urllib.parse.quote(tile, safe="/:=,-")
tpl = open(os.path.join(HERE, "cozy.css.tpl"), encoding="utf8").read()
css = re.sub(r"\{\{(\w+)\}\}", lambda m: art[m.group(1)], tpl)
assert "{{" not in css, "unresolved placeholder"
out = os.path.join(HERE, "..", "..", "src", "styles", "main.css")
open(out, "w", encoding="utf8").write(css)
print("wrote", os.path.relpath(out, os.path.join(HERE, "..", "..")), len(css), "bytes")

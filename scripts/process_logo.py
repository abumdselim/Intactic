#!/usr/bin/env python3
"""Process the uploaded Intactic logo:
1. black background -> transparent (white artwork kept)
2. save full logo (white) and inverted (dark) versions
3. crop the pixel mark as a separate square asset + favicon
"""
from PIL import Image, ImageOps
import os

SRC = "/home/z/my-project/upload/pasted_image_1796248997398.png"
OUT_DIR = "/home/z/my-project/public/brand"
APP_DIR = "/home/z/my-project/src/app"
os.makedirs(OUT_DIR, exist_ok=True)

img = Image.open(SRC).convert("RGB")
w, h = img.size
print("source size:", w, h)

# --- luminance -> alpha (artwork is white on pure black) ---
gray = img.convert("L")
rgba = Image.new("RGBA", (w, h))
rgba.putdata(
    [(255, 255, 255, a) for a in gray.getdata()]
)

# trim transparent margins
bbox = rgba.getbbox()
logo = rgba.crop(bbox)
lw, lh = logo.size
print("trimmed logo:", lw, lh)

logo.save(f"{OUT_DIR}/intactic-logo-white.png")
ImageOps.invert(logo.convert("RGB")).convert("RGBA").save(
    f"{OUT_DIR}/intactic-logo-dark.png"
)

# --- find the gap between mark and wordmark by column occupancy ---
alpha = logo.split()[3]
px = alpha.load()
col_occupied = []
for x in range(lw):
    occupied = any(px[x, y] > 20 for y in range(0, lh, 2))
    col_occupied.append(occupied)

# first run of >=8 empty columns after x>5% marks the mark/word gap
gap_start = None
run = 0
for x in range(int(lw * 0.05), lw):
    if not col_occupied[x]:
        run += 1
        if run >= 8:
            gap_start = x - run + 1
            break
    else:
        run = 0
print("gap starts at:", gap_start, "of", lw)

mark = logo.crop((0, 0, gap_start, lh))
mb = mark.getbbox()
mark = mark.crop(mb)
mw, mh = mark.size
print("mark size:", mw, mh)
mark.save(f"{OUT_DIR}/intactic-mark.png")

# square favicon: mark centered on transparent, 512px
side = int(max(mw, mh) * 1.5)
canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
canvas.paste(mark, ((side - mw) // 2, (side - mh) // 2), mark)
canvas = canvas.resize((512, 512), Image.LANCZOS)
canvas.save(f"{APP_DIR}/icon.png")
print("favicon saved")

# apple icon: navy background with white mark
tile = Image.new("RGBA", (512, 512), (12, 22, 44, 255))
m512 = mark.resize((360, int(360 * mh / mw)), Image.LANCZOS)
tile.paste(m512, ((512 - m512.width) // 2, (512 - m512.height) // 2), m512)
tile.save(f"{APP_DIR}/apple-icon.png")
print("apple icon saved")

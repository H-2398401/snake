"""Generate clean geometric sprites for the Snake game."""
from PIL import Image, ImageDraw
import math, os

OUT = r"C:\Users\H\Documents\Codex\2026-05-30\new-chat-2\snake-game\public\sprites"
S = 30  # cell size
P = 1   # padding

os.makedirs(OUT, exist_ok=True)

def circle(draw, cx, cy, r, fill):
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=fill)

def rounded_rect(draw, x, y, w, h, r, fill):
    draw.rounded_rectangle([x, y, x + w, y + h], radius=r, fill=fill)

# Snake Head
head = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(head)
rounded_rect(d, P, P, S-P*2, S-P*2, 6, (74, 222, 128, 255))
rounded_rect(d, P+2, P+2, S-(P+2)*2, (S-(P+2)*2)//2, 4, (134, 239, 172, 180))
eye_y = S // 2 - 1
for ex in [S//2 - 5, S//2 + 5]:
    circle(d, ex, eye_y, 4, (255, 255, 255, 255))
    circle(d, ex + 1, eye_y + 1, 2, (10, 10, 20, 255))
head.save(os.path.join(OUT, "snake-head.png"))

# Snake Body
body = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(body)
rounded_rect(d, P+1, P+1, S-(P+1)*2, S-(P+1)*2, 5, (52, 180, 110, 255))
rounded_rect(d, P+2, P+2, S-(P+2)*2, (S-(P+2)*2)//3, 3, (90, 210, 140, 140))
body.save(os.path.join(OUT, "snake-body.png"))

# Snake Tail
tail = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(tail)
pts = [(P+3, S-P-3), (S//2, P+3), (S-P-3, S-P-3)]
d.polygon(pts, fill=(38, 150, 85, 255))
tail.save(os.path.join(OUT, "snake-tail.png"))

# Food
food = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(food)
cx, cy = S//2, S//2
r = S//2 - 2
circle(d, cx, cy, r, (239, 68, 68, 255))
circle(d, cx-3, cy-4, 5, (252, 165, 165, 200))
circle(d, cx-2, cy-3, 3, (255, 220, 220, 160))
d.line([(cx+4, cy-r+3), (cx+8, cy-r-2)], fill=(74, 150, 80, 255), width=2)
leaf = [(cx+7, cy-r-1), (cx+14, cy-r-4), (cx+8, cy-r+3)]
d.polygon(leaf, fill=(74, 222, 128, 255))
food.save(os.path.join(OUT, "food.png"))

print("Sprites generated:")
for f in sorted(os.listdir(OUT)):
    path = os.path.join(OUT, f)
    print(f"  {path}  ({os.path.getsize(path)} bytes)")

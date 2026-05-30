import re

# Fix index.html
path = r"C:\Users\H\Documents\Codex\2026-05-30\new-chat-2\snake-game\index.html"
with open(path, "r", encoding="utf-8") as f:
    html = f.read()

html = html.replace('src="/src/main.js"', 'src="./src/main.js"')

with open(path, "w", encoding="utf-8") as f:
    f.write(html)
print("index.html: fixed")

# Fix game-scene.js
path2 = r"C:\Users\H\Documents\Codex\2026-05-30\new-chat-2\snake-game\src\scenes\game-scene.js"
with open(path2, "r", encoding="utf-8") as f:
    js = f.read()

js = js.replace('"/public/sprites/food.png"', '"./public/sprites/food.png"')

with open(path2, "w", encoding="utf-8") as f:
    f.write(js)
print("game-scene.js: fixed")

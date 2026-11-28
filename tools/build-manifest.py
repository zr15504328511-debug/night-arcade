"""Collect games/*/meta.json into games.json for the homepage."""
import json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
games = []
for meta in sorted((root / "games").glob("*/meta.json")):
    d = meta.parent
    if not (d / "index.html").exists():
        continue
    m = json.loads(meta.read_text("utf-8"))
    m["slug"] = d.name
    cover = root / "assets" / "covers" / f"{d.name}.webp"
    if cover.exists():
        m["cover"] = f"assets/covers/{d.name}.webp"
    games.append(m)
FEATURED = ["sky-rush","gloop-quest","dig-down","sling-club","poop-hero","sky-bounce","reel-raiders","turbo-snail","sling-smash","happy-downstairs","backrooms"]
games.sort(key=lambda g: (FEATURED.index(g["slug"]) if g["slug"] in FEATURED else 99, g["slug"]))
(root / "games.json").write_text(json.dumps(games, ensure_ascii=False, indent=1), "utf-8")
print(f"{len(games)} games")

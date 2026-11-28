"""Collect games/*/meta.json into games.json for the homepage."""
import json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
order = ["playable", "demo"]
games = []
for meta in sorted((root / "games").glob("*/meta.json")):
    d = meta.parent
    if not (d / "index.html").exists():
        continue
    m = json.loads(meta.read_text("utf-8"))
    m["slug"] = d.name
    for name in ("cover.webp", "cover.jpg", "cover.png"):
        if (d / name).exists():
            m["cover"] = f"games/{d.name}/{name}"
            break
    games.append(m)
games.sort(key=lambda g: (order.index(g.get("status", "playable")) if g.get("status") in order else 9, g["slug"]))
(root / "games.json").write_text(json.dumps(games, ensure_ascii=False, indent=1), "utf-8")
print(f"{len(games)} games")

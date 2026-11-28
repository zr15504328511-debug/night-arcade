# 夜市游戏厅 · Night Arcade

一柜子浏览器小游戏，纯静态、单机运行，打开就能玩。

**在线游玩：** https://zr15504328511-debug.github.io/night-arcade/

## 本地运行

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 结构

- `index.html` + `assets/` — 合集首页
- `games/<slug>/` — 每个游戏一个独立目录，含 `meta.json` 与封面
- `games.json` — 由 `python3 tools/build-manifest.py` 生成

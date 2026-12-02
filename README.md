# The agent builds a game from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/adhiejoey/makefun-agent-builds-game-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/adhiejoey/makefun-agent-builds-game-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

One prompt. One agent. One game. This entry is a short video on X showing an AI
coding agent — Antigravity CLI, running Gemini 4 Hydrogen — building a complete
playable browser game from a single prompt while you watch.

The prompt, word for word:

> Build a complete playable browser game in this folder: a single index.html plus
> game.js, a 2D canvas arcade game called Comet Courier where you pilot a courier
> ship delivering parcels between space stations and dodging asteroids, with a
> fuel gauge, score, combo multiplier, 3 lives, missions that get harder level
> by level, particle effects, radio story lines from mission control, a title
> screen, a game-over screen and restart, keyboard controls (arrow keys or WASD
> to fly, Space to start), and a HUD that always shows score, combo, fuel,
> lives, the current mission checklist and a mission-control radio line, no
> placeholders, must run by opening index.html. When you are completely done,
> write a file named agy.done in this folder.

The agent built **Comet Courier**: pilot a courier ship between space stations,
pick up named cargo (Quantum Espresso, Zero-G Bonsai, Cryo-Med Pack…), follow
the ship's indicator to the gold delivery station, chain fast drops up to a x8
combo, dodge asteroids and icy comets, collect fuel cells, and climb sectors
that raise quotas and hazards. The HUD always shows score, combo with decay
bar, thruster fuel, 3 hull lives, the mission checklist and the mission-control
radio feed ([CMDR. VEX], [ORBITAL OPS], [NAV-AI], [DOCK-OPS]). Title screen,
pause (`P`/`Esc`), game-over summary and instant restart. The video shows the
prompt, the agent working in the terminal (real session footage), and the
finished game being played — then ends on make.fun's referral end card with the
referral code `mcpf7r82`.

## The bounty

- Bounty: [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800) — $100, top 50 share it.
- Window: 2 Dec 2026 15:00 WIB – 3 Dec 2026 15:00 WIB.
- Score: the post's views + 10 × (likes + reposts + quotes + replies), highest first.
- The post is the entry: `POST.json` in this repository names its address.

## The post

The video was posted natively on X from a public account, with make.fun /
`@makefunai` and the play code `makefun-skylark-fern-anemone` in the post's
text. Its address is in `POST.json`.

## This repository

- `main.ts` — Node 22, standard library only: validates `POST.json` (must be
  a JSON object with a `url` string starting with `https://x.com/`) and copies
  it to the output directory. Run it the way the grader does:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
- `POST.json` — the posted video's address on X.
- `AGENT.md` — the one-page task for the agent that built this entry.
- `LICENSE` — MIT.

## The game

The game the agent built lives in the build session, not in this repository:
`index.html` + `game.js`, a 2D canvas arcade game that runs by opening
`index.html`. Headless-browser test passed: 0 console errors, canvas animates
from title to gameplay, fuel drains as the ship flies, HUD live (score, combo,
fuel, lives, mission checklist, mission-control radio).

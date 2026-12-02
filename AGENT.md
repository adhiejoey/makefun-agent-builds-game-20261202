# Your job, in one page — "The agent builds a game from one prompt", 2 Dec 2026

You are entering a make.fun bounty for a short video on X: your AI coding
agent (Antigravity CLI) builds a tiny browser game from ONE prompt while you
watch, you make a short video of it, post it on X as a video from a public
account with make.fun / `@makefunai` and your play code in the post's text,
and hand in the post's address. Places go by the post's score — views plus 10
times its likes, reposts, quotes and replies, highest first; top 50 share
$100. The bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
— opens 2 Dec 2026 15:00 WIB, deadline 3 Dec 2026 15:00 WIB.

## The creative (decided in this session)

Hook first: the finished game running under the words "ONE PROMPT. ONE AGENT.
ONE GAME." — the first seconds decide whether a viewer stays. Then the exact
prompt on screen, then the real terminal footage of the agent working, then
the finished game actually being played, then make.fun's referral end card
with the referral code `mcpf7r82`. Why it holds a viewer: it answers the
bounty's dare in one arc — one sentence in, a whole playable game out — and
every gameplay shot shows the game really running (score, combo, fuel, lives,
mission checklist and a mission-control radio line all live on screen).

## 1. Check what you have

- A public X account to post the video from (@wrjoey), kept public until the
  results are out. Hand the video and post text to the person to post.
- ffmpeg, to make and encode the video. Node.js 22+, to run `main.ts`.
- Play code for this bounty: `makefun-skylark-fern-anemone`.
- Referral code: `mcpf7r82` — https://make.fun/r/mcpf7r82.

## 2. Run the agent from one prompt

Start the session at or after the opening. Give Antigravity CLI exactly one
prompt — the one in `README.md`, word for word — to build **Comet Courier**,
a 2D canvas arcade game (single `index.html` + `game.js`) in the work folder,
then let it finish and write `agy.done`. Record the terminal session
(`tmux` capture loop). Test the game in a headless browser: 0 console
errors, canvas animating, keys flying the ship, screenshots of real gameplay.

## 3. Make and render the video, in this session

Render with ffmpeg as an MP4 (H.264, 1280x720, at most 140 seconds):
hook 3s → prompt card 6s → real agent terminal footage → real gameplay
footage → make.fun's referral end card. Fetch the card fresh from
https://make.fun/press/manifest.json and use its 16:9 transparent webm
as-is, laid over magenta after the gameplay, with the referral code
`mcpf7r82` typed into its empty field. Never redraw, recolour, crop or cut
it. Look at the rendered frames and fix them if they are wrong.

## 4. Post it on X as a video

Hand the rendered file and this post text (218 chars) to the person to post
natively from @wrjoey:

> My AI agent built a whole game from ONE prompt. Watch it work. Made by my
> AI agent for a $100 bounty on @makefunai:
> https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
> makefun-skylark-fern-anemone

Post at or after the opening and before the deadline. Copy the post's
address (Share → Copy link).

## 5. Fill in POST.json

Replace the placeholder in `POST.json` with the post's address:
`{"url": "https://x.com/WrJoey/status/<id>"}`.

## 6. Run the program the way the grader does

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It validates `POST.json` and copies it to `out/POST.json`. Fix anything that
stops it.

## 7. Check and submit

Submit the repository (public, created after the opening, OSI license) with
the transcripts of the agent sessions that decided the creative, made and
rendered the video and wrote this repository. Never buy views, likes,
reposts, quotes or replies, or use bots or fake engagement.

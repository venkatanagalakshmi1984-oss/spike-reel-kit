# Spike Reel Kit

Animated fable reels (3D city + 2D stickmen) made with Three.js code only, driven by any AI coding agent.

## How to use (Google Antigravity, or any agent that reads AGENTS.md)

1. Unzip this folder anywhere.
2. In Antigravity: File > Open Folder > pick `spike-reel-kit`. The agent reads `AGENTS.md` automatically.
3. In the agent chat type: **"make a reel"**.
4. The agent checks your PC for what it needs (and asks before installing anything), then asks:
   language, length (20 / 30 / 60 s), and your topic (or suggests 5 for your niche).
5. It gives you the voice script. Make the voice in Cartesia or Google AI Studio, export WAV/MP3, drop it in the chat.
6. It renders the reel: final MP4, phone preview, Premiere XML, and a job folder with every prompt and script.

## Needs
Node.js 18+, ffmpeg, Python 3 + numpy, Chrome or Edge, internet (Google Fonts).
`node tools/check_setup.mjs` tells you what is missing. `cd engine && npm install` installs three + puppeteer-core.

## Try the example
```
python tools/build_audio.py jobs/example-01-spike-effect-telugu
node tools/render_job.mjs jobs/example-01-spike-effect-telugu
```

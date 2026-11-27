# Anna – Over-Engineered TikTok factory

Code-only production of English 9:16 TikTok videos: an everyday annoyance gets fixed with ever more
ridiculous engineering by the channel character **Gizmo** (orange hoodie, giant yellow goggles).

* `engine/` – renderer (three.js in headless Chromium), ElevenLabs voice, SFX, subtitles, ffmpeg encode
* `engine/episodes/<slug>/episode.js` – one file per video (script + shots)
* `.claude/skills/overengineered-tiktok/` – the Claude skill: workflow, style rules and the full
  frame-by-frame analysis of the reference videos

```bash
cd engine && npm install
node render.mjs episodes/charger-cable --stills --fast   # quick contact sheets
node hf-export.mjs episodes/charger-cable              # HyperFrames project -> video/charger-cable/
# then render with the HyperFrames plugin CLI (see the skill)
```

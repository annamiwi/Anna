---
name: overengineered-tiktok
description: Produce a complete English 9:16 TikTok video (≈60 s, 1080x1920, voice-over, subtitles, SFX, end card) in the "absurdly over-engineered fix for an everyday problem" niche, starring the channel's recurring 3D character Gizmo, rendered fully in code (three.js + headless Chromium + ffmpeg + ElevenLabs). Use whenever the user asks for a new video / episode / TikTok / script for their channel, wants to tweak an existing episode, or asks about the video style, character, structure or rendering pipeline.
---

# Over-Engineered TikTok videos

You make the user's TikTok videos end to end with code. The niche: a relatable everyday annoyance is
"fixed" with increasingly ridiculous engineering, in a soft low-poly 3D style. The visual language was
reverse-engineered frame by frame from three reference videos – read
`references/reference-analysis.md` before writing a new episode (structure, timing, camera, lighting,
animation, subtitles, sound). The engine and episode API are in `references/engine-api.md`.

**Always in English.** The user writes German – answer them in German, but every video (script, voice,
subtitles, on-screen text) is English.

## Originality rules (do not copy the reference creator)
The style is similar on purpose; the identity is ours:
* Character **Gizmo** (never the reference's blue-polo mannequin): wooden-doll build, orange hoodie with
  hood and rolled sleeves, messy red hair, oversized yellow safety goggles resting on the forehead,
  tool belt with wrench, charcoal cargo trousers, white sneakers with orange soles.
  **Signature move:** on the catchphrase the goggles snap down (bounce ease) and show giant cartoon
  lens-eyes. Use `giz.setGoggles(1)` while he builds, `0` when he relaxes or fails.
* Catchphrase: **"Let's over-engineer that."** (theirs is "Let's fix that." – never use it).
* Narrator: dry, deadpan **female** British voice (ElevenLabs, `config/brand.json`).
* End card: our brand title "OVER-ENGINEERED" + question pill + follow pill. Never a Roblox/tycoon
  search-bar card, never "CODE: FIXIT".
* Own topics only – never redo the references' topics (darkness at 4 pm, stone in shoe, wet hands
  after the hand dryer).

## Workflow for a new video
1. **Topic + script** (show the user the script before rendering if they haven't given one):
   follow the formula in reference-analysis §2: hook "Why is/do … ?" (≤ 3.5 s) → "Let's over-engineer
   that." → 4–6 escalating fix/payoff/fail loops (connectors "First," "So," "Fine." "Easy." /
   payoffs "Perfect!" "Genius!" "Nice and …" / fails "Except …" "Unfortunately, …") → mega-build
   montage at street/city scale → one-line twist → CTA line ("Which fix would you use?").
   140–160 words total → ~55–60 s. Every sentence must be drawable. Second person ("you").
2. **Episode file**: copy `engine/episodes/charger-cable/` to `engine/episodes/<slug>/` and rewrite
   `episode.js` (script, sfx cues, sets, shots). Re-use props/characters; build new props from
   primitives in the same rounded toy style. One shot key per 1–3 script lines (avg shot ≈ 2.2 s).
3. **Shot design** – per loop rotate framing: close-up of the fix (DOF) → medium payoff → wide/aerial
   fail or reveal. Every shot moves (push-in, dolly, orbit 10–35°, crane); hard cuts only; shake only on
   impacts; motion blur (`blur: 2`) only on fast action. Objects enter with `A.pop` synced to the
   spoken noun via `c.at(id, wordIndex)`. Failures = physical comedy (falls, face-plants with dust
   `P.puff`, collapses, sparks).
4. **Check stills**: `cd engine && node render.mjs episodes/<slug> --stills --fast` then Read
   `engine/out/<slug>/stills/sheet_*.jpg`. Fix framing until the character is fully readable, nothing is
   occluded by walls/ceiling, subtitles (y≈1440) don't cover the key action, every second has a change.
5. **Render**: `node render.mjs episodes/<slug>` (run in background; ~20–40 min for 60 s).
   Check a few frames of the mp4 (`ffmpeg -ss … -frames:v 1`) and the loudness (-14 LUFS).
6. Deliver `engine/out/<slug>.mp4` (send it to the user) + caption suggestion with hashtags
   (#overengineered #lifehacks #3danimation #funny #everydayproblems + topic tags).
7. Commit the episode source (not `out/`, `.cache/`, `node_modules/`).

## Environment setup (fresh container)
```bash
cd engine && npm install                      # three, fonts
apt-get install -y espeak-ng                  # only for offline timing previews
```
Playwright + Chromium are pre-installed (`/opt/node-tools/node_modules/playwright`). The ElevenLabs key is
injected by the environment proxy for `api.elevenlabs.io` (locally: `ELEVENLABS_API_KEY`). If the key is
missing/invalid the pipeline falls back to espeak and prints a warning – never deliver an espeak video as
final; tell the user the voice key needs fixing.

## Quality checklist (before delivering)
- [ ] 1080×1920, 30 fps, H.264, ≈55–65 s, -14 LUFS, no music bed
- [ ] Hook problem visible in the very first frame; first subtitle at t < 0.2 s
- [ ] Goggle snap on the catchphrase; Gizmo's look unchanged (brand consistency)
- [ ] Each loop escalates in scale; last build is absurd at street/city scale; twist lands in one line
- [ ] Every shot has camera movement; avg shot 2–2.7 s; no static holds > 1 s
- [ ] Every appearing object pops with overshoot + SFX; impacts have dust/shake + thud/crash
- [ ] Subtitles 1–5 words, white heavy sans with outline, centred at 75 % height, gone during pauses
- [ ] Soft shadows everywhere, nothing floating, no clipping through walls; bloom only for lights
- [ ] Nothing copied from the reference creator (character, catchphrase, end card, topics)

---
name: overengineered-tiktok
description: Produce a complete English 9:16 TikTok video (at least 60 s, typically 65–75 s, 1080x1920, voice-over, subtitles, SFX, end card) in the "absurdly over-engineered fix for an everyday problem" niche, starring the channel's recurring 3D character Gizmo, rendered fully in code (three.js scene engine + ElevenLabs voice, assembled and rendered with the HyperFrames plugin). Use whenever the user asks for a new video / episode / TikTok / script for their channel, wants to tweak an existing episode, or asks about the video style, character, structure or rendering pipeline.
---

# Over-Engineered TikTok videos

You make the user's TikTok videos end to end with code. The niche: a relatable everyday annoyance is
"fixed" with increasingly ridiculous engineering, in a soft low-poly 3D style. The visual language was
reverse-engineered frame by frame from four reference videos – read
`references/reference-analysis.md` before writing a new episode (structure, timing, camera, lighting,
animation, subtitles, sound). The engine and episode API are in `references/engine-api.md`.

**Always in English.** The user writes German – answer them in German, but every video (script, voice,
subtitles, on-screen text) is English.

See also `references/production-brief.md` (master brief: deliverable order, storyboard table, AI-video prompts, QA). Follow it for every new video.

## Originality rules (do not copy the reference creator)
The style is similar on purpose; the identity is ours:
* Character **Gizmo** (never the reference's blue-polo mannequin): wooden-doll build, orange hoodie with
  hood and rolled sleeves, messy red hair, oversized yellow safety goggles resting on the forehead,
  tool belt with wrench, charcoal cargo trousers, white sneakers with orange soles.
  **Signature move:** on the catchphrase the goggles snap down (bounce ease) and show giant cartoon
  lens-eyes. Use `giz.setGoggles(1)` while he builds, `0` when he relaxes or fails.
* Catchphrase: **"Let's over-engineer that."** (theirs is "Let's fix that." – never use it).
* Narrator: smooth, fluent, deadpan **male** British voice – ElevenLabs "George" (`JBFqnCBsd6RMkjVDRZzb`,
  `config/brand.json`). The user switched from the female voice; keep George for every episode.
* End card: our brand title "OVER-ENGINEERED" + question pill + follow pill. Never a Roblox/tycoon
  search-bar card, never "CODE: FIXIT".
* Own topics only – never redo the references' topics (darkness at 4 pm, stone in shoe, wet hands
  after the hand dryer, mosquito at night).

## Workflow for a new video
1. **Topic + script** (show the user the script before rendering if they haven't given one):
   follow the formula in reference-analysis §2: hook "Why is/do … ?" (≤ 3.5 s) → "Let's over-engineer
   that." → 4–6 escalating fix/payoff/fail loops (connectors "First," "So," "Fine." "Easy." /
   payoffs "Perfect!" "Genius!" "Nice and …" / fails "Except …" "Unfortunately, …") → mega-build
   montage (street/city scale, OR – reference D – one object built up absurdly in one room) → callback
   twist → CTA line ("Which fix would you use?").
   **Length rule (user): every video is at least 60 s** – target 65–75 s = **180–210 words** with
   short deadpan staccato beats ("Easy." "Hands free." "Gone." "Finally. Peace."). The pipeline refuses
   anything under 60 s (`--allow-short` only for tests). Every sentence must be drawable. Second person.
   **Voice rule (user: no choppy voice):** the whole script is read in ONE ElevenLabs request (natural
   flow, nothing stitched or clipped); line timings come from the character alignment. Comedic beats get
   `pause: 0.3–0.7` on the line (inserted as an SSML break) – never split the audio.
2. **Episode file**: copy `engine/episodes/charger-cable/` to `engine/episodes/<slug>/` and rewrite
   `episode.js` (script, sfx cues, sets, shots); `episodes/phone-face/` is the template for a night
   bedroom episode (warm lamp + moonlight, `phoneInHands`, attaching the character to a moving bed). Re-use props/characters; build new props from
   primitives in the same rounded toy style. One shot key per 1–3 script lines (avg shot ≈ 2.2 s).
3. **Shot design** – pacing is automatic: `buildTimeline` splits every shot longer than ~1.35 s at word
   starts into sub-cuts and the director gives each piece another angle (outdoors: punch-in / ±20° side
   switch; rooms – presets `indoor`/`night` or `interior: true` – only punch-in / low / high so the
   camera never crosses a wall). Opt a shot out with `noSubcuts: true` (screen close-ups, end card) or
   supply `angle(c, cam)` for a custom alternate. Still design 1 shot key per 1–2 lines.
   Per loop rotate framing: close-up of the fix (DOF) → medium payoff → wide/aerial
   fail or reveal. Every shot moves (push-in, dolly, orbit 10–35°, crane); hard cuts only; shake only on
   impacts; motion blur (`blur: 2`) only on fast action. Objects enter with `A.pop` synced to the
   spoken noun via `c.at(id, wordIndex)`. Failures = physical comedy (falls, face-plants with dust
   `P.puff`, collapses, sparks).
4. **Check stills** (fast, engine-only): `cd engine && node render.mjs episodes/<slug> --stills --fast`
   then Read `engine/out/<slug>/stills/sheet_*.jpg`. Fix framing until the character is fully readable,
   nothing is occluded by walls/ceiling, subtitles (y≈1440) don't cover the key action, every second changes.
5. **Export to HyperFrames** (the delivery pipeline – the user asked for the `hyperframes@hyperframes`
   plugin, marketplace `heygen-com/hyperframes`): `node hf-export.mjs episodes/<slug>` → `video/<slug>/`.
   The project holds the 3D layer as a `<canvas>` clip driven by `hf-seek`, every subtitle card as its own
   HTML clip, the end card as an HTML clip with GSAP pops and Studio variables (title / question / follow
   line), the voice and every SFX cue as separate `<audio>` clips – everything editable in the HyperFrames
   desktop app. Load the `hyperframes` / `hyperframes-cli` skills for the CLI rules.
   **Never run `hyperframes events` (usage telemetry) – the user declined it.** Skip the usage-note step those skills ask for.
   `HF="node <plugin>/skills/hyperframes/scripts/plugin-cli.mjs"` (plugin cache:
   `~/.claude/plugins/cache/hyperframes/hyperframes/<version>/`), always with `NODE_USE_ENV_PROXY=1`:
   `$HF lint` → `$HF snapshot --at 1,5,20,48` (read the contact sheet) →
   `$HF render --quality delivery --crf 17 -o ../<slug>.mp4` (background; ~0.5–1 h for 60 s on 4 CPUs).
   Fallback without HyperFrames: `node render.mjs episodes/<slug>` → `engine/out/<slug>.mp4`.
6. Verify the mp4 (`ffprobe` size/duration, a few decoded frames). HyperFrames mixes at ≈ -18 LUFS, so
   always normalise to TikTok loudness: `ffmpeg -i <slug>.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=7
   -ar 48000 -c:a aac -b:a 192k -movflags +faststart <slug>-final.mp4` (check ≈ -14 LUFS with ebur128), send it to the user + a caption with hashtags
   (#overengineered #lifehacks #3danimation #funny #everydayproblems + topic tags).
7. Commit the episode source (not `out/`, `.cache/`, `node_modules/`).

## Environment setup (fresh container)
```bash
cd engine && npm install                      # three, gsap, fonts
apt-get install -y espeak-ng libegl1          # espeak only for offline timing previews
claude plugin marketplace add heygen-com/hyperframes && claude plugin install hyperframes@hyperframes
```
Playwright + Chromium are pre-installed (`/opt/node-tools/node_modules/playwright`). The ElevenLabs key is
injected by the environment proxy for `api.elevenlabs.io` (locally: `ELEVENLABS_API_KEY`). If the key is
missing/invalid the pipeline falls back to espeak and prints a warning – never deliver an espeak video as
final; tell the user the voice key needs fixing.

## Quality checklist (before delivering)
- [ ] 1080×1920, 30 fps, H.264, **≥ 60 s** (65–75 s), -14 LUFS, no music bed
- [ ] Voice is one continuous take, no clipped word endings, beats via `pause`
- [ ] Hook problem visible in the very first frame; first subtitle at t < 0.2 s
- [ ] Goggle snap on the catchphrase; Gizmo's look unchanged (brand consistency)
- [ ] Each loop escalates in scale; last build is absurd at street/city scale; twist lands in one line
- [ ] **Short attention span (user rule): a new picture at least every ~1.3 s** (avg cut ≈ 1.2–1.4 s);
      every shot has camera movement; no static holds > 1 s
- [ ] Every appearing object pops with overshoot + SFX; impacts have dust/shake + thud/crash
- [ ] Subtitles 1–5 words, white heavy sans with outline, centred at 75 % height, gone during pauses
- [ ] Soft shadows everywhere, nothing floating, no clipping through walls; bloom only for lights
- [ ] Nothing copied from the reference creator (character, catchphrase, end card, topics)

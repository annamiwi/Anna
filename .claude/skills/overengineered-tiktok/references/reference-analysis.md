# Reference analysis – "unnecessary engineering / let's fix that" niche

Source: 3 reference TikToks from the account *unnecessaryengineering* (studied 2026-11-27, frame by frame
at 1 fps contact sheets + 10–15 fps bursts around cuts, scene-cut detection, loudness/silence/spectrum analysis).

| ID | Topic | Length | Cuts* | Avg shot |
|----|-------|--------|-------|----------|
| A `ZGd4eTKeU` | "Why is it already pitch black when you leave school at four o'clock?" (night) | 63 s | ~27 real cuts | 2.3 s |
| B `ZGd4eVPmK` | "Why is there always a tiny stone in your shoe when you're already halfway there?" (park, sunset) | 65 s | 30 | 2.2 s |
| C `ZGd4eEsTj` | "Why do you leave with wetter hands than you went in with?" (school toilet, then car park) | 64 s | 24 | 2.7 s |
| D `ZGd4d1pa7` | "Why does one mosquito ruin your entire night?" (bedroom at night) | 76 s | 34 | 2.2 s |

\* ffmpeg `select='gt(scene,0.12)'`; bursts of hits within 0.1 s in A are light flicker, not cuts.

The narration in all three is ENGLISH (British). Our videos are English too, with a dry female narrator.

---

## 1. Technical format
* 1080 × 1920, 30 fps, HEVC ~0.5–1 Mbit/s (TikTok re-encode), AAC 44.1 kHz stereo.
* Duration 63–65 s (sweet spot ≈ 60 s of story + 3–4 s end card).
* Loudness: **-14 LUFS integrated**, LRA ≈ 3.5–4 LU (very compressed, constant voice level).
* **No music bed.** Voice + short foley/cartoon SFX only. Silences between sentences drop to near digital silence.

## 2. Story formula (identical in all three)
```
0.0–3.5 s  HOOK     "Why is / Why do … ?"  – a universal everyday annoyance, shown literally.
                     3 subtitle cards. First frame already shows the problem in motion.
~3.5–5 s   CATCH    "Let's fix that."  – close-up of the character's face, brows angled (determined).
5–50 s     LOOP ×5–7:
             FIX      imperative, starts with a connector:  "First, …" / "So, …" / "Fine. …" / "Easy. …"
             PAYOFF   1–3 words:  "Perfect!"  "Genius!"  "Nice and smooth."  "Much better!"  "Nice and warm."
             FAIL     "Except …" / "Unfortunately, …"  + physical comedy (fall, face-plant, topple, sink, drip)
           Each loop is 6–9 s. Every fix is BIGGER than the last:
           personal gadget → wearable machine → vehicle / room-scale → building / street-scale.
45–58 s    MEGA-BUILD   rapid list of add-ons, one pop per noun ("Add a tail fin, two more engines,
                        and fold out wheels underneath.") → reveal line ("Your toilet block… private jet.")
55–61 s    TWIST    the original problem is still there, or a new absurd consequence
                    ("…and the stone's in your sock." / "And next door rings to complain." /
                     "the blast just blows you across the car park.")
61–64 s    END CARD (theirs: Roblox-game ad with search-bar typing + promo code – DO NOT COPY).
```
* Speech rate ≈ 150–160 wpm, ~150 words per video. Sentences are short; commas split cards.
* Pauses: ≈0.1 s after commas, 0.3–0.5 s after full stops (measured with `silencedetect -40 dB`).
* Tone: completely deadpan; the narrator never laughs, the absurdity carries the joke.
* Second person ("you", "your") throughout – the viewer IS the character.

## 3. Visual style
* Render look: Blender Eevee-style real-time 3D. Low-poly, rounded "toy" shapes, flat saturated colours,
  procedural textures only on large surfaces (tiles, bricks, gravel, grass, asphalt).
* **Character**: mannequin / wooden-doll build – capsule limbs with visible joint overlaps, sphere hands,
  big round head, black dot eyes, block eyebrows (the main acting tool), simple line/arc mouth,
  bowl haircut. Blue polo, navy jeans, white sneakers (theirs – ours is different, see SKILL.md).
  Same character in every video = brand recognition.
* Secondary characters: same rig, different shirt colours (queue of people, neighbour in pink).
* Palette: sunset pastel sky (horizon peach #f6d2b8 → pink #e9c3c6 → lavender #b8a9cc zenith),
  lush mid green grass #6fae4e, warm red brick, white tiles + navy floor tiles, signal colours for props
  (orange, yellow, red, teal).
* Night variant (A): deep navy sky/ambient, warm yellow emissive windows, strong bloom halos around lamps,
  fake volumetric light cones (additive cones) for torches/floodlights.

## 4. Lighting & shading
* One soft key "sun" (warm white), large angular size → **soft penumbra shadows**, shadows always visible
  and grounded (contact shadow under every object).
* Big sky/hemisphere fill → shadows never black; interiors are bright and almost shadow-less (C bathroom).
* Ambient occlusion in creases (under arms, between legs and floor, wall corners).
* Bloom only on emissive things (lamps, LEDs, windows at night). Mild filmic tone map, no crushed blacks.
* No outlines, no cel shading, no grain, no vignette, no colour grading tricks.
* Depth of field: noticeable only on close-ups (face, hands, macro feet); mediums/wides are sharp.
* Motion blur: visible on fast moves (fall, wind blast, spin); slow shots are crisp.

## 5. Camera language
* **Hard cuts only** – no transitions, no zoom-cuts, no whip pans between shots.
* Cuts land on phrase starts (≈0.05–0.1 s before the first word of the new line).
* Average shot 2.2–2.7 s; shortest ≈1.1 s (catchphrase CU), longest ≈5 s (aerial reveal).
* The camera is **never locked-off**: every shot has a slow move, eased in-out:
  - push-in / pull-out (most common), 5–15 % size change over the shot,
  - lateral dolly / tracking alongside a walking character (front or behind),
  - orbit 10–35° around the subject (C 5.2 s: ~30° orbit while the towel drops on),
  - crane up/down to reveal height (floodlights rising, turbine, stadium stands),
  - big aerial pull-back with ease-out for the scale reveals (street lights up, stadium, car park).
* Framing rotation through each loop: close-up of the fix → medium full-body payoff → wide/aerial fail.
* Perspective variety: eye level, low ground-level macro (feet in gravel, B 0–3 s), top-down/aerial,
  over-the-shoulder/back view, POV-like close shots on props (battery icon on backpack).
* Lenses: CU ≈ 30–35° vertical FOV, medium ≈ 40°, wide/aerial ≈ 45–55°.
* No handheld shake; only a short decaying shake on impacts (fall, crash, engine blast).

## 6. Animation
* Pose-to-pose, snappy, readable from a phone at arm's length. Holds are "alive" (tiny breathing/sway).
* **Pop-in** is the main object entrance: scale 0 → ~1.1 → 1.0 in 0.3–0.45 s (ease-out-back).
  Alternatives: drop in from above with a bounce, slide along the body (towel slides from shoulder to belt
  ≈0.5 s), grow/extrude (stilts extend, stands rise, roof stretches into a nose).
* Assembly montages stagger each part by 0.1–0.25 s, synced to the noun being spoken.
* Physics gags: ballistic falls with small bounce, topple around the feet pivot, face-plant + dust puff,
  springs that keep bouncing (damped sine), sink into gravel, wind ripple on clothes/skin.
* Time-lapse device: wall clock hands spin fast ("by lunchtime", "two whole minutes").
* Expressions change on beats: determined/angry brows on "Let's fix that.", smile on payoff,
  frown/shock on failure. Mouth does not lip-sync (narrator is off-screen).
* Easing: camera = sine/cubic in-out; entrances = back-out; impacts = bounce-out; machinery = linear spin
  with ease-in spin-up.

## 7. Subtitles
* One line, centred, baseline at ≈ 75 % of the height (y ≈ 1440 px) – over the subject's lower body.
* White, heavy geometric sans (Inter/SF-Pro-Black-like), ≈ 64 px cap-ish size, tight tracking,
  thin dark outline + soft drop shadow, no box.
* 1–5 words per card, broken at commas; hard on/off (no fade, no word-by-word highlight).
* Card disappears during sentence pauses; long cards shrink slightly instead of wrapping.

## 8. Sound
* Voice: dry, deadpan, mid-tempo, close-mic'd, no reverb.
* Foley on every visual event: pop/blip on appear, whoosh on fast moves, thud/crash on falls,
  mechanical clank on bolts, broadband noise for blowers/jets, birdsong etc. for gags.
* SFX sit ~8–14 dB under the voice; the final mix is limited to -14 LUFS.

## 9. What makes it work (for writing new episodes)
1. Universally relatable micro-annoyance (everybody has had it) → instant identification in the hook.
2. Literal, visual solutions only – every sentence must be drawable.
3. Each failure is a *logical* consequence of the previous fix → feels like a chain reaction.
4. Escalation in scale is the real joke; the last fix is ridiculous at world-scale.
5. The twist undercuts everything in one line (the problem was never solved).
6. Retention: a new visual every ~2 s, a new subtitle card every ~0.8–1.2 s, no dead air.

---

## 10. Reference D (mosquito, 76 s) – what it adds
* **Longer and slower-feeling:** 76 s, ~190 words, but 35 pauses (0.25–0.45 s). Every cut lands exactly
  on a pause end = the start of the next phrase (cut list and silence-end list match to ±0.05 s).
* **Staccato deadpan lines**, many 1–3 words: "Switch it off." "Finally." "Some peace." "You want your
  water? That's outside." "Lie down. Get comfortable. As comfortable as you can." "Wait." "Right."
  The joke rhythm is: setup line → tiny beat → flat one-word payoff.
* **One-object build-up instead of a city-scale finale:** everything happens in one bedroom; a single
  solution (net → wearable net → spacers + rigid panels → helmet → cooling + filtered air backpack →
  hoses → gloves) becomes a full space suit. Each add-on is one line + one pop.
* **Night interior lighting:** cool moonlight through a window with a starry sky + navy curtains, warm
  bedside lamp pool (orange-white), white bedding, saturated navy/yellow props; still soft shadows.
* **Materials:** transparent mesh/net (grid texture with alpha), glass helmet with fog (opacity ramp),
  wind streaks for the fan blast, a tiny 3D mosquito in macro close-ups.
* **Twist = callback:** the mosquito ends up *inside* the helmet ("On the inside." "Try swatting it."
  "Right." "Mosquito-proof. From both sides.").
* **No advert end card:** ends on the punchline close-up and a ~2 s silent hold (74.1–76.4 s silent).
  (We keep our short brand end card, but always give the final punchline a 0.5–0.7 s beat first.)

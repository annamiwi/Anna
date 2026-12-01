# 03 — Master Character Reference System

Version 1.0 · Stage 1

Goal: every image and every video clip shows the **same** Nibbi, Bobo, Ducky and Dino. AI tools drift; this system is how you fight the drift.

> **[FACT/limits]** No current consumer AI image/video tool guarantees 100 % character consistency. Consistency comes from (1) fixed text "DNA" blocks, (2) approved reference images fed back into every generation, (3) strict QA and rejecting bad shots. Exact tool features (reference-image slots, "elements"/character libraries, seeds) will be verified against official docs in Stage 2.

---

## 1. How the system works

```
STEP 1  Character DNA text block (fixed, copy-paste, never rewrite)
   ↓
STEP 2  Generate 20–40 candidates per character  →  pick ONE "hero image"
   ↓
STEP 3  Use hero image as reference  →  turnaround sheet (front/¾/side/back)
   ↓
STEP 4  Expression sheet + pose sheet (from hero + turnaround)
   ↓
STEP 5  Group lineup (scale check)  →  LOCK as v1.0
   ↓
STEP 6  Every scene image = DNA block + scene prompt + reference image(s)
   ↓
STEP 7  Approved scene image → Kling image-to-video (never text-to-video for characters)
```

**Golden rule:** characters only ever enter video **through an approved still image**. Text-to-video invents a new character every time.

---

## 2. Global style block (prepend to every image prompt)

```
STYLE: premium 3D animated family-film style, soft subsurface-scattered fur and
feathers, rounded friendly shapes, toddler proportions with big heads and big
expressive eyes, soft volumetric sunlight, gentle depth of field, warm pastel color
palette, cozy storybook atmosphere, clean silhouettes, high detail, cinematic
lighting, original character design, child-friendly, no text, no watermark.
```

**Negative block** (use where the tool supports negatives, otherwise add "avoid:" at the end):

```
AVOID: realistic animal anatomy, teeth, fangs, claws, scary expressions, human
fingers on bunny/bear/duck, extra limbs, extra ears, distorted eyes, text, logos,
watermark, dark horror lighting, plastic toy look, 2D flat style, anime style,
photorealistic fur, copyrighted characters.
```

---

## 3. Character DNA blocks (copy exactly — never paraphrase)

### NIBBI_DNA
```
Nibbi, a cream-white fluffy baby bunny with toddler proportions (head as big as
body), round chubby pear-shaped body, large round warm brown eyes with two white
catchlights and short soft eyelashes, long upright rounded ears with soft pink
inner ears, small rounded pink nose, small "w"-shaped smile with no teeth, faint
pink blush on cheeks, a small heart-shaped lighter-white fur patch centered on
her chest, a small pastel blue satin bow tie under her chin, round paws without
fingers, small fluffy cotton-ball tail.
```

### BOBO_DNA
```
Bobo, a big round soft brown bear cub about 1.6 times taller than Nibbi, warm
medium brown fur with lighter tan muzzle and belly, small round ears, small kind
dark-chocolate eyes, rounded dark brown nose, gentle closed-mouth smile with no
teeth, wearing a chunky knitted sunny-yellow scarf wrapped once with both ends
hanging in front, round paws with lighter pads, no claws.
```

### DUCKY_DNA
```
Ducky, a small round fluffy sunny-yellow duckling slightly shorter than Nibbi,
soft downy feathers with lighter yellow belly, a tuft of three little feathers on
top of her head, large round dark eyes with two catchlights, rounded soft orange
smiling beak, oversized orange webbed feet, small rounded wings, wearing a small
green satin bow tie.
```

### DINO_DNA
```
Dino, a chubby upright baby dinosaur slightly shorter than Nibbi but wider, smooth
soft mint-green skin with a pale cream-mint belly with subtle horizontal lines,
a row of 5 to 7 soft rounded orange triangular spikes from head to tail tip
getting smaller toward the tail, big round warm brown eyes with two catchlights,
large rounded head with short snout, wide friendly smile with no teeth, short
chubby arms with three rounded fingers, medium-long thick tail with rounded tip.
```

---

## 4. Sheet prompts (ImageGen / ChatGPT image generation)

Generate in **square (1:1)** or **landscape (16:9)** with a **plain light background** (`#F4F4F4` light grey) — plain backgrounds make references cleaner.

### 4.1 Hero image (step 2)
```
[STYLE] Character design hero portrait of [NIBBI_DNA]. Full body, standing,
facing camera at a slight three-quarter angle, happy friendly expression,
paws together, plain light grey studio background, soft even studio lighting,
centered composition. [AVOID]
```
Generate many, choose ONE. Selection criteria: cute at thumbnail size, clear silhouette, distinct from existing IP, eyes look warm (not creepy), bow tie and heart clearly visible.

### 4.2 Turnaround sheet (step 3)
```
[STYLE] Character turnaround model sheet of [NIBBI_DNA], exactly matching the
reference image. Four full-body views in one row on a plain light grey background:
front view, three-quarter view, side profile view, back view. Same scale, same
neutral standing pose, same lighting, evenly spaced, consistent proportions in
every view. [AVOID]
```
*Attach the hero image as reference.* If the tool can't hold 4 views consistently, generate each view separately with the hero image as reference and assemble them in CapCut/Canva.

### 4.3 Expression sheet (step 4)
```
[STYLE] Character expression sheet of [NIBBI_DNA], exactly matching the reference
image. Head and shoulders, 3x3 grid on plain light grey background, nine
expressions: happy, laughing, surprised, curious head tilt, thinking with paw on
chin, sleepy, sad with drooping ears, proud, singing with open mouth. Same
design, same lighting in every panel. [AVOID]
```

### 4.4 Pose / action sheet
```
[STYLE] Character pose sheet of [NIBBI_DNA], exactly matching the reference image.
Six full-body poses on plain light grey background: waving, hopping with both
feet, dancing with arms up, sitting, pointing at something, waving goodbye.
Consistent design and proportions in every pose. [AVOID]
```
Signature actions per character (must be on their pose sheet):
- Nibbi: ear-wiggle (ears tilted), two-footed hop
- Bobo: arms-wide hug, sitting with berries
- Ducky: splash-spin with wings out, dancing
- Dino: happy stomp, proud pose with chest out

### 4.5 Group lineup — scale lock (step 5)
```
[STYLE] Character lineup of four friends standing side by side on a plain light
grey background, full body, front view, all smiling and waving, showing correct
relative height. From left to right: [DINO_DNA] [NIBBI_DNA] [BOBO_DNA] [DUCKY_DNA].
Bobo is the tallest, Nibbi medium height, Dino slightly shorter than Nibbi, Ducky
the smallest. [AVOID]
```
Attach all four hero images as references if the tool allows multiple references. If the group shot drifts, compose the lineup manually from the single images (cut-outs in Canva/CapCut) — a manual composite is a perfectly valid master reference.

### 4.6 Environment references (Clover Hollow)
Generate each location **empty** (no characters) as reusable backgrounds:
```
[STYLE] Empty environment background, Clover Hollow: a sunny pastel meadow valley
with rolling soft green hills, a sparkling stream, a giant friendly oak tree with
a wooden swing, round pastel flowers, soft morning sunlight, wide shot, 16:9,
no characters. [AVOID]
```
Variants: Nibbi's Burrow (round wooden door in grassy hill, interior with warm lamplight), Splashy Pond, Bobo's Berry Patch, Dino's Sandy Dig, Rainbow Hill. Also do each in **9:16** for Shorts.

---

## 5. Scene prompt formula (every production image from Stage 2 on)

```
[STYLE] + [CHARACTER_DNA for each character in shot] + 
SCENE: <location> + ACTION: <what they do> + EXPRESSION: <emotion> +
CAMERA: <shot size, angle> + LIGHT: <time of day> + FORMAT: <16:9 or 9:16> + [AVOID]
+ reference images: hero image(s) of each character in shot (+ location reference)
```

Rules:
- **Max. 2 characters per generated image.** For 3–4 characters, generate separately and composite, or use a wide shot where small inconsistencies are less visible.
- Keep action simple in the still; motion is added in Kling.
- Always generate the still in the **final aspect ratio**.

---

## 6. File system & versioning

```
NibbiAndFriends/
├── 00_brand/            logo, fonts (+license), palette, audio logo
├── 01_characters/
│   ├── bibi/
│   │   ├── NIBBI_hero_v1.0.png          ← THE master reference
│   │   ├── NIBBI_turnaround_v1.0.png
│   │   ├── NIBBI_expressions_v1.0.png
│   │   ├── NIBBI_poses_v1.0.png
│   │   └── _rejected/                  ← keep, don't delete (shows what to avoid)
│   ├── bobo/  ducky/  dino/
│   └── GROUP_lineup_v1.0.png
├── 02_environments/     LOC_bigoak_16x9_v1.png, LOC_bigoak_9x16_v1.png ...
├── 03_prompts/          DNA blocks (this document), working prompts per video
├── 04_episodes/
│   └── E001_rainbow_color_song/
│       ├── audio/  stills/  clips/  edit/  thumbnail/  export/
└── 05_licenses/         screenshots of plan/terms on the day you subscribe
```

Naming: `CHAR_type_vMAJOR.MINOR` — a **major** version change (v2.0) means the design changed and every old sheet is outdated. Avoid this after the first ~10 published videos.

**[ACTION]** Save the **date + screenshot of each tool's terms of service and your active plan** in `05_licenses/` when you subscribe. If a licensing question ever comes up (YouTube claim, sponsor, merch), this is your evidence.

---

## 7. Consistency QA checklist (check every still before animating)

| # | Check | Nibbi | Bobo | Ducky | Dino |
|---|---|---|---|---|---|
| 1 | Correct main color | cream | brown | yellow | mint |
| 2 | Accessory present & correct color | blue bow tie | yellow scarf | green bow tie | orange spikes |
| 3 | Signature marking | heart on chest | lighter muzzle | head tuft (3) | belly lines |
| 4 | Eye color & catchlights | brown, 2 | dark, 1 | dark, 2 | brown, 2 |
| 5 | No teeth / claws | ✔ | ✔ | ✔ | ✔ |
| 6 | Correct limb count / no extra ears | ✔ | ✔ | ✔ | ✔ |
| 7 | Relative height correct (if group) | 1.0 | 1.6 | 0.8 | 0.9 |
| 8 | Still recognizable at thumbnail size | ✔ | ✔ | ✔ | ✔ |

**Rule:** 2+ failures → regenerate. 1 small failure → fix with inpainting/edit, or keep only if invisible at normal playback size. After Kling animation, check again: faces melting, ears multiplying, bow tie changing color → cut the clip or regenerate.

---

## 8. Your next practical steps (Stage 1 execution)

1. **[ACTION]** Do the free trademark search (see Brand Identity §0).
2. Generate Nibbi hero candidates (aim for ~30), pick one. Repeat for the other three.
3. Build turnaround + expression + pose sheets for **Nibbi first**, then the others.
4. Build the group lineup and lock **v1.0**.
5. Generate Clover Hollow backgrounds — at minimum **Big Oak** and **Rainbow Hill** (needed for the first video).
6. Reverse-image-search the four hero images for accidental similarity.

When the hero images exist, share them back — I'll review on-model quality and adjust the DNA blocks to match what the tool actually produced (the DNA text should describe the *approved* image, not the other way round).

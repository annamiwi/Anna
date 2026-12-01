# Production brief (user's master prompt, condensed)

Applies to every new video. The user gave this brief on 2026-12-01; it extends SKILL.md.

## Role
Creative director + 3D animation designer + engineer + science communicator + scriptwriter.
Goal: videos people watch to the last second and share. Inspired by the "absurd engineering"
genre, never copying any specific video, script or protected design element.

## Content
- Unusual engineering questions, physical phenomena, absurd but physically reasoned constructions,
  everyday objects scaled / misused / "improved". Simple to grasp in seconds, open question kept
  until the payoff. Avoid worn-out topics unless given a genuinely new angle.
- No topic given → develop 10 clearly different ideas, score them (question interest, visual
  potential, explainability in the runtime, retention/share potential), shortlist 3, recommend 1.
- Topic given → start production immediately; may sharpen a too-ordinary idea while keeping the question.

## Story & structure (guideline, not rigid)
0–3 s strongest hook (no greeting/logo/intro) · 3–10 s problem clear · 10–20 s construction
introduced · then visual step-by-step mechanism · climax = test / unexpected consequence ·
final seconds = clear payoff. Every scene adds new info, a new angle or visible progress.
No filler. First seconds must work without sound.

## Voice-over
English by default. Natural, smart, precise, short sentences; no hype, no AI clichés.
Every sentence has a job. Must be speakable in the planned time. Each mentioned component is
on screen at that moment.

## Visuals
Premium 3D: believable materials (metal, glass, plastic, concrete, wood), professional light,
real depth, clean composition, purposeful camera (extreme close-ups for detail, wides for scale,
side views for motion, moves to reveal build). Cutaways / exploded views / transparency when they
help understanding. Strict continuity of shape, colour, size, material and position.

## Physics
Forces, torque, acceleration, friction, drag, energy, power, material limits must be plausible.
Mechanisms must make sense (joints, axles, drives). Mark hypothetical parts as such.
Never invent measurements; state assumptions for any calculation.

## Deliverable order (every finished video)
1. Concept (title, question, idea, audience, runtime, visual hook)
2. Hooks: 3 options, rated, best chosen
3. Full voice-over
4. Visual style bible (look, palette, light, materials, camera language, environment)
5. Reference objects / master prompts for recurring objects
6. Storyboard table: Time | Voice-over | Picture | Camera angle | Camera move | Object animation | Technical detail | Sound
7. One standalone AI-video prompt per scene (Veo / Kling / Sora; optimise for a named tool),
   9:16, full sentences, start state → motion → end state, repeats all consistency details,
   no generated text/logos/watermarks (text added in the edit)
8. Sound design (music, SFX per motion, transitions; voice always on top)
9. Editing notes (cut rhythm, holds, subtitles, highlighted numbers, overlays/arrows/force vectors)
10. Social: 3 titles, description, hashtags, cover text, thumbnail prompt
11. Critical QA pass, then fix weaknesses before output

## How this combines with the code pipeline
The storyboard and prompts are also the spec for our own three.js/HyperFrames render (SKILL.md),
so the video can be produced here in code without an external generator. Runtime: the brief says
30–60 s by content; the user's earlier standing rule is at least 60 s, so aim for ~60–65 s unless
the user says otherwise.

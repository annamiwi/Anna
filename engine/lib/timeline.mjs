// Turns voice timing into the edit: shots (hard cuts on phrase starts), subtitle
// chunks (1-5 words, hidden during pauses) and the end card.

/** split a segment's words into subtitle cards like the references */
export function chunkWords(words, { maxWords = 4, maxChars = 24 } = {}) {
  const chunks = [];
  let cur = [];
  const len = (arr) => arr.map((w) => w.text).join(' ').length;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (cur.length && (cur.length >= maxWords || len([...cur, w]) > maxChars)) {
      chunks.push(cur);
      cur = [];
    }
    cur.push(w);
    // break after punctuation if the card already has >= 2 words and more follow
    if (/[,;:.!?]$/.test(w.text) && cur.length >= 2 && i < words.length - 1 && words.length - 1 - i >= 2) {
      chunks.push(cur);
      cur = [];
    }
  }
  if (cur.length) {
    // avoid a lonely 1-word tail card: merge into previous if it fits
    const prev = chunks.at(-1);
    if (cur.length === 1 && prev && len([...prev, ...cur]) <= maxChars + 6 && prev.length < 5) prev.push(...cur);
    else chunks.push(cur);
  }
  return chunks;
}

export function buildTimeline({ script, segments, cutLead = 0.08, tail = 1.8, endcard, maxShot = 1.35, minShot = 0.55 }) {
  const segById = Object.fromEntries(segments.map((s) => [s.id, s]));
  // shots
  const shots = [];
  let lastKey = null;
  for (const item of script) {
    const seg = segById[item.id];
    if (!seg) continue;
    const key = item.shot || lastKey;
    if (key !== lastKey) {
      const start = shots.length === 0 ? 0 : Math.max(shots.at(-1).start + 0.4, seg.start - cutLead + (item.cutOffset || 0));
      shots.push({ key, start, firstSeg: item.id });
      lastKey = key;
    }
  }
  const lastSeg = segments.at(-1);
  const duration = +(lastSeg.end + tail).toFixed(3);
  shots.forEach((s, i) => (s.end = i < shots.length - 1 ? shots[i + 1].start : duration));

  // attention-span rule: no picture lasts longer than ~maxShot seconds. Long shots are split at word
  // starts into sub-cuts; each piece keeps the parent's clock (animation continues) but the director
  // gives it a different camera angle (punch-in / side switch), like a fast-cut edit.
  const words = segments.flatMap((g) => g.words.map((w) => w.start - 0.04));
  const pieces = [];
  for (const sh of shots) {
    const len = sh.end - sh.start;
    const n = Math.max(1, Math.round(len / maxShot + 0.15));
    const cuts = [];
    for (let k = 1; k < n; k++) {
      const ideal = sh.start + (len * k) / n;
      const cand = words.filter((w) => w > sh.start + minShot && w < sh.end - minShot && (!cuts.length || w > cuts.at(-1) + minShot));
      if (!cand.length) break;
      cuts.push(cand.reduce((b, w) => (Math.abs(w - ideal) < Math.abs(b - ideal) ? w : b)));
    }
    const bounds = [sh.start, ...cuts, sh.end];
    for (let k = 0; k < bounds.length - 1; k++) pieces.push({ key: sh.key, start: +bounds[k].toFixed(3), end: +bounds[k + 1].toFixed(3), sub: k, subCount: bounds.length - 1, parentStart: sh.start, parentEnd: sh.end, firstSeg: sh.firstSeg });
  }

  // subtitles
  const chunks = [];
  segments.forEach((seg, si) => {
    const nextSegStart = segments[si + 1]?.start ?? duration;
    const groups = chunkWords(seg.words);
    groups.forEach((g, gi) => {
      const start = g[0].start - 0.03;
      const nextStart = groups[gi + 1]?.[0].start;
      const end = nextStart !== undefined ? nextStart - 0.03 : Math.min(seg.end + 0.18, nextSegStart - 0.05);
      chunks.push({ text: g.map((w) => w.text).join(' '), start: +start.toFixed(3), end: +end.toFixed(3) });
    });
  });

  let ec = null;
  if (endcard) {
    const s = endcard.at ? segById[endcard.at] : null;
    ec = { ...endcard, start: s ? s.start - 0.05 : duration - 3 };
  }
  return { duration, shots: pieces, scenes: shots, segments, chunks, endcard: ec };
}

/** resolve sfx cues ({at:segId, word?, offset?, sound, gain}) to absolute times */
export function resolveSfx(cues, segments) {
  const byId = Object.fromEntries(segments.map((s) => [s.id, s]));
  return (cues || []).map((c) => {
    const s = byId[c.at];
    if (!s) throw new Error('sfx cue references unknown segment ' + c.at);
    const base = c.word !== undefined && s.words[c.word] ? s.words[c.word].start : c.from === 'end' ? s.end : s.start;
    return { ...c, time: base + (c.offset || 0) };
  });
}

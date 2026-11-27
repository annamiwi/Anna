// 2D overlay composited on top of the 3D frame: subtitles + end card.
// Subtitle spec measured from the references (1080x1920):
//   * single line, centred, baseline ≈ y 1440 (75% height) – sits over the lower body, never at the very bottom
//   * white, heavy geometric sans (Inter 800), ~64 px, slightly tight tracking
//   * thin dark outline (~7 px) + soft drop shadow, no background box
//   * 1-5 words per card, hard pop-in/out (no fade), hidden during pauses
//   * auto-shrinks when a chunk is long (reference shrinks "and so are your trousers.")
export const SUB = { y: 1440, size: 64, minSize: 46, maxWidth: 900, stroke: 8 };

export function drawSubtitle(x, text, W) {
  if (!text) return;
  let size = SUB.size;
  x.font = `800 ${size}px Inter`;
  while (x.measureText(text).width > SUB.maxWidth && size > SUB.minSize) {
    size -= 2;
    x.font = `800 ${size}px Inter`;
  }
  x.textAlign = 'center';
  x.textBaseline = 'alphabetic';
  if ('letterSpacing' in x) x.letterSpacing = `${-0.02 * size}px`;
  x.lineJoin = 'round';
  x.save();
  x.shadowColor = 'rgba(0,0,0,0.55)';
  x.shadowBlur = 14;
  x.shadowOffsetY = 4;
  x.strokeStyle = 'rgba(10,10,10,0.95)';
  x.lineWidth = SUB.stroke * (size / SUB.size);
  x.strokeText(text, W / 2, SUB.y);
  x.restore();
  x.fillStyle = '#ffffff';
  x.fillText(text, W / 2, SUB.y);
  if ('letterSpacing' in x) x.letterSpacing = '0px';
}

const easeOutBack = (u, s = 2.2) => 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2);
const cl = (u) => Math.max(0, Math.min(1, u));

/**
 * End card (original design – NOT the reference's "tycoon" card):
 * brand title pops in with overshoot, then a "question" pill and a follow pill slide up.
 * cfg: { title, line1, line2, colors }
 */
export function drawEndCard(x, t, W, H, cfg) {
  const title = cfg.title || 'OVER-ENGINEERED';
  const c = cfg.colors || { top: '#ffe14d', bottom: '#ff8a1f', outline: '#3a1600', pill: '#1c7cff', pill2: '#ffffff' };
  // dim vignette so the card reads
  x.fillStyle = `rgba(0,0,0,${0.28 * cl(t / 0.3)})`;
  x.fillRect(0, 0, W, H);

  // title pop
  const s = easeOutBack(cl(t / 0.45));
  x.save();
  x.translate(W / 2, 330);
  x.rotate((-3 * Math.PI) / 180);
  x.scale(s, s);
  x.font = '400 132px "Luckiest Guy"';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  const words = title.split(' ');
  const lines = words.length > 1 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [title];
  lines.forEach((ln, i) => {
    const y = (i - (lines.length - 1) / 2) * 130;
    let fs = 132;
    while (x.measureText(ln).width > 960 && fs > 70) { fs -= 4; x.font = `400 ${fs}px "Luckiest Guy"`; }
    x.lineJoin = 'round';
    x.lineWidth = 26; x.strokeStyle = c.outline; x.strokeText(ln, 0, y + 8);
    x.lineWidth = 22; x.strokeText(ln, 0, y);
    const g = x.createLinearGradient(0, y - 60, 0, y + 60);
    g.addColorStop(0, c.top); g.addColorStop(1, c.bottom);
    x.fillStyle = g; x.fillText(ln, 0, y);
    x.font = '400 132px "Luckiest Guy"';
  });
  x.restore();

  // pills slide up with stagger
  const pill = (text, y, delay, bg, fg) => {
    const u = cl((t - delay) / 0.4);
    if (u <= 0) return;
    const k = easeOutBack(u, 1.6);
    x.save();
    x.translate(W / 2, y + (1 - k) * 140);
    x.globalAlpha = cl(u * 2);
    x.font = '800 58px Inter';
    const w = Math.min(960, x.measureText(text).width + 110), h = 112;
    x.shadowColor = 'rgba(0,0,0,0.35)'; x.shadowBlur = 20; x.shadowOffsetY = 8;
    x.fillStyle = bg;
    roundRect(x, -w / 2, -h / 2, w, h, 56); x.fill();
    x.shadowColor = 'transparent';
    x.lineWidth = 6; x.strokeStyle = 'rgba(255,255,255,0.9)';
    roundRect(x, -w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 48); x.setLineDash([18, 12]); x.stroke(); x.setLineDash([]);
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(text, 0, 4, w - 80);
    x.restore();
  };
  if (cfg.line1) pill(cfg.line1, 560, 0.35, c.pill, '#ffffff');
  if (cfg.line2) pill(cfg.line2, 700, 0.6, c.pill2, '#111111');
}

function roundRect(x, X, Y, w, h, r) {
  x.beginPath();
  x.moveTo(X + r, Y);
  x.arcTo(X + w, Y, X + w, Y + h, r);
  x.arcTo(X + w, Y + h, X, Y + h, r);
  x.arcTo(X, Y + h, X, Y, r);
  x.arcTo(X, Y, X + w, Y, r);
  x.closePath();
}

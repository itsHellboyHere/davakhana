// Draws the printed artwork of a pack on a 2D canvas.
const FONT = '"Anek Latin Pack"';
const font = (px, w = 700) => `${w} ${px}px ${FONT}`;

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

function fit(ctx, text, max, start, weight) {
  let px = start;
  do { ctx.font = font(px, weight); px -= 2; } while (ctx.measureText(text).width > max && px > 12);
  return px + 2;
}

function art(ctx, W, H, p) {
  const { main, accent, layout } = p.pack3d;
  const tall = H > W * 0.85;
  if (layout === 'band') {
    ctx.fillStyle = main; ctx.fillRect(0, H * 0.79, W, H * 0.21);
    ctx.fillStyle = accent; ctx.fillRect(0, H * 0.755, W, H * 0.035);
  } else if (layout === 'corner') {
    const x = W, y = tall ? H : 0, r = tall ? Math.min(W * 0.95, H * 0.52) : H * 0.94;
    ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.fillStyle = main; ctx.beginPath(); ctx.arc(x, y, r * 0.78, 0, 7); ctx.fill();
  } else if (layout === 'wave') {
    const y0 = tall ? (H < W * 1.15 ? 0.8 : 0.66) : 0.8;
    const wave = (dy, col) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, H * (y0 + 0.16 + dy));
      ctx.bezierCurveTo(W * 0.35, H * (y0 + 0.3 + dy), W * 0.6, H * (y0 - 0.22 + dy), W, H * (y0 - 0.06 + dy));
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    };
    wave(-0.07, accent); wave(0, main);
  } else if (layout === 'split') {
    if (tall) { ctx.fillStyle = main; ctx.fillRect(0, H * 0.68, W, H * 0.32); ctx.fillStyle = accent; ctx.fillRect(W * 0.7, H * 0.68, W * 0.3, H * 0.32); }
    else { ctx.fillStyle = main; ctx.fillRect(W * 0.8, 0, W * 0.2, H); ctx.fillStyle = accent; ctx.fillRect(W * 0.8, H * 0.6, W * 0.2, H * 0.4); }
  } else {
    const x = tall ? W * 0.5 : W * 0.93, y = tall ? H * 0.98 : H * 0.88, r = tall ? Math.min(W * 0.62, H * 0.42) : H * 0.62;
    ctx.fillStyle = accent; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffffffaa'; ctx.beginPath(); ctx.arc(x, y, r * 0.78, 0, 7); ctx.fill();
    ctx.fillStyle = main; ctx.beginPath(); ctx.arc(x, y, r * 0.56, 0, 7); ctx.fill();
  }
}

export function drawFront(p, w, h, scale = 90) {
  const W = Math.round(w * scale), H = Math.round(h * scale);
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
  art(ctx, W, H, p);
  const { main } = p.pack3d;
  const pad = Math.min(W, H) * 0.1;
  let x = pad;
  if (p.rx) { ctx.fillStyle = '#d61f2c'; ctx.fillRect(pad * 0.45, 0, Math.max(5, W * 0.009), H); x = pad * 1.05; }
  const tall = H > W * 0.85;
  const max = tall ? W - x - pad * 0.7 : W * (p.pack3d.layout === 'corner' ? 0.6 : 0.74) - x;
  const parts = p.name.includes(' + ') ? p.name.split(' + ').map((s, i, a) => i < a.length - 1 ? s + ' +' : s)
    : (tall && p.name.includes(' ') ? p.name.split(' ') : [p.name]);
  const lines = parts.length > 2 ? [parts.slice(0, -1).join(' '), parts.at(-1)] : parts;
  const start = tall ? W * 0.24 : H * (lines.length > 1 ? 0.17 : p.rx ? 0.21 : 0.25);
  const px = Math.min(...lines.map((l) => fit(ctx, l, max, start, 750)));
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  let y = pad + px * 0.85;
  if (p.rx) { ctx.font = font(px * 0.5, 700); ctx.fillStyle = '#d61f2c'; ctx.fillText('Rx', x, y - px * 0.3); y += px * 0.62; }
  ctx.fillStyle = main; ctx.font = font(px, 750);
  lines.forEach((l) => { ctx.fillText(l, x, y); y += px * 0.98; });
  const label = { tablet: 'Tablets', capsule: 'Capsules', syrup: 'Syrup', gel: 'Gel', ointment: 'Ointment', cream: 'Cream', injection: 'Injection', drops: 'Drops', sachet: 'Oral salts', liquid: 'Liquid' }[p.form];
  const sub = Math.min(Math.max(px * 0.5, H * 0.045), fit(ctx, `${label} ${p.strength}`, max, px * 0.62, 600));
  ctx.fillStyle = '#1b2440'; ctx.font = font(sub, 600);
  ctx.fillText(`${label} ${p.strength}`, x, y); y += sub * 1.15;
  ctx.font = font(sub * 0.72, 450); ctx.fillStyle = '#4b546e'; ctx.fillText(p.pack, x, y);
  // maker, on the printed colour when there is one under it
  const onColour = ['band', 'wave', 'split'].includes(p.pack3d.layout) && (tall || p.pack3d.layout !== 'split');
  ctx.font = font(sub * 0.7, 600); ctx.fillStyle = onColour ? '#fff' : '#1b2440';
  const mw = ctx.measureText(p.maker).width;
  if (!(tall && ['sun', 'corner'].includes(p.pack3d.layout)) || onColour) {
    ctx.textAlign = onColour && p.pack3d.layout === 'wave' && !tall ? 'right' : 'left';
    ctx.fillText(p.maker, ctx.textAlign === 'right' ? W - pad : x, H - pad * 0.7);
  }
  return c;
}

export function drawSide(p, w, h, vertical, scale = 60) {
  const W = Math.round(w * scale), H = Math.round(h * scale);
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = p.pack3d.main; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = p.pack3d.accent; ctx.fillRect(0, H * 0.93, W, H * 0.07);
  ctx.save(); ctx.translate(W / 2, H / 2);
  if (vertical) ctx.rotate(-Math.PI / 2);
  const len = (vertical ? H : W) * 0.8, thick = (vertical ? W : H) * 0.42;
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  fit(ctx, p.name, len, thick, 700); ctx.fillText(p.name, 0, 0);
  ctx.restore();
  return c;
}

export function drawFoil(p, w, h, scale = 80) {
  const W = w * scale, H = h * scale;
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = '#dfe3ea'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = p.pack3d.main; ctx.font = font(26, 650);
  for (let y = 24, r = 0; y < H + 30; y += 46, r++) for (let x = -(r % 2) * 90; x < W; x += ctx.measureText(p.name).width + 50) ctx.fillText(p.name, x, y);
  return c;
}

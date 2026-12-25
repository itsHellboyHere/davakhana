// Pictures for medicines added in the admin.
const SIZE = 480;

function blank() {
  const c = document.createElement('canvas');
  c.width = c.height = SIZE;
  return [c, c.getContext('2d')!] as const;
}

/** Shrinks an uploaded photo so it loads fast. */
export async function shrinkPhoto(file: File) {
  const img = await createImageBitmap(file);
  const [c, ctx] = blank(), k = Math.min(SIZE / img.width, SIZE / img.height);
  ctx.drawImage(img, (SIZE - img.width * k) / 2, (SIZE - img.height * k) / 2, img.width * k, img.height * k);
  return c.toDataURL('image/webp', 0.82);
}

const colours: Record<string, [string, string]> = {
  'fever-pain': ['#1f4fd8', '#ffb800'], 'cold-allergy': ['#0b8f8a', '#9be7d8'], stomach: ['#e8590c', '#ffd43b'],
  'sugar-heart': ['#5f3dc4', '#d0bfff'], infection: ['#7a1fa2', '#ff6fae'], vitamins: ['#2f9e44', '#ffe066'],
};

/** No photo yet: draw a plain carton with the medicine's name on it. */
export function drawPack(m: { name: string; strength: string; pack: string; category: string; rx: boolean }) {
  const [c, x] = blank(), [main, accent] = colours[m.category] ?? colours.stomach;
  const font = getComputedStyle(document.body).fontFamily;
  const W = 330, H = 176;
  x.fillStyle = 'rgb(16 25 74 / 0.16)'; x.beginPath(); x.moveTo(110, 356); x.lineTo(432, 298); x.lineTo(462, 312); x.lineTo(150, 372); x.fill();
  x.fillStyle = main; // side and top
  x.beginPath(); x.moveTo(84, 180); x.lineTo(56, 160); x.lineTo(56, 330); x.lineTo(84, 356); x.fill();
  x.globalAlpha = 0.86; x.beginPath(); x.moveTo(84, 180); x.lineTo(56, 160); x.lineTo(376, 104); x.lineTo(414, 122); x.fill(); x.globalAlpha = 1;
  x.save(); x.transform(1, -0.176, 0, 1, 84, 180);
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
  x.fillStyle = accent; x.fillRect(0, H * 0.74, W, 8);
  x.fillStyle = main; x.fillRect(0, H * 0.78, W, H * 0.22);
  if (m.rx) { x.fillStyle = '#d61f2c'; x.fillRect(8, 0, 4, H); }
  let px = 44;
  do { x.font = `750 ${px}px ${font}`; px -= 1; } while (x.measureText(m.name).width > W - 44 && px > 13);
  x.fillStyle = main; x.fillText(m.name, 24, 58);
  x.fillStyle = '#1b2440'; x.font = `600 20px ${font}`; x.fillText(m.strength, 24, 88);
  x.fillStyle = '#4b546e'; x.font = `450 16px ${font}`; x.fillText(m.pack, 24, 111);
  x.restore();
  return c.toDataURL('image/webp', 0.9);
}

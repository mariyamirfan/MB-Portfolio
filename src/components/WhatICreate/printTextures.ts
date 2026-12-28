function createCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  return [canvas, ctx];
}

function drawCommonPaperFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  indexText: string,
  subtitle: string
) {
  // Charcoal-obsidian archival paper stock
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#191d28');
  bg.addColorStop(0.55, '#11141c');
  bg.addColorStop(1, '#0b0d13');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle ambient studio spotlight
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.45, w * 0.52);
  glow.addColorStop(0, 'rgba(126, 196, 178, 0.14)');
  glow.addColorStop(0.45, 'rgba(201, 206, 216, 0.05)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural dot matrix
  ctx.fillStyle = 'rgba(201, 206, 216, 0.12)';
  const step = 36;
  for (let x = 48; x < w - 40; x += step) {
    for (let y = 48; y < h - 40; y += step) {
      ctx.fillRect(x, y, 1.5, 1.5);
    }
  }

  // Crisp metallic inset print border & corner crop ticks
  const inset = 22;
  ctx.strokeStyle = 'rgba(229, 233, 242, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);

  // Corner registration ticks
  const tick = 14;
  ctx.strokeStyle = 'rgba(126, 196, 178, 0.65)';
  ctx.lineWidth = 2;
  const corners: [number, number, number, number][] = [
    [inset, inset, 1, 1],
    [w - inset, inset, -1, 1],
    [inset, h - inset, 1, -1],
    [w - inset, h - inset, -1, -1]
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * tick);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * tick, cy);
    ctx.stroke();
  }

  // Top index & caption
  ctx.fillStyle = '#c9ced8';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.textBaseline = 'top';
  ctx.fillText(indexText, 44, 42);

  ctx.fillStyle = 'rgba(201, 206, 216, 0.72)';
  ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(subtitle, w - 44, 43);
  ctx.textAlign = 'left';
}

let cachedWebPrint: string | null = null;
let cachedGraphicPrint: string | null = null;

export function getWebDevelopmentPrintSrc(): string {
  if (cachedWebPrint) return cachedWebPrint;
  const setup = createCanvas(960, 580);
  if (!setup) return '';
  const [canvas, ctx] = setup;
  const w = canvas.width;
  const h = canvas.height;

  drawCommonPaperFrame(ctx, w, h, '01', 'WEB ARCHITECTURE');

  const cx = w * 0.5;
  const cy = h * 0.53;

  // Isometric stacked architecture planes
  const planes = [
    { dy: 44, rx: 230, ry: 92, fill: 'rgba(17, 20, 29, 0.86)', stroke: 'rgba(201, 206, 216, 0.25)', dash: true },
    { dy: 0, rx: 210, ry: 84, fill: 'rgba(22, 26, 37, 0.84)', stroke: 'rgba(201, 206, 216, 0.36)', dash: false },
    { dy: -46, rx: 186, ry: 74, fill: 'rgba(28, 33, 47, 0.92)', stroke: 'rgba(243, 244, 247, 0.58)', dash: false }
  ];

  for (const p of planes) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy + p.dy - p.ry);
    ctx.lineTo(cx + p.rx, cy + p.dy);
    ctx.lineTo(cx, cy + p.dy + p.ry);
    ctx.lineTo(cx - p.rx, cy + p.dy);
    ctx.closePath();
    ctx.fillStyle = p.fill;
    ctx.fill();
    if (p.dash) ctx.setLineDash([6, 6]);
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  // Crosshair & focal node on top plane
  const topY = cy - 46;
  ctx.strokeStyle = 'rgba(201, 206, 216, 0.32)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(cx - 110, topY);
  ctx.lineTo(cx + 110, topY);
  ctx.moveTo(cx, topY - 46);
  ctx.lineTo(cx, topY + 46);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, topY, 26, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(126, 196, 178, 0.65)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, topY, 7, 0, Math.PI * 2);
  ctx.fillStyle = '#7ec4b2';
  ctx.fill();

  // Bottom editorial line
  ctx.fillStyle = 'rgba(243, 244, 247, 0.85)';
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('RESPONSIVE SYSTEMS · FULL-STACK CRAFT', 44, h - 60);

  cachedWebPrint = canvas.toDataURL('image/png');
  return cachedWebPrint;
}

export function getGraphicDesignPrintSrc(): string {
  if (cachedGraphicPrint) return cachedGraphicPrint;
  const setup = createCanvas(960, 580);
  if (!setup) return '';
  const [canvas, ctx] = setup;
  const w = canvas.width;
  const h = canvas.height;

  drawCommonPaperFrame(ctx, w, h, '02', 'VISUAL IDENTITY');

  const cx = w * 0.5;
  const cy = h * 0.52;

  // Construction axes & diagonals
  ctx.strokeStyle = 'rgba(201, 206, 216, 0.16)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(140, cy);
  ctx.lineTo(w - 140, cy);
  ctx.moveTo(cx, 95);
  ctx.lineTo(cx, h - 95);
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([5, 6]);
  ctx.beginPath();
  ctx.moveTo(cx - 190, cy - 150);
  ctx.lineTo(cx + 190, cy + 150);
  ctx.moveTo(cx + 190, cy - 150);
  ctx.lineTo(cx - 190, cy + 150);
  ctx.stroke();
  ctx.restore();

  // Primary concentric dark orbital disc
  ctx.beginPath();
  ctx.arc(cx - 34, cy, 128, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(18, 21, 30, 0.9)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(243, 244, 247, 0.5)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx - 34, cy, 86, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(201, 206, 216, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Intersecting tangent circle with accent arc
  ctx.beginPath();
  ctx.arc(cx + 68, cy - 14, 92, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(14, 16, 23, 0.72)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx + 68, cy - 14, 92, -Math.PI * 0.5, 0);
  ctx.strokeStyle = '#7ec4b2';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Rotated diamond focal plane
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = 'rgba(22, 26, 36, 0.94)';
  ctx.strokeStyle = 'rgba(243, 244, 247, 0.65)';
  ctx.lineWidth = 1.8;
  ctx.fillRect(-32, -32, 64, 64);
  ctx.strokeRect(-32, -32, 64, 64);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(cx, cy, 7, 0, Math.PI * 2);
  ctx.fillStyle = '#7ec4b2';
  ctx.fill();

  // Bottom editorial line
  ctx.fillStyle = 'rgba(243, 244, 247, 0.85)';
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('BRANDING · EDITORIAL GRAPHICS · FORM', 44, h - 60);

  cachedGraphicPrint = canvas.toDataURL('image/png');
  return cachedGraphicPrint;
}

// Canvas charts drawn with plain 2D canvas, no library.
// drawDonut: spending share per category. drawBars: monthly income vs
// expenses. Both scale for devicePixelRatio so they stay crisp.

function setupCanvas(canvas, width, height) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export function drawDonut(canvas, slices, centerLabel, centerValue) {
  const W = 300;
  const H = 300;
  const ctx = setupCanvas(canvas, W, H);
  const cx = W / 2;
  const cy = H / 2;
  const outer = 118;
  const inner = 72;
  const total = slices.reduce((s, x) => s + x.value, 0);
  if (total <= 0) {
    ctx.fillStyle = '#888';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No spending yet', cx, cy);
    return;
  }
  let angle = -Math.PI / 2;
  for (const s of slices) {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    angle += sweep;
  }
  // Punch the hole.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  // Centre text.
  ctx.fillStyle = '#1d2733';
  ctx.font = '600 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(centerLabel, cx, cy - 8);
  ctx.font = '700 20px system-ui, sans-serif';
  ctx.fillText(centerValue, cx, cy + 16);
}

export function drawBars(canvas, months) {
  const W = 560;
  const H = 240;
  const ctx = setupCanvas(canvas, W, H);
  const padL = 56;
  const padB = 28;
  const padT = 12;
  const maxV = Math.max(...months.flatMap((m) => [m.income, m.expenses])) * 1.1;
  const chartW = W - padL - 12;
  const chartH = H - padT - padB;
  const groupW = chartW / months.length;
  const barW = Math.min(42, groupW / 3);

  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#5b6b7a';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const v = (maxV / 4) * i;
    const y = padT + chartH - (chartH * v) / maxV;
    ctx.fillText('$' + Math.round(v / 1000) + 'k', padL - 8, y + 4);
    ctx.strokeStyle = '#e6ebef';
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(W - 12, y);
    ctx.stroke();
  }

  months.forEach((m, i) => {
    const gx = padL + i * groupW + groupW / 2;
    const ih = (chartH * m.income) / maxV;
    const eh = (chartH * m.expenses) / maxV;
    ctx.fillStyle = '#2f6fb2';
    ctx.fillRect(gx - barW - 4, padT + chartH - ih, barW, ih);
    ctx.fillStyle = '#d97b2f';
    ctx.fillRect(gx + 4, padT + chartH - eh, barW, eh);
    ctx.fillStyle = '#1d2733';
    ctx.textAlign = 'center';
    ctx.fillText(m.month, gx, H - 8);
  });

  // Legend.
  ctx.textAlign = 'left';
  ctx.fillStyle = '#2f6fb2';
  ctx.fillRect(padL, 2, 12, 12);
  ctx.fillStyle = '#1d2733';
  ctx.fillText('Income', padL + 18, 12);
  ctx.fillStyle = '#d97b2f';
  ctx.fillRect(padL + 84, 2, 12, 12);
  ctx.fillStyle = '#1d2733';
  ctx.fillText('Expenses', padL + 102, 12);
}

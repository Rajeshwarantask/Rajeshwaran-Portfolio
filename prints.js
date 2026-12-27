// Three ink studies, drawn at a fixed resolution so resizing needs no redraw.
const ink = "#fffbea";
function path(ctx, points, fill) {
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  if (fill) {
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.stroke();
}

function fault(ctx) {
  ctx.lineWidth = 1.45;
  for (let i = 0; i < 84; i++) {
    const line = [];
    for (let x = -10; x <= 610; x += 2) {
      const t = i / 84;
      const crest = Math.exp(-(((x - 340 + 100 * t) / 150) ** 2));
      const signal = Math.sin(x / 49 + t * 5) * 120 + Math.cos(x / 19 - t * 6) * 37;
      line.push([x, 150 + 310 * t + crest * signal + 22 * Math.cos(x / 73 + t * 2)]);
    }
    path(ctx, line);
  }
}

function ledger(ctx, base) {
  ctx.lineWidth = 1.8;
  for (const [x, y, count] of [
    [395, 350, 15],
    [190, 390, 10],
    [334, 460, 6],
  ]) {
    for (let i = 0; i < count; i++) {
      const top = y - i * 16;
      ctx.fillStyle = base;
      ctx.beginPath();
      ctx.ellipse(x, top, 110, 44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (i === count - 1) {
        for (let r = 100; r > 0; r -= 8) {
          ctx.beginPath();
          ctx.ellipse(x, top, r, r * 0.4, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
  }
}

function campus(ctx, base) {
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const x = 300 + 60 * (i - j),
        y = 300 + 30 * (i + j);
      const h =
        30 +
        32 *
          [
            [5, 4, 2, 1],
            [4, 6, 2, 1],
            [3, 2, 3, 1],
            [1, 1, 1, 2],
          ][i][j];
      path(
        ctx,
        [
          [x - 56, y - h],
          [x, y - h - 28],
          [x + 56, y - h],
          [x + 56, y],
          [x, y + 28],
          [x - 56, y],
        ],
        base,
      );
      path(ctx, [
        [x - 56, y - h],
        [x, y - h + 28],
        [x + 56, y - h],
      ]);
      for (let k = 0; k < 56; k += 4)
        path(ctx, [
          [x + k, y + 28 - k / 2],
          [x + k, y + 28 - k / 2 - h],
        ]);
    }
  }
}

document.querySelectorAll(".print canvas").forEach((canvas, index) => {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.width = canvas.height = 1200;
  ctx.scale(2, 2);
  ctx.strokeStyle = ink;
  ctx.fillStyle = "#ffffff40";
  for (let y = 12; y < 600; y += 24) for (let x = 12; x < 600; x += 24) ctx.fillRect(x, y, 1.5, 1.5);
  const draw = [fault, ledger, campus][index];
  draw(ctx, getComputedStyle(canvas.parentElement).backgroundColor);
});

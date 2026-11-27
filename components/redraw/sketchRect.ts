/* Rectangle « à main levée » : coins décalés, traits qui dépassent, côtés légèrement courbés. */

export type Rand = () => number;

/**
 * Chemin SVG d'un rectangle tracé à la main, en coordonnées du document.
 * Plusieurs sous-chemins (un par côté) : le trait est animé avec pathLength=1.
 */
export function sketchRect(x: number, y: number, w: number, h: number, rand: Rand = Math.random): string {
  const jitter = () => (rand() - 0.5) * 3; // ±1,5 px
  const overshoot = () => 4 + rand() * 2; // dépassement de 4 à 6 px
  const bulge = () => (rand() - 0.5) * 3; // courbure légère

  const corners: [number, number][] = [
    [x + jitter(), y + jitter()],
    [x + w + jitter(), y + jitter()],
    [x + w + jitter(), y + h + jitter()],
    [x + jitter(), y + h + jitter()],
  ];

  const parts: string[] = [];
  for (let i = 0; i < 4; i++) {
    const [px, py] = corners[i];
    const [qx, qy] = corners[(i + 1) % 4];
    const dx = qx - px;
    const dy = qy - py;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const o1 = overshoot();
    const o2 = overshoot();
    const sx = px - ux * o1;
    const sy = py - uy * o1;
    const ex = qx + ux * o2;
    const ey = qy + uy * o2;
    const mx = (px + qx) / 2 - uy * bulge();
    const my = (py + qy) / 2 + ux * bulge();
    parts.push(`M${sx.toFixed(1)} ${sy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`);
  }
  return parts.join(" ");
}

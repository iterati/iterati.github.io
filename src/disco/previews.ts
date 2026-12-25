// The canvas toy preview: twinky's cone of lights.
// Both move slowly and steadily; brightness swells and settles, never switches.
import type { Draw } from './motion';

/** twinky: a cone of lights with slow colour waves rolling up it. */
export function twinky(dark: boolean): Draw {
  const N = 90;
  const pts: { h: number; a: number }[] = [];
  for (let i = 0; i < N; i++) pts.push({ h: i / N, a: i * 2.4 });
  return (g, W, H, t) => {
    g.clearRect(0, 0, W, H);
    const cx = W / 2;
    const top = H * 0.1;
    const base = H * 0.9;
    const R = Math.min(W * 0.36, H * 0.34);
    const L = pts
      .map((p) => {
        const r = R * p.h;
        const a = p.a + t * 0.25;
        return {
          x: cx + r * Math.sin(a),
          y: top + (base - top) * p.h - r * 0.18 * Math.cos(a),
          z: Math.cos(a),
          p,
        };
      })
      .sort((u, v) => u.z - v.z);
    for (const q of L) {
      const hue = (q.p.h * 300 - t * 22) % 360;
      const wave = 0.55 + 0.45 * Math.sin(q.p.h * 9 - t * 0.9);
      const s = (2.2 + 2.2 * (q.z + 1)) * (W / 300);
      const glow = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, s * 3.2);
      glow.addColorStop(0, `hsla(${hue},95%,${dark ? 70 : 58}%,${0.85 * wave})`);
      glow.addColorStop(1, `hsla(${hue},95%,60%,0)`);
      g.fillStyle = glow;
      g.beginPath();
      g.arc(q.x, q.y, s * 3.2, 0, 7);
      g.fill();
      g.fillStyle = `hsla(${hue},100%,${dark ? 88 : 62}%,${0.6 + 0.4 * wave})`;
      g.beginPath();
      g.arc(q.x, q.y, s * 0.8, 0, 7);
      g.fill();
    }
  };
}

// They pull gold to themselves like a magnet.
import { Wd, art, at, clamp01, coalT, ez, h1, lerp, line, nugT, pk, rr, sayT } from './mine.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.33 pop 0.83 ding 1.93
  return art(stage, dur, { bg: g => { const q = g.createLinearGradient(0, 0, 0, 1920); q.addColorStop(0, '#e6cf62'); q.addColorStop(1, '#a8862a'); g.fillStyle = q; g.fillRect(0, 0, 1080, 1920); }, fg: (g, t) => { const k = ez((t - 0.23) / 1.4); coalT(g, 540, 800, 210, 'h'); for (let i = 0; i < 26; i++) { const a = i * .2417 * Math.PI, r = lerp(560 + h1(i) * 300, 205 + (i % 3) * 16, clamp01(k * 1.5 - h1(i + 3) * .5)); nugT(g, 540 + Math.cos(a) * r, 800 + Math.sin(a) * r, .42, i); } at(g, 880, 480, pk(t, 0.73), () => { for (const [c, w] of [[INK, 76], ['#e01b1b', 50]]) line(g, [[-70, 80], [-70, -20], [-70, -100, 0, -100], [70, -100, 70, -20], [70, 80]], c, w); for (const s of [-1, 1]) rr(g, s * 70 - 30, 60, 60, 50, 4, '#fff', INK, 11); }, .2); }, items: [sayT('అయస్కాంతం లాగా!', 0, 5.5, 0.73, '#8338ec')] });
}

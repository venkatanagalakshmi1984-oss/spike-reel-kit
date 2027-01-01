// From the stream above, water jumped into the tunnel!
import { Wd, art, boom, cir, clamp01, ez, lerp, line, look, mountT, pk, sayT, tagT } from './atal.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.73 rush 1.93 boom 2.53
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 820, 1.25, () => { mountT(g); const P = [[800, 690], [760, 740, 700, 760], [640, 780, 600, 800], [560, 830, 540, 870]]; line(g, P, INK, 58); line(g, P, '#3aa0ea', 38); for (let i = 0; i < 5; i++) { const q = (i / 5 + t * .7) % 1; cir(g, lerp(790, 560, q), lerp(700, 830, q), 8, '#fff', 0); } const k = ez((t - 1.73) / .5); if (k > 0) { line(g, [[540, 860], [556, 940], [540, 860 + 280 * k]], INK, 70); line(g, [[540, 860], [556, 940], [540, 860 + 280 * k]], '#3aa0ea', 48); const w = clamp01((t - 2.23) / .6) * 330; if (w > 0) { g.fillStyle = '#3aa0ea'; g.fillRect(540 - w, 1080, w * 2, 64); line(g, [[540 - w, 1080], [540 + w, 1080]], '#fff', 8); } } }, 800); tagT(g, 'వాగు', 850, 480, 860, 640, '#2f7fd0', pk(t, 0.63), 72); tagT(g, 'సొరంగం', 200, 960, 290, 1080, '#fff', pk(t, 1.53), 62); }, items: [sayT('పైన వాగు... కింద సొరంగం!', 0, 5.5, 0.83, '#2f7fd0')], shake: [[2.53, .05]] });
}

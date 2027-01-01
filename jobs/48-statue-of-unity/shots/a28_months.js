// To build all this took only about 33 months.
import { Wd, art, at, boom, clamp01, landT, rr, sayT, statT, txtT } from './statue.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.73 boom 2.63
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { const k = clamp01((t - 0.33) / 2.2); statT(g, 330, 1190, .88, { core: clamp01(k * 3.2), cage: k > .3 ? clamp01((k - .3) * 3) : 0, plate: clamp01((k - .6) * 2.6), full: k > .985 ? 1 : 0 }); at(g, 800, 700, 1, () => { rr(g, -190, -200, 380, 400, 30, '#fff', INK, 18); g.save(); g.beginPath(); g.roundRect(-181, -191, 362, 100, 24); g.clip(); g.fillStyle = '#e01b1b'; g.fillRect(-190, -200, 380, 110); g.restore(); for (const X of [-100, 100]) rr(g, X - 14, -240, 28, 84, 12, '#c9d2da', INK, 9); txtT(g, String(Math.max(1, Math.round(33 * k))), 0, 20, 190, INK); txtT(g, 'నెలలు', 0, 142, 62, '#e01b1b'); }); }, items: [sayT('33 నెలల్లోనే!', 0, 5.5, 2.13, '#1f9d4d')], shake: [2.63] });
}

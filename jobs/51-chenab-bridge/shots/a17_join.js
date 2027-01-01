// Step three, joining: the two halves met exactly in the middle.
import { Wd, archT, art, boom, ez, gorgeT, lerp, line, look, sayT } from './chenab.js';
export async function build({ dur = 5.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 whoosh 2.63 boom 4.93 ding 5.13
  return art(stage, dur, { fg: (g, t) => { const z = lerp(1, 1.75, ez((t - 1.83) / 1.2)); look(g, 540, lerp(760, 640, ez((t - 1.83) / 1.2)), z, () => { gorgeT(g); const k = lerp(.74, 1, ez((t - 2.53) / 2.3)); archT(g, k, k); }, 760); if (t > 4.83) for (let i = 0; i < 12; i++) { const a = i * .5236, r = 90 + 150 * ez((t - 4.83) / .4); line(g, [[540 + Math.cos(a) * r, 690 + Math.sin(a) * r], [540 + Math.cos(a) * (r + 60), 690 + Math.sin(a) * (r + 60)]], '#ffe14a', 16); } }, items: [sayT('3. కలపడం', 0, 5.5, 0.33, '#e01b1b', { hide: 3.73 }), sayT('సరిగ్గా మధ్యలో!', 0, 5.5, 3.77, '#1f9d4d')], shake: [4.98] });
}

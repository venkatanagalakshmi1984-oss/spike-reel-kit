// Uncle told aunt: no ring, I'll buy you a ton of rock!
import { Wd, art, boom, boulT, ez, lerp, personD, pk, roomT, sayT, talkT } from './mine.js';
export async function build({ dur = 5.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.07 pop 2.37 boom 4.07
  return art(stage, dur, { bg: g => roomT(g, '#d9f2dc', 1180), fg: (g, t) => { const r = t > 3.97; personD(g, 280, 1200, 560, 'babai', 'h', 'open'); personD(g, 850, 1200, 520, 'pinni', r ? 'a' : t > 2.27 ? 'o' : 'h', r ? 'up' : 'down'); if (r) boulT(g, 570, lerp(200, 1080, ez((t - 3.77) / .35) ** 2), .55, 'j', 0); talkT(g, 'ఉంగరం వద్దు!', 400, 480, pk(t, 2.33, 3.27), -1, 70); talkT(g, '1 టన్ను రాయి\nకొనిస్తా!', 420, 470, pk(t, 3.31), -1, 70); }, items: [sayT('బాబాయ్ ఐడియా!', 0, 5.5, 0.57, '#8338ec')], shake: [4.12] });
}

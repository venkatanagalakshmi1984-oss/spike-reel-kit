// Always put a strong lid on it: it saves children's lives.
import { Wd, art, boom, boreW, cir, ez, heartT, kidT, lerp, line, look, pk, rr, sayT, tagT, tickT } from './bore.js';
export async function build({ dur = 3.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.63 boom 1.03 ding 2.33
  return art(stage, dur, { fg: (g, t) => look(g, 540, 40, 1.15, () => { boreW(g, t, { hole: 900, hw: 56 }); kidT(g, 850, 10 - (t > 1.93 ? Math.abs(Math.sin(t * 8)) * 26 : 0), 250, 'h', t > 1.93 ? 'up' : 'down'); cir(g, 740, -34, 36, '#e01b1b', 10); line(g, [[706, -34], [774, -34]], '#fff', 9); const y = lerp(-420, -14, ez((t - 0.53) / .5) ** 2); rr(g, 440, y - 46, 200, 52, 12, '#59636b', INK, 13); for (const X of [470, 610]) cir(g, X, y - 20, 9, '#ffd23c', 5); tagT(g, 'గట్టి మూత', 300, -170, 470, -40, '#1f9d4d', pk(t, 0.98), 56); tickT(g, 560, -190, 70, pk(t, 1.43)); if (t > 2.28) heartT(g, 850, -310, 46, pk(t, 2.28)); }), items: [sayT('గట్టి మూత పెట్టండి', 0, 5.5, 0.63, '#1f9d4d', { hide: 1.89 }), sayT('పిల్లల ప్రాణాలు కాపాడండి', 0, 5.5, 1.93, '#e01b1b')], shake: [1.08] });
}

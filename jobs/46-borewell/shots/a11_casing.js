// So they lower a big pipe; its name is casing.
import { Wd, art, boreW, ez, lerp, look, pk, rr, sayT, tagT } from './bore.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 1.03 pop 2.68
  return art(stage, dur, { fg: (g, t) => look(g, 540, 170, 1.3, () => { const c = lerp(-120, 424, ez((t - 0.73) / 1.5)); boreW(g, t, { hole: 420, hw: 62 }); if (c > -40) for (const q of [-1, 1]) rr(g, 540 + q * 60 - 13, Math.min(-50, c - 470), 26, c - Math.min(-50, c - 470), 4, '#e9eef2', INK, 9); tagT(g, 'కేసింగ్ పైపు', 765, 170, 604, 190, '#e01b1b', pk(t, 2.68), 50); }), items: [sayT('పెద్ద పైపు దింపుతారు', 0, 5.5, 0.63, '#1f9d4d')] });
}

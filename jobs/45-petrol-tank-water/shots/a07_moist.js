// Two: moisture in the air.
import { Wd, art, bunkW, cir, h1, look, pk, sayT, tagT, tankPath } from './fuel.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.08 pop 1.65
  return art(stage, dur, { fg: (g, t) => look(g, 540, 940, 1.28, () => { bunkW(g, t, { lv: .35 }); g.save(); tankPath(g); g.clip(); for (let i = 0; i < 26; i++) { const x = 170 + ((h1(i) * 760 + t * 30 * (h1(i + 4) - .3)) % 760), y = 815 + h1(i + 9) * 190 + Math.sin(t * 2 + i) * 8; cir(g, x, y, 9, '#8fd0f7', 4, '#3f8fc4'); } g.restore(); tagT(g, 'గాలిలో తేమ', 560, 690, 560, 880, '#2f7fd0', pk(t, 0.81), 66); }), items: [sayT('2. గాలిలో ఉండే తేమ', 0, 5.5, 0.08, '#e01b1b')] });
}

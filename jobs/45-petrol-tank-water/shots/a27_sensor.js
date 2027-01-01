// In many places sensors also keep watch.
import { Wd, art, bunkW, look, pk, sayT, sensT, tagT } from './fuel.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.97 zap 1.47
  return art(stage, dur, { fg: (g, t) => look(g, 540, 960, 1.28, () => { bunkW(g, t, { lv: .8, wt: 60, no: 1 }); sensT(g, 480, 1090, t > 1.37 && Math.floor(t * 6) % 2); tagT(g, 'సెన్సార్', 720, 1010, 540, 1080, '#fff', pk(t, 0.95), 62); }), items: [sayT('సెన్సార్లు కాపలా!', 0, 5.5, 1.47, '#1f9d4d')] });
}

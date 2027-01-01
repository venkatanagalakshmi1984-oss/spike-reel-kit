// Under the pump's floor there are big tanks for thousands of litres.
import { Wd, art, bunkW, ez, lerp, look, pk, sayT, tagT } from './fuel.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.37 pop 1.37 pop 2.29
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(470, 880, ez((t - 0.17) / 1.3)), 1.05, () => { bunkW(g, t, { lv: .75 }); tagT(g, 'నేల కింద', 560, 690, null, null, '#fff', pk(t, 0.47), 62); tagT(g, 'వేల లీటర్లు', 560, 1010, null, null, '#e01b1b', pk(t, 1.37), 80); }), items: [sayT('పెద్ద ట్యాంకులు', 0, 5.5, 2.29, '#2f7fd0')] });
}

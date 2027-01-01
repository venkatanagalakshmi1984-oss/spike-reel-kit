// Make one hole at the top of a bottle and one at the bottom.
import { Wd, art, bottT, pk, roomT, sayT, tagT } from './sagar.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.57 pop 2.37
  return art(stage, dur, { bg: g => roomT(g, '#d9f2dc', 1180), fg: (g, t) => { bottT(g, 300, 1176, 1.12, t); tagT(g, 'పైన రంధ్రం', 740, 600, 448, 683, '#fff', pk(t, 1.37), 62); tagT(g, 'కింద రంధ్రం', 740, 930, 448, 1052, '#fff', pk(t, 2.17), 62); }, items: [sayT('చిన్న ప్రయోగం!', 0, 5.5, 0.17, '#2f7fd0')] });
}

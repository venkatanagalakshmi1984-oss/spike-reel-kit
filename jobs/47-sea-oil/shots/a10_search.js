// Step one: searching.
import { Wd, art, look, pk, qT, sayT, seaW, shipT } from './seaoil.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.23
  return art(stage, dur, { fg: (g, t) => look(g, 540, 200, .9, () => { seaW(g, t); shipT(g, 540, 10 + Math.sin(t * 3) * 8, 1, '#e63946'); qT(g, 230, 560, 70, pk(t, 0.53)); qT(g, 830, 620, 70, pk(t, 0.83)); qT(g, 530, 760, 70, pk(t, 1.13)); }, 760), items: [sayT('1. ఆయిల్ వెతకడం', 0, 5.5, 0.23, '#e01b1b')] });
}

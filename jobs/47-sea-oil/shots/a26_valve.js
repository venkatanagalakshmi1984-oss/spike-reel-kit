// On the sea bed there is a big valve.
import { SB, Wd, art, boom, bopT, look, pk, sayT, seaW, tagT } from './seaoil.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.23 pop 1.93
  return art(stage, dur, { fg: (g, t) => look(g, 540, 820, 1.3, () => { seaW(g, t, { riser: 905, hole: 1700, cas: 1690, cem: 1, up: 1020 }); bopT(g, 540, SB, .95 * pk(t, 0.93), 0); tagT(g, 'వాల్వ్', 800, 600, 690, 740, '#fff', pk(t, 1.88), 62); tagT(g, 'సముద్రం అడుగు', 325, 990, null, null, '#8a6a44', pk(t, 0.13), 44); }), items: [sayT('పెద్ద వాల్వ్ ఉంటుంది', 0, 5.5, 1.43, '#2f7fd0')] });
}

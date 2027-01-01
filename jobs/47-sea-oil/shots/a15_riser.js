// A thick pipe goes down from the rig to the sea bed.
import { Wd, art, boom, ez, lerp, look, pk, rig, sayT, seaW, tagT } from './seaoil.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 2.03 boom 3.33 pop 3.43
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(60, 530, ez((t - 0.73) / 2)), .84, () => { const e = lerp(-180, 905, ez((t - 1.63) / 1.7)); seaW(g, t, { rig: 1, riser: e }); tagT(g, 'లావు పైపు', 850, 430, 586, 430, '#e01b1b', pk(t, 2.83), 62); tagT(g, 'సముద్రం అడుగు', 250, 1010, null, null, '#8a6a44', pk(t, 1.29), 56); }, 760), items: [sayT('లావు పైపు దింపుతారు', 0, 5.5, 2.13, '#1f9d4d')], shake: [3.38] });
}

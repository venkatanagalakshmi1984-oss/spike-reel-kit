// Never make these at home.
import { Wd, art, boom, crossT, flatT, pk, rokT, sayT } from './fire.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.97
  return art(stage, dur, { bg: g => flatT(g, '#ffd2cc', '#b3261e'), fg: (g, t) => { rokT(g, 520, 720, 1.75); crossT(g, 720, 900, 150, pk(t, 0.87)); }, items: [sayT('ఇంట్లో ఎప్పుడూ తయారు చేయకండి!', 0, 5.5, 0.37, '#e01b1b')], shake: [0.97] });
}

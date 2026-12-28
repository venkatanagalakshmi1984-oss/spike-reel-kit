// Tyre lopala gatti nylon poralu okadaani meeda okati: inside are strong nylon layers one on another.
import { Wd, flat, layP, say, show } from './ptyre.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = ['#f6e3b8', '#ffc46b', '#f6e3b8', '#ffc46b', '#3a3e47'];
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.7, 8.5], items: [...C.map((c, i) => ({ o: layP(3.4, c, i), at: [0, 6.4, .4 + i * .06], mv: [[0.80 + i * .5, 1.20 + i * .5, [0, 2.2 + i * .42, .4 + i * .06], 'in']] })), say('STRONG NYLON LAYERS', 0, 5.75, 1.38, '#1c1612', { z: 1.6, hide: 2.55 }), say('ONE ON ANOTHER', 0, 5.75, 2.60, '#e01b1b', { z: 1.6 })], shake: [1.20, 1.70, 2.20, 2.70, 3.20] });
}

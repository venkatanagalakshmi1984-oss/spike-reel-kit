// Kaani machine chaalaa telivainadi: but the machine is very clever.
import { Wd, atmP, flat, say, shades, show } from './cash.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.0, 9.4, 8.4], items: [{ o: atmP(2.7, 'NICE TRY', 'smug'), at: [0, 2.75, .4] }, { o: shades(1.4), at: [0, 6.6, .9], mv: [[0.43, 1.03, [0, 3.76, .9], 'in']] }, say('TOO CLEVER!', 0, 5.7, 1.27, '#e01b1b')], shake: [1.03] });
}

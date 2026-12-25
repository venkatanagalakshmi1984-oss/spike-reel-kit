// Gaaju antundi Tiyyanu: the bulb crosses its arms: I will not.
import { Wd, bulb3, cir, flat, line, pic, say, show } from './sprink.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const ar = pic(600, 400, 2.6, g => { line(g, [[170, 60], [60, 190], [330, 220]], '#1c1612', 20); line(g, [[430, 60], [540, 190], [270, 250]], '#1c1612', 20); cir(g, 330, 220, 24, '#1c1612', 0); cir(g, 270, 250, 24, '#1c1612', 0); });
  return show(stage, dur, { set: ['flat', '#ffe3e3', '#ff9a9a'], cam: [3.2, 9.4, 8.6], items: [{ o: bulb3(1.45, '#e01b1b', 'smug'), at: [0, 3.2, .3], sway: [.05, 7] }, { o: ar, at: [0, 2.3, .6], sway: [.03, 7] }, say('I WILL NOT!', 0, 5.75, 0.93, '#ffd23c')], shake: [0.98] });
}

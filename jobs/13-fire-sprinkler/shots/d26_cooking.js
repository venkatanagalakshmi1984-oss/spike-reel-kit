// Daaniki telusu adi manta kaadu vanta: the bulb thinks: not fire, only cooking.
import { Wd, bulb3, flat, say, show } from './sprink.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe3e3', '#ff9a9a'], cam: [3.2, 9.6, 8.7], items: [{ o: bulb3(1.3, '#e01b1b', 'smug'), at: [0, 3.1, .3], sway: [.07, 6] }, say('NOT FIRE', -.5, 5.7, 0.93, '#ffffff', { w: 2.4 }), say('COOKING!', .4, 4.85, 1.87, '#ffd23c', { w: 2.4 })], shake: [1.93] });
}

// Raatri taatayya naalugu duppatlu kappukunnaadu, nenu telipote: at night Grandpa covers himself with four blankets, what if I float away.
import { Wd, bedT, homeS, say, show } from './spc.js';
export async function build({ dur = 3.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = bedT(3.7, 'o');
  return show(stage, dur, { set: st => homeS(st, '#c9cdf0'), cam: [2.9, 9.6, 8.3], items: [{ o: B, at: [0, 3.0, .7] }, say('GRANDPA: 4 BLANKETS', 0, 5.75, 0.63, '#2f7fd0', { hide: 2.47 }), say('"WHAT IF I FLOAT?"', 0, 5.75, 2.53, '#e01b1b')], f: t => B.userData.set((t - 0.13) * .5) });
}

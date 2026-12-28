// Gundrangaa unte table meeda nunchi dorli paaripotundi: a round one rolls off the table and runs away.
import { Wd, classS, hexE, say, show, tableP } from './pencil.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => classS(st, 'CLASS'), cam: [2.9, 9.8, 8.6], items: [{ o: tableP(3.4), at: [-.6, 1.75, .4] }, { o: hexE(1.15, 40, '#ff8fb0', 'happy'), at: [-1.6, 2.95, .8], mv: [[0.27, 1.37, [1.05, 2.95, .8], 'lin'], [1.37, 2.17, [1.75, .9, .8], 'in']] }, say('ROUND: BYE BYE!', 0, 5.6, 1.14, '#e01b1b')], f: (t, { I }) => { I[1].g.rotation.z = -Math.max(0, t - 0.27) * 5; } });
}

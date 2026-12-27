// Mundu aa ginjalani konni rojulu puliyabedataaru: beans in a wooden box under leaves; days count up.
import { Wd, bean, counter, crate, leaf, say, show, steam, yard } from './choco.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const s = steam(scene, 26, '#fff3dc', .5); const D = counter(1.9, .8, '#4a2512', '#ffd23c');
  return show(stage, dur, { set: 'yard', cam: [3.0, 9.8, 8.9], items: [...[-1.2, -.6, 0, .6, 1.2].map((x, i) => ({ o: bean(.8, i % 2 ? 'sleepy' : 'calm', '#b98a6a'), at: [x, 3.25 + (i % 2) * .15, .4], hop: [.05, 5 + i] })), { o: crate(3.7), at: [0, 2.55, .8] }, { o: leaf(2.1), at: [-.75, 7, .6], rot: .1, mv: [[0.73, 1.13, [-.8, 3.95, .6], 'in']] }, { o: leaf(2.1), at: [.8, 7, .65], rot: -.15, mv: [[0.88, 1.28, [.8, 3.95, .65], 'in']] }, { o: D, at: [0, 4.72, 1], pop: 1.28 }, say('FERMENT', 0, 5.98, 1.61, '#ff7a1a')], f: t => { s(t, t > 1.33 ? .8 : 0, 0, 4.0, .9, 1.2, 1.5); D.userData.set('DAY ' + (1 + Math.min(5, Math.max(0, Math.floor((t - 1.23) / .2))))); } });
}

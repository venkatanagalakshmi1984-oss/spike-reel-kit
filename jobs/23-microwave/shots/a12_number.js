// Second ki rendu vandala kotla saarlaki paigaa: over 200 crore times a second.
import { Wd, clamp01, counter, flat, h2o, say, show } from './micro.js';
export async function build({ dur = 3.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(3.3, 1.1, '#14181c', '#ffd23c');
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [3.0, 9.6, 8.6], items: [{ o: C, at: [0, 4.0, .6] }, { o: h2o(1.7, 'worry'), at: [0, 2.55, .6] }, say('IN ONE SECOND', 0, 5.75, 0.22, '#2f7fd0', { hide: 1.92 }), say('OVER 200 CRORE!', 0, 5.75, 1.97, '#e01b1b')], f: (t, { I }) => { C.userData.set(Math.round(200 * clamp01((t - 0.37) / 1.6)) + ' CR'); I[1].g.rotation.z = .8 * Math.sin(t * 26); }, shake: [1.97] });
}

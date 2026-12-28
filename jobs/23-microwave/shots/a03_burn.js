// Okka nimishamlo samosa arichindi ammo kaalipotunnaa: in one minute the samosa screams, I am burning.
import { Wd, ovenS, plateT, samosa, say, show, steam } from './micro.js';
export async function build({ dur = 3.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => ovenS(st), cam: [3.0, 9.6, 8.4], items: [{ o: plateT(3.0), at: [0, 1.95, .3] }, { o: samosa(2.5, 'worry', true), at: [0, 3.15, .6], jit: .02, mood: [[0, 'worry'], [2.07, 'shout']] }, say('ONE MINUTE LATER', 0, 5.65, 0.07, '#2f7fd0', { hide: 2.17 }), say('I AM BURNING!', 0, 5.65, 2.23, '#e01b1b')], shake: [[2.27, .06]], f: (() => { let S; return (t, { scene }) => { S ||= steam(scene, 16, '#ffffff', .5); S(t, .8, 0, 4.1, 1, 1.4, .8); }; })() });
}

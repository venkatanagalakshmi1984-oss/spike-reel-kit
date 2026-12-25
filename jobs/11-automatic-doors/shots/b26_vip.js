// Anduke veedhi kukka koodaa VIP laagaa lopaliki vellagaladu: a street dog walks in on a red carpet, doors open.
import { Wd, burst, carpet, clamp01, dog, mall, say, show } from './doors.js';
export async function build({ dur = 3.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, 'WELCOME'); const cp = carpet(2.2, 7); cp.position.z = 2; scene.add(cp); const b = burst(scene, 60, '#ffe14a', .09);
  return show(stage, dur, { set: 'none', cam: [2.9, 9.8, 9], items: [{ o: dog(2.4, false, 'smug'), at: [-3, 1.9, 1.6], mv: [[0, 1.20, [-.2, 1.9, 1.6], 'lin']], hop: [.1, 12], hide: 1.30 }, { o: dog(2.6, true), at: [-.1, 2.1, 1.6], pop: 1.30, hop: [.1, 9] }, say('VIP', 0, 4.4, 1.35, '#1c1612', { w: 1.7 })], f: t => { d.userData.open(Wd.ease(clamp01((t - 1.40) / .7))); b(t, 1.40, [0, 3.4, 2], 2.6); } });
}

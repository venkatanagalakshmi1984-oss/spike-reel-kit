// Kattakapote raatrantaa gaallo telutoo, tang, godaki tala: if not tied you float all night, and bang, head on the wall.
import { Wd, boom, clamp01, flyB, isS, say, show } from './spc.js';
export async function build({ dur = 4.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = flyB(3.8);
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.6, 8.3], items: [{ o: F, at: [0, 3.2, .7] }, { o: boom('TANG!', 1.5), at: [.85, 4.2, 1.1], pop: 2.99 }, say('IF YOU DO NOT TIE IT', 0, 5.75, 0.09, '#2f7fd0', { hide: 1.77 }), say('YOU FLOAT ALL NIGHT', 0, 5.75, 1.83, '#8338ec', { hide: 2.95 }), say('HEAD HITS THE WALL!', 0, 5.75, 2.99, '#e01b1b')], shake: [[3.02, .12]], f: t => F.userData.set(clamp01((t - 0.57) / 2.9)) });
}

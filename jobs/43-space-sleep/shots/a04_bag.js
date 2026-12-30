// Avunu, oka nidra sanchiloki doori, daanni godaki kattestaaru: they get into a sleeping bag and tie it to the wall.
import { Wd, bagP, isS, say, show, zzP } from './spc.js';
export async function build({ dur = 4.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.5, 8.3], items: [{ o: bagP(2.8, { m: 'h' }), at: [0, 3.3, .7], hide: 3.27, bob: [.1, 4] }, { o: bagP(2.8, { tie: true, m: 'z' }), at: [0, 3.3, .7], pop: 3.27 }, { o: zzP(.9), at: [1.15, 4.7, .9], pop: 3.57, pulse: [.12, 6] }, say('INTO A SLEEPING BAG', 0, 5.7, 0.97, '#2f7fd0', { hide: 2.87 }), say('TIE IT TO THE WALL', 0, 5.7, 2.93, '#1f9d4d')], shake: [3.32] });
}

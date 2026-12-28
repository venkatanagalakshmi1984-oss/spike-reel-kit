// Peruke sleeper duty maatram iravai naalugu gantalu: sleeper only in name, on duty 24 hours.
import { Wd, clock3, flat, say, show, sleeperP, zzz } from './rail.js';
export async function build({ dur = 3.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const K = clock3(1.5);
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [3.0, 9.6, 8.5], items: [{ o: sleeperP(3.5, 'sleepy'), at: [0, 2.35, .6], mood: [[0, 'sleepy'], [1.23, 'shout'], [2.43, 'worry']] }, { o: zzz(.9), at: [1.0, 3.6, .9], pop: 0.13, hide: 1.23 }, { o: K, at: [0, 4.2, .6], pop: 1.28 }, say('ONLY A NAME...', 0, 5.8, 0.18, '#ffd23c', { hide: 1.23 }), say('24 HOURS DUTY!', 0, 5.8, 2.41, '#e01b1b')], shake: [1.28], f: t => K.userData.turn((t - 1.23) * 12) });
}

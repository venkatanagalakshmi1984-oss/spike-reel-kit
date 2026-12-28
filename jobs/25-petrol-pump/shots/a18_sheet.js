// Pipe lopala unna oka paluchati pora gattigaa laagabadutundi: a thin sheet inside the pipe is pulled hard.
import { Wd, arrow2, clamp01, flat, say, sheetC, show } from './pump.js';
export async function build({ dur = 3.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const S = sheetC(3.5);
  return show(stage, dur, { set: ['flat', '#c9d6ea', '#6c83a8'], cam: [3.0, 9.6, 8.5], items: [{ o: S, at: [0, 2.9, .5], mood: [[0, 'calm'], [2.07, 'shout']] }, { o: arrow2(.9, '#e01b1b'), at: [0, 4.75, 1.0], rot: Math.PI / 2, pop: 2.12, bob: [.1, 14] }, say('INSIDE THE PIPE', 0, 5.75, 0.17, '#2f7fd0', { hide: 1.02 }), say('A THIN SHEET', 0, 5.75, 1.07, '#8338ec', { hide: 2.02 }), say('PULLED HARD!', 0, 5.75, 2.07, '#e01b1b')], shake: [2.47], f: t => S.userData.pull(clamp01((t - 2.04) / .6)) });
}

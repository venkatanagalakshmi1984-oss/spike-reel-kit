// Kaani rendu notlu atukkuni vaste: what if two notes come stuck together.
import { Wd, flat, heart, noteP, say, show } from './cash.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [3.0, 9.6, 8.6], items: [{ o: noteP(2.3, '500', 'smug'), at: [-.8, 3.7, .5], mv: [[0.97, 1.37, [-.2, 3.45, .5]]], sway: [.04, 7] }, { o: noteP(2.3, '500', 'happy'), at: [.9, 2.5, .7], mv: [[0.97, 1.37, [.25, 2.85, .7]]], sway: [.04, 7] }, { o: heart(.9), at: [0, 4.65, .9], pop: 1.42, pulse: [.12, 9] }, say('STUCK TOGETHER!', 0, 5.65, 1.17, '#e01b1b')], shake: [1.37] });
}

// Avi jaaripotaayi nenu undanu veltunnaa: they slide away, I am leaving.
import { M, Wd, flat, say, show, stoneG } from './rail.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [3.0, 9.6, 8.6], items: [{ o: stoneG(1.6, 'smug', 1, false), at: [-.4, 3.3, .6], mv: [[1.43, 2.83, [2.4, 1.2, .6], 'in']] }, { o: stoneG(1.4, 'calm', 2, false), at: [.7, 2.2, .5], mv: [[0.33, 1.53, [3.4, .4, .5], 'in']] }, { o: stoneG(1.4, 'happy', 3, false), at: [-1.0, 2.0, .5], mv: [[0.53, 1.73, [-3.4, .4, .5], 'in']] }, say('THEY SLIDE AWAY', 0, 5.75, 0.29, '#2f7fd0', { hide: 1.23 }), say('BYE, I\'M LEAVING!', 0, 5.75, 1.29, '#e01b1b')] });
}

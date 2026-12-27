// Udayam naayanamma TV lo video vesindi: morning; Grandma plays the video on TV.
import { Wd, pic, poly, remote2, room, rr, say, show, tv } from './cctv.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 9.1], who: [['amma', -1.15, 2.6, [[0, 'dot smug - hips hairc:#c9ccd1 shirt:#8f5bd6'], [1.60, 'wide angry shout PUSH hairc:#c9ccd1 shirt:#8f5bd6']], { z: 1.9 }]], items: [{ o: tv(3.3), at: [.45, 3.9, .4], pop: 0.15 }, { o: remote2(.42), at: [-.55, 2.95, 2.2], pop: 1.40 }, { o: pic(700, 540, 2.2, g => { rr(g, 0, 0, 700, 540, 40, '#5b6361'); poly(g, [[280, 130], [280, 410], [520, 270]], '#fff', 20); }), at: [.24, 3.8, .55], pop: 1.60 }, say('GOOD MORNING', 0, 5.9, 0.20, '#ffd23c')] });
}

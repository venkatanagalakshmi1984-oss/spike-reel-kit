// Elaa, endukante adi maamoolu paper kaadu: how, because it is not ordinary paper.
import { REACH, Wd, flat, homeS, noteC, say, show } from './note.js';
export async function build({ dur = 3.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.5], who: [['babai', -1.05, 2.9, [[0, 'dot worried flat THINK'], [2.10, 'happy up open REACH']], { z: 1.1 }]], items: [{ o: noteC(2.0, 'smug'), at: [.75, 3.6, .7], hop: [.05, 7] }, say('BUT HOW?', 0, 5.7, 0.12, '#8338ec', { hide: 1.90 }), say('NOT NORMAL PAPER!', 0, 5.7, 2.16, '#e01b1b')], shake: [2.70] });
}

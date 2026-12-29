// Baabai maatram modati roje samaaptam ani raasesaadu: but on day one Baabai wrote The End.
import { Wd, calP, flat, homeS, pageP, say, show } from './ebook.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.6, 8.4], who: [['babai', -1.05, 2.9, [[0, 'dot smug flat THINK'], [1.87, 'happy up grin OPEN']], { z: 1.0 }]], items: [{ o: calP(1.0, 'DAY', '1'), at: [.85, 4.2, .6], pop: 1.09 }, { o: pageP(1.45, 'none', 0, 'THE END'), at: [.85, 2.65, .9], pop: 1.87 }, say('BUT BABAI, ON DAY 1', 0, 5.7, 0.17, '#2f7fd0', { hide: 1.87 }), say('"THE END!"', 0, 5.7, 1.93, '#e01b1b')], shake: [1.97] });
}

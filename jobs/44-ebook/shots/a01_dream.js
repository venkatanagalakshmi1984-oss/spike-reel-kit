// Maa baabai ki oka kala, rachayita avvaali: Baabai's dream is to be a writer.
import { Wd, bookC, cloudy, homeS, say, show } from './ebook.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [3.0, 9.7, 8.5], who: [['babai', -1.0, 2.9, [[0, 'happy up smile PRAY'], [2.00, 'happy up grin UP']], { z: 1.1 }]], items: [{ o: cloudy('', 2.6), at: [.7, 4.1, .4], pop: 0.50, bob: [.05, 4] }, { o: bookC(1.05, 'happy', '#e63946', 'BABAI'), at: [.72, 4.22, .7], pop: 0.90, bob: [.05, 4] }, say('BABAI HAS A DREAM', 0, 5.85, 0.15, '#2f7fd0', { hide: 1.45 }), say('TO BE A WRITER!', 0, 5.85, 1.50, '#e01b1b')], shake: [2.10] });
}

// Baabai topic, pani cheyakundaa padukovadam elaa: Baabai's topic is how to sleep without working.
import { Wd, cotB, nightS, say, show, zzP } from './ebook.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => nightS(st), cam: [3.0, 9.7, 8.4], items: [{ o: cotB(3.4), at: [0, 2.6, .5] }, { o: zzP(1.1), at: [.5, 4.1, .8], pop: 0.67, bob: [.12, 4] }, say('BABAI\'S TOPIC...', 0, 5.75, 0.22, '#2f7fd0', { hide: 1.15 }), say('HOW TO SLEEP\nWITHOUT WORKING?', 0, 5.6, 1.19, '#e01b1b')] });
}

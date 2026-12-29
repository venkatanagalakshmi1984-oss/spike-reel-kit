// Amazon Kindle, Google Play Books lo uchitangaa pettochchu: you can put it on Kindle and Google Play Books for free.
import { Wd, bookC, say, shopP, show, skyS } from './ebook.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.4], items: [{ o: shopP('KINDLE', 1.85, '#ff9d1a'), at: [-.97, 3.4, .5], pop: 0.09 }, { o: shopP('PLAY BOOKS', 1.85, '#2f7fd0'), at: [.97, 3.4, .5], pop: 1.09 }, { o: bookC(.6, 'happy', '#e63946'), at: [-.3, 1.9, 1.0], pop: 1.87, mv: [[2.07, 2.47, [-.93, 4.72, 1.0], 'out']] }, { o: bookC(.6, 'happy', '#e63946'), at: [.3, 1.9, 1.0], pop: 1.97, mv: [[2.27, 2.67, [.93, 4.72, 1.0], 'out']] }, say('AMAZON KINDLE', 0, 5.8, 0.13, '#1c1612', { hide: 1.07 }), say('GOOGLE PLAY BOOKS', 0, 5.8, 1.11, '#2f7fd0', { hide: 1.89 }), say('UPLOAD FOR FREE!', 0, 5.8, 1.93, '#1f9d4d')] });
}

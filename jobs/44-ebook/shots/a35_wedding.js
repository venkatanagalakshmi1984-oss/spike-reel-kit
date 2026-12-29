// Baabai cover meeda tana pelli photo: on Baabai's cover, his own wedding photo.
import { Wd, flat, heart, say, show, wedP } from './ebook.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe9b8', '#ff9d5c'], cam: [3.0, 9.5, 8.2], items: [{ o: wedP(2.6), at: [0, 3.1, .5], pop: 0.83 }, { o: heart(.6), at: [-1.4, 4.3, .9], pop: 1.33, pulse: [.12, 9] }, { o: heart(.6), at: [1.4, 4.1, .9], pop: 1.43, pulse: [.12, 9] }, say('BABAI\'S COVER...', 0, 5.7, 0.13, '#2f7fd0', { hide: 1.05 }), say('HIS WEDDING PHOTO!', 0, 5.7, 1.09, '#e01b1b')], shake: [1.33] });
}

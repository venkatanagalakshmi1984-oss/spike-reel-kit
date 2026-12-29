// Velu tadichesukuni, phone meeda ruddutoo: he wets his finger and rubs it on the phone.
import { Wd, drop, fingT, flat, phoneE, say, show } from './ebook.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6ea', '#e86aa8'], cam: [3.0, 9.6, 8.3], items: [{ o: phoneE(2.2, { t: 'PAGE 1' }), at: [0, 3.05, .4] }, { o: fingT(1.0), at: [1.3, 2.4, 1.0], mv: [[1.27, 1.57, [.8, 2.3, 1.0]], [1.57, 1.87, [-.4, 2.3, 1.0]], [1.87, 2.12, [.8, 2.3, 1.0]], [2.12, 2.42, [-.4, 2.3, 1.0]]] }, { o: drop(.55), at: [1.2, 4.1, 1.1], pop: 0.52, hide: 1.37, bob: [.08, 9] }, say('WETS HIS FINGER...', 0, 5.75, 0.17, '#2f7fd0', { hide: 1.37 }), say('RUBS THE PHONE!', 0, 5.75, 1.41, '#e01b1b')] });
}

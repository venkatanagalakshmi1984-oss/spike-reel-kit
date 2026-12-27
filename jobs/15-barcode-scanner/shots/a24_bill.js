// Biscuit packet, iravai roopaayalu, bill lo vey: found; the bill comes out.
import { Wd, bill, biscuit, pcP, say, shop, show } from './barcode.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shop(st), cam: [3.0, 9.6, 8.7], items: [{ o: pcP(2.1, 'shout'), at: [-.95, 2.95, .4], hop: [.05, 10] }, { o: biscuit(1.6, 'happy'), at: [1.0, 3.5, .8], pop: 0.13, hide: 2.08 }, { o: bill(1.7), at: [1.0, 3.2, 1.0], pop: 2.13 }, say('FOUND IT!', 0, 5.75, 0.23, '#1f9d4d', { hide: 1.23 }), say('Rs 20', 0, 5.75, 1.28, '#ffd23c', { hide: 2.18 }), say('ADD TO BILL!', 0, 5.75, 2.23, '#e01b1b')], shake: [2.18] });
}

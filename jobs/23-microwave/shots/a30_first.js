// Modatlo ammina microwave daadaapu aaru adugula ettu moodu vandala nalabhai kilolu: the first ones sold were almost six feet and 340 kilos.
import { HOLD, Wd, flat, giantM, pop, rulerV, say, show } from './micro.js';
export async function build({ dur = 5.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#dbe6f5', '#7f9ac2'], cam: [3.0, 9.8, 8.8], who: [['pinni', -1.25, 2.5, 'shock up open HOLD shirt:#ffb703', { z: 1.0 }]], items: [{ o: giantM(1.95, 'smug'), at: [.35, 3.2, .4], pop: 0.47 }, { o: rulerV(4.0, .42), at: [1.6, 3.2, .6], pop: 2.37 }, say('THE FIRST ONES', 0, 5.98, 0.22, '#2f7fd0', { hide: 2.67, z: 1.6 }), say('ALMOST 6 FEET', 0, 5.98, 2.71, '#ffd23c', { hide: 3.92, z: 1.6 }), say('340 KILOS!', 0, 5.98, 3.99, '#e01b1b', { z: 1.6 })], shake: [[0.57, .1], [4.02, .08]] });
}

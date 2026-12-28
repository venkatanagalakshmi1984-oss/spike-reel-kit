// Ledante pattaalu digabadataayi: otherwise the rails sink.
import { Wd, cutT, flat, say, show } from './rail.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#c9b79a', '#8a6a44'], cam: [3.0, 9.6, 8.6], items: [{ o: cutT(3.8, { mud: true }), at: [0, 3.3, .3], mv: [[0.33, 1.63, [0, 2.6, .3]]], rot: .04 }, say('NO STONES? RAILS SINK!', 0, 5.65, 0.57, '#e01b1b')], shake: [1.13] });
}

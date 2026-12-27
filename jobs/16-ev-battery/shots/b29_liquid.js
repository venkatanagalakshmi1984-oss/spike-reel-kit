// Tarvaata lopala oka dravam posi seal chestaaru: blue liquid goes in; a lid seals the cell.
import { Wd, can2, cell, factory, flow, lid, say, show, syringe } from './ev.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = flow(scene, 30, '#6fd3ff', .07, .5);
  return show(stage, dur, { set: 'factory', cam: [3.1, 10, 9], items: [{ o: can2(1.9), at: [0, 2.6, .3], hide: 2.50 }, { o: syringe(1.15), at: [0, 8, .7], mv: [[0.60, 1.20, [0, 5.1, .7], 'out'], [2.05, 2.30, [0, 8.4, .7], 'in']] }, { o: lid(1.9), at: [0, 7.6, .6], mv: [[2.25, 2.48, [0, 4.35, .6], 'in']], hide: 2.50 }, { o: cell(1.95, 'happy'), at: [0, 2.7, .5], pop: 2.50 }, say('LIQUID', 1.15, 3.6, 1.30, '#2f7fd0', { w: 1.6, hide: 2.40 }), say('SEALED!', 0, 5.6, 2.65, '#1f9d4d')], shake: [2.50], f: t => d(t, t > 1.25 && t < 2.10 ? 1 : 0, [0, 4.1, 1], [0, 3.6, 1], 0, .1, 2) });
}

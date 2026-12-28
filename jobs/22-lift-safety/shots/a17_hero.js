// Appudu hero entry vaadi peru governor: the hero arrives, his name is Governor.
import { Wd, cape, flat, govW, say, show } from './lift.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff7a1a'], cam: [3.0, 9.6, 8.5], items: [{ o: cape(3.6), at: [0, 7.6, .3], mv: [[0.20, 0.80, [0, 2.75, .3], 'in']], sway: [.03, 9] }, { o: govW(2.5, 'smug'), at: [0, 8.2, .6], mv: [[0.20, 0.80, [0, 3.35, .6], 'in']] }, say('HERO ENTRY!', 0, 5.7, 0.90, '#e01b1b', { hide: 2.45 }), say('GOVERNOR!', 0, 5.7, 2.52, '#1c1612')], shake: [[0.80, .12]] });
}

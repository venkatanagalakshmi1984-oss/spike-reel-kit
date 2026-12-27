// Mari raatri video nalupu telupulo enduku untundi: half colour, half grey Baabai.
import { Wd, flat, say, show } from './cctv.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#f1f3f2', '#7d8481'], cam: [2.9, 9.8, 9], who: [['babai', -.95, 3.0, 'dot up tache hips', { z: 1.3 }], ['babai', .95, 3.0, 'dot up tache THINK shirt:#8a918e', { z: 1.3, pop: 1.50 }]], items: [say('DAY', -.95, 4.3, 0.30, '#ffd23c', { w: 1.5 }), say('NIGHT', .95, 4.3, 1.55, '#4a4f57', { w: 1.6 }), say('WHY NO COLOUR?', 0, 5.75, 2.25, '#e01b1b')] });
}

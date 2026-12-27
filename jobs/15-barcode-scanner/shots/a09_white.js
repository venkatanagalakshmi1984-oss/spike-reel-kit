// Tella geetalu velugu ni venakki tostaayi: the white bar pushes the light back.
import { Wd, barGuy, flat, gun, radio, say, show } from './barcode.js';
export async function build({ dur = 2.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const r = radio(scene, 4, '#ff3b4a'), q = radio(scene, 5, '#ffb703');
  return show(stage, dur, { set: ['flat', '#9fd8ff', '#4a7fd0'], cam: [3.0, 9.6, 8.7], items: [{ o: barGuy(false, 1.5, 4.0, 'smug'), at: [.95, 2.9, .5], sway: [.03, 8] }, { o: gun(1.4, 'happy', 1), at: [-1.2, 3.6, .7] }, say('WHITE LINE', 0, 5.8, 0.22, '#ffffff')], f: t => { r(t, t < 1.27 ? 1 : 0, [-.6, 3.7, 1.1], [.5, 3.7, 1.1], .5, .7, 1.4); q(t, t > 1.27 ? 1 : 0, [.45, 3.4, 1.1], [-.8, 3.5, 1.1], .5, .9, 1.4); } });
}

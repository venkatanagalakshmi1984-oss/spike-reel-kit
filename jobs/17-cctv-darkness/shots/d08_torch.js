// Secret entante camera daggara oka torch undi: the camera pulls out a torch.
import { Wd, camSide, flat, say, show, torch } from './cctv.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [3.1, 9.8, 9], items: [{ o: camSide(3.0, 'smug', false), at: [.2, 4.05, .3] }, { o: torch(2.4), at: [-4, 2.65, 1], mv: [[2.20, 2.70, [-.1, 2.65, 1], 'out']], sway: [.06, 7] }, say('SECRET', 0, 5.9, 0.15, '#e01b1b', { hide: 2.30 }), say('A TORCH!', 0, 5.9, 2.35, '#8338ec')], shake: [2.70] });
}

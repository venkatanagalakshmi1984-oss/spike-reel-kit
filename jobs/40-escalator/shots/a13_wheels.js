// Daani kinda chinna chakraalu rendu daarullo nadichi samaanangaa unchutaayi: small wheels below run on two tracks and keep it level.
import { Wd, flat, say, show, trackP } from './esc.js';
export async function build({ dur = 4.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = trackP(3.8, { rider: true });
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.6, 8.2], items: [{ o: T, at: [0, 3.35, .5] }, say('SMALL WHEELS BELOW', 0, 5.75, 0.90, '#2f7fd0', { hide: 2.02 }), say('ON TWO TRACKS', 0, 5.75, 2.06, '#8338ec', { hide: 3.54 }), say('KEEP IT LEVEL!', 0, 5.75, 3.58, '#1f9d4d')], f: t => T.userData.set((t - 0.00) * .45) });
}

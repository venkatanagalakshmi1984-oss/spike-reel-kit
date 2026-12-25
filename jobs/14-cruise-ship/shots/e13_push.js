// Enta tosinaa malli lechi nilabadutundi: a finger pushes it down; it swings up again.
import { HOLD, Wd, clamp01, roly, room, say, show } from './cruise.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.6, 8.8], who: [['guy', -1.35, 2.8, [[0, 'smug smug smirk PUSH'], [1.03, 'shock up open HOLD']], { z: 1.7 }]], items: [{ o: roly(2.0, 'happy'), at: [.55, 1.75, 1.4], mood: [[0, 'shout'], [1.03, 'smug']] }, say('UP AGAIN!', 0, 5.6, 0.98, '#1f9d4d')], shake: [0.13], f: (t, { I }) => { const a = t < 0.13 ? 0 : t < 0.88 ? 1.25 * Wd.ease(clamp01((t - 0.13) / .35)) : 1.25 * Math.exp(-(t - 0.88) * 2.4) * Math.cos((t - 0.88) * 9); I[0].g.rotation.z = -a; } });
}

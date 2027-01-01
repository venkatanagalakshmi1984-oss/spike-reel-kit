// But the soil slides back in.
import { Wd, arrT, art, boom, boreW, clamp01, ez, look, sayT } from './bore.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 1.07 boom 1.87
  return art(stage, dur, { fg: (g, t) => look(g, 540, 210, 1.5, () => { boreW(g, t, { hole: 400, hw: 62, fall: clamp01((t - 0.97) / 1.4) }); for (const q of [-1, 1]) arrT(g, 540 + q * 270, 200, 540 + q * 110, 250, '#e01b1b', 20, ez((t - 0.97) / .4)); }), items: [sayT('మట్టి లోపలికే జారుతుంది!', 0, 5.5, 0.37, '#2f7fd0')], shake: [1.87] });
}

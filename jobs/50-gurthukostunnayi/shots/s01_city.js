// Title line: the city at night, one lit window, a man alone at it
import { Wd, cam2, flat, flats, show } from './nst.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
    // night: true
    const f = flats(stage);
    return show(stage, dur, { set: () => f, keys: cam2(dur, [2.6, 12.8, 21], [0, 12, 0], [.7, 11.9, 12.5], [0, 11.6, 0], 44), who: [['hero', .05, 2.5, 'half worried flat', { y: 9.66, z: -.9, bob: .012, f: 3 }]], f: (t, { A }) => { A[0].card.material.emissiveIntensity = .7; } });
}

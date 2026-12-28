// Pattaala nunchi sleeperlaki akkadi nunchi raallaki veltundi: from rails to sleepers and then to stones.
import { Wd, cutT, downA, flat, say, show } from './rail.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfeeff', '#6fb7e6'], cam: [3.0, 9.8, 8.7], items: [{ o: cutT(3.7), at: [0, 2.6, .3] }, ...[-.77, .77].map(x => ({ o: downA(.42), at: [x, 4.4, .9], pop: 0.13, bob: [.08, 9] })), ...[-1.1, 1.1].map(x => ({ o: downA(.42, '#ffb703'), at: [x, 3.35, .9], pop: 0.98, bob: [.08, 9] })), ...[-1.2, 0, 1.2].map(x => ({ o: downA(.42, '#1f9d4d'), at: [x, 2.35, .9], pop: 2.77, bob: [.08, 9] })), say('RAILS', 0, 5.75, 0.13, '#e01b1b', { hide: 0.93 }), say('SLEEPERS', 0, 5.75, 0.98, '#ffb703', { hide: 2.73 }), say('STONES', 0, 5.75, 2.77, '#1f9d4d')] });
}

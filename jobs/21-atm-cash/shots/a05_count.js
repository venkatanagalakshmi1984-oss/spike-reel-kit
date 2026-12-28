// Mari machine anta correct gaa notlu elaa lekkapedutundi: how does it count so well.
import { Wd, atmP, counter, flat, say, show, stackN } from './cash.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(1.7, .8);
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.8, 8.8], items: [{ o: atmP(2.0, 'COUNT', 'happy'), at: [-.85, 2.95, .4] }, { o: stackN(1.4), at: [.92, 2.55, .8] }, { o: C, at: [.92, 3.75, .8] }, say('HOW DOES IT COUNT?', 0, 5.75, 0.83, '#2f7fd0')], f: t => C.userData.set(String(Math.min(20, Math.max(0, Math.floor((t - 0.33) * 9))))) });
}

// Aa chokkaalo unna jaakee crane talani mellagaa paiki nedutundi: the jack in the shirt slowly pushes the head up.
import { Wd, arrow2, clamp01, climbG, jack, say, show, skyS } from './crane.js';
export async function build({ dur = 4.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = climbG(3.6, 'happy', .95);
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.7, 8.5], items: [{ o: C, at: [.35, 2.1, .4] }, { o: jack(1.15, 'smug'), at: [-1.3, 2.4, 1.0], pop: 1.03, pulse: [.05, 8] }, { o: arrow2(.9, '#1f9d4d'), at: [1.55, 2.6, 1.0], rot: Math.PI / 2, pop: 2.53, bob: [.12, 8] }, say('THE JACK', 0, 5.85, 1.13, '#ff7a1a', { hide: 2.48 }), say('PUSHES SLOWLY UP', 0, 5.85, 2.53, '#1f9d4d')], f: t => C.userData.set(clamp01((t - 2.23) / 1.7), 0) });
}

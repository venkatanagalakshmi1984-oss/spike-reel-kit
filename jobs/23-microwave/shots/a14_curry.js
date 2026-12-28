// Anduke neellu unna koora tvaragaa vedekkutundi: so a watery curry heats fast.
import { Wd, clamp01, curry, ovenS, say, show, steam } from './micro.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  let S; return show(stage, dur, { set: st => ovenS(st), cam: [3.0, 9.8, 8.7], items: [{ o: curry(2.9, 'happy'), at: [0, 2.9, .4], mood: [[0, 'happy'], [2.07, 'shout']] }, say('WATERY CURRY', 0, 5.75, 0.95, '#2f7fd0', { hide: 1.95 }), say('HEATS FAST!', 0, 5.75, 1.99, '#e01b1b')], f: (t, { scene }) => { S ||= steam(scene, 22, '#ffffff', .6); S(t, clamp01((t - 1.57) / .6), 0, 3.7, 1.2, 1.4, 1); } });
}

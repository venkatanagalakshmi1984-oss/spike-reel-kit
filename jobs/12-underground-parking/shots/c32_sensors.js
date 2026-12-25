// Chaalaa chotla sensorle vaatini nidra leputaayi: the CO sensor smells smoke and wakes the sleeping fan.
import { Wd, fan, hall, nose2, say, show, steam } from './park.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  hall(stage); const f = fan(2.5, 'sleepy'); const s = steam(scene, 24, '#8b939b', .5);
  return show(stage, dur, { set: 'none', cam: [3.1, 9.8, 9], items: [{ o: nose2(1.5, 'worry'), at: [-1.0, 3.4, .8], pop: 0.17, jit: .01, mood: [[1.27, 'shout']] }, { o: f, at: [.85, 3.6, .2], mood: [[0, 'sleepy'], [2.17, 'happy']] }, say('SENSOR', -1.0, 4.6, 0.57, '#ffffff', { w: 1.7 }), say('WAKE UP!', 0, 5.85, 1.39, '#e01b1b')], shake: [2.17], f: t => { f.userData.blade(-Math.max(0, t - 2.07) * Math.max(0, t - 2.07) * 16); s(t, .7, -1.0, 1.9, 1, 1, .5); } });
}

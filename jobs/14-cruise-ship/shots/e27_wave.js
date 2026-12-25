// Ala vachi ship ni oopagaane sensorlu kanipedataayi: a big wave rocks the ship; the sensor alarm blinks.
import { Wd, cutSea, front, say, show, siren, waveGuy } from './cruise.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 2.9); const s = front(2.3, 'shout', { fins: true }); s.userData.fins(.02, 0);
  return show(stage, dur, { set: 'none', cam: [3.2, 10, 9], items: [{ o: s, at: [.35, 3.1, 0] }, { o: waveGuy(2.6, 'evil'), at: [-3.6, 2.6, .8], mv: [[0, 0.87, [-1.35, 2.7, .8], 'out']], bob: [.1, 6] }, { o: siren(), at: [1.35, 5.3, .8], pop: 2.03, pulse: [.12, 14] }, say('SENSOR: WAVE!', 0, 6.25, 2.17, '#e01b1b')], shake: [[0.87, .08], 2.17], f: (t, { I }) => { w(t); I[0].g.rotation.z = -.3 * Math.sin(Math.max(0, t - 0.77) * 3.2); } });
}

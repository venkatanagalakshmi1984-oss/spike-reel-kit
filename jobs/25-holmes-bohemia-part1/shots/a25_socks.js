// Poyina socksulu koodaa dorikaayi photo tappa: they even find the lost socks, but not the photo.
import { Wd, flat, say, show, sockP } from './holmes.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [2.9, 9.6, 8.6], items: [...[[-1.25, 3.0, '#ff8a3c'], [0, 3.7, '#2fbf6a'], [1.25, 3.0, '#e0527f']].map(([x, y, c], i) => ({ o: sockP(1.35, c, 'happy'), at: [x, y, .6 + (i === 1 ? -.2 : 0)], pop: 0.53 + i * .16, hop: [.12, 8], rot: (i - 1) * -.12, mood: [[0, 'happy'], [1.93, 'worry']] })), say('OLD SOCKS: FOUND!', 0, 5.6, 1.05, '#1f9d4d', { hide: 1.87 }), say('PHOTO: NOT FOUND!', 0, 5.6, 1.91, '#e01b1b')], shake: [1.95] });
}

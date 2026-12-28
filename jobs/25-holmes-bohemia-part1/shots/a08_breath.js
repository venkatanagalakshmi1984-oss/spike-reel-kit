// Watson annaadu nenu aayaasame lekkapedataa: Watson only counts his panting.
import { Wd, say, show, stairs, steam } from './holmes.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const S = steam(stage.scene, 18, '#ffffff', .4);
  return show(stage, dur, { set: st => stairs(st), cam: [2.8, 9.4, 8.2], who: [['watson', 0, 3.2, [[0, 'half worried open BELLY +sweat'], [0.83, 'half worried wavy BELLY +sweat'], [1.53, 'wide worried open BELLY +sweat'], [2.43, 'half worried wavy BELLY +sweat']], { z: 1.2, bob: .12, f: 12 }]], items: [say('HUFF... PUFF...', 0, 5.4, 1.55, '#2f7fd0')], f: t => S(t, .8, .75, 2.5, 1.6, 1.4, .5) });
}

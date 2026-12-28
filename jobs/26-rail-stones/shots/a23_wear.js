// Kaani raillu tirigi tirigi raallu koodaa arigipotaayi kindaki digipotaayi: trains run again and again, stones wear out and sink.
import { Wd, say, show, sideS, stoneG, trainS } from './rail.js';
export async function build({ dur = 4.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => sideS(st), cam: [3.0, 9.8, 8.7], items: [{ o: trainS(3.2, 'happy'), at: [-4.4, 2.75, .3], mv: [[0.13, 2.33, [4.6, 2.75, .3], 'lin']] }, { o: trainS(3.2, 'happy', '#c8322a'), at: [4.6, 2.75, .3], hide: 2.33 }, { o: stoneG(2.2, 'worry', 3), at: [0, 3.6, .9], pop: 2.29, grow: [2.73, 3.73, 1, .62], mv: [[3.79, 4.63, [0, 1.9, .9]]] }, say('AGAIN AND AGAIN', 0, 5.6, 1.21, '#2f7fd0', { hide: 2.63 }), say('STONES WEAR OUT', 0, 5.6, 2.83, '#e01b1b')] });
}

// Aa raatri dongalu board chadivaaru: that night the thieves shine a torch on the board and freeze.
import { THREE, Wd, freeBoard, hopA, jumpY, mk, orchard, pic, play, poly, rr, sm, squash, tree } from './mango.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
  /* night: true */ const tr = tree(scene, { x: 0, s: .9, z: -2.2, night: true }), beam = new THREE.Mesh(new THREE.CircleGeometry(1.6, 40), new THREE.MeshBasicMaterial({ color: '#ffe89a', transparent: true, opacity: .85, depthWrite: false })); beam.userData.billboard = true; scene.add(beam);
  const tch = pic(500, 240, .85, g => { rr(g, 20, 80, 300, 84, 20, '#e01b1b', '#1c1612', 16); poly(g, [[310, 70], [440, 20], [440, 224], [310, 174]], '#c9d2da', 16); });
  return play(stage, dur, { set: st => orchard(st), keys: [[0, [-.5, 3.1, 10.8], [-.2, 2.75, 0]], [dur, [.1, 3.0, 9.9], [0, 2.65, 0]]],
    toons: [{ who: 'pedda', h: 2.7, z: 1.7, legs: t => t < 1.20 ? 'walk' : '', looks: { a: ['- - smirk SNEAK', mk('calm')], b: ['- - open GIVE', mk('wide')] }, seq: [[0, 'a'], [1.70, 'b']], pos: t => [sm(t, 0, 1.20, -3.2, -.72), t < 1.20 ? hopA(t, 8, .1) : jumpY(t, 1.70, 1.95, .3), 0, ... squash(t, 1.95)] },
      { who: 'chinna', h: 2.55, z: 1.55, legs: t => t < 1.20 ? 'walk' : '', looks: { a: ['- - grin CARRY', mk('joy')], b: ['- - open HEAD', mk('wide')] }, seq: [[0, 'a'], [1.85, 'b']], pos: t => [sm(t, 0, 1.20, -4.6, -1.62), t < 1.20 ? hopA(t + .2, 8, .1) : jumpY(t, 1.85, 2.10, .3)] }],
    items: [{ o: freeBoard(2.4, 2.75), at: [.85, 0, .7] }, { o: tch, at: [-9, 0, 1.8] }],
    f: (t, { I, P }) => { tr.sway(t); const c = P[0].a.card.position; I[1].g.position.set(c.x + .75, c.y + 1.58, 1.85); I[1].g.rotation.z = .35; const k = t > 1.40; beam.visible = k; beam.position.set(.85, 2.75, .5); } });
}

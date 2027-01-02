// Character sheet for engine/lib/people.js: every person, pose and face. node engine/render.mjs people --stills 0.3,1.5
import * as THREE from 'three';
import * as Wd from '../lib/world.js';
import * as S from "../lib/story.js";
import { person, LOOK, POSE, FACE, blink } from '../lib/people.js';
export async function build({ dur = 6 } = {}) {
  const stage = Wd.makeStage(), { scene, camera } = stage; camera.fov = 34; camera.updateProjectionMatrix();
  S.paintSky(stage); const fl = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: '#c9c2b4', roughness: .9 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl);
  const names = Object.keys(LOOK), poses = Object.keys(POSE), faces = Object.keys(FACE), all = [];
  names.forEach((n, i) => { const p = person(LOOK[n]); p.g.position.set((i % 4 - 1.5) * .95, 0, 2 - Math.floor(i / 4) * 2.1); p.i = i; scene.add(p.g); all.push(p); });
  poses.forEach((n, i) => { const p = person(LOOK[names[i % names.length]]); p.g.position.set((i % 4 - 1.5) * .95, 0, -2.4 - Math.floor(i / 4) * 2.3); p.g.rotation.y = .35; p.i = i; p.P = n; scene.add(p.g); all.push(p); });
  return { stage, duration: dur, captions: [], update(t) { if (t < 1) { camera.position.set(0, 6.2, 13.5); camera.lookAt(0, .2, -.6); } else if (t < 2) { camera.position.set(-.6, 1.5, 6.2); camera.lookAt(-.45, 1.1, 2); } else { camera.position.set(1, 1.7, 6.2); camera.lookAt(.6, .9, 2); } Wd.followShadow(stage, new THREE.Vector3(0, 0, -2)); all.forEach(p => p.pose(p.P ? POSE[p.P](t) : POSE.idle(t + p.i), { face: faces[(p.i + (p.P ? 3 : 0)) % faces.length], blink: blink(t, p.i) })); } };
}

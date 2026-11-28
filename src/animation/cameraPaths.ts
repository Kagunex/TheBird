import {MathUtils, Vector3} from 'three';
import {SCENES} from './sceneTimings';

type Shot = {from: Vector3; to: Vector3; targetFrom: Vector3; targetTo: Vector3; fov: number};
const shots: Shot[] = [
  {from: new Vector3(0, 0, 28), to: new Vector3(0, 1, 13), targetFrom: new Vector3(0, 0, 0), targetTo: new Vector3(0, 0, 0), fov: 48},
  {from: new Vector3(0, 8, 24), to: new Vector3(7, 3, 16), targetFrom: new Vector3(0, 0, 0), targetTo: new Vector3(0, 0, 0), fov: 48},
  {from: new Vector3(8, 3, 14), to: new Vector3(-7, 2, 11), targetFrom: new Vector3(0, 0, 0), targetTo: new Vector3(0, 0, 0), fov: 42},
  {from: new Vector3(0, 9, 21), to: new Vector3(6, 2, 15), targetFrom: new Vector3(0, 0, 0), targetTo: new Vector3(0, 0, 0), fov: 49},
  {from: new Vector3(-8, 3, 12), to: new Vector3(7, 1, 9), targetFrom: new Vector3(0, 0, 0), targetTo: new Vector3(0, 0, 0), fov: 39},
  {from: new Vector3(7, 1, 10), to: new Vector3(-6, 2, 8), targetFrom: new Vector3(0, 0, 0), targetTo: new Vector3(0, 0, 0), fov: 37},
  {from: new Vector3(0, 2, 17), to: new Vector3(-5, 2, 14), targetFrom: new Vector3(0, 0, 0), targetTo: new Vector3(0, 0, 0), fov: 43},
  {from: new Vector3(0, 2, 13), to: new Vector3(0, 3, 48), targetFrom: new Vector3(0, 0, 0), targetTo: new Vector3(0, 0, 0), fov: 46},
];

export function cameraPose(frame: number) {
  const found = SCENES.findIndex((scene) => frame >= scene.start && frame < scene.end);
  const index = Math.max(0, found);
  const scene = SCENES[index] ?? SCENES[SCENES.length - 1];
  const shot = shots[index];
  const p = Math.min(1, Math.max(0, (frame - scene.start) / (scene.end - scene.start)));
  const eased = p * p * (3 - 2 * p);
  const position = shot.from.clone().lerp(shot.to, eased);
  // A restrained arc adds parallax without letting the camera intersect scene objects.
  position.x += Math.sin(p * Math.PI) * (index % 2 === 0 ? 1.1 : -1.1);
  const target = shot.targetFrom.clone().lerp(shot.targetTo, eased);
  return {position, target, fov: MathUtils.lerp(shot.fov, shot.fov - 3, eased)};
}

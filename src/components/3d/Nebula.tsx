import React from 'react';
import {shaderMaterial} from '@react-three/drei';
import {extend, type ThreeElement} from '@react-three/fiber';
import {Color} from 'three';
import {nebulaFragment, nebulaVertex} from '../../shaders/nebula/nebula.glsl';

const NebulaMaterial = shaderMaterial({uTime: 0, uColorA: new Color('#493364'), uColorB: new Color('#bd604d')}, nebulaVertex, nebulaFragment, (m) => {m.transparent = true; m.depthWrite = false;});
extend({NebulaMaterial});
declare module '@react-three/fiber' {interface ThreeElements {nebulaMaterial: ThreeElement<typeof NebulaMaterial>}}

export const Nebula: React.FC<{time: number; position?: [number, number, number]; scale?: [number, number, number]}> = ({time, position=[0,0,-8], scale=[30,17,1]}) => (
  <mesh position={position} scale={scale}>
    <planeGeometry args={[1,1,1,1]}/>
    <nebulaMaterial uTime={time} transparent depthWrite={false}/>
  </mesh>
);

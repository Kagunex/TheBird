import React from 'react';
import {shaderMaterial} from '@react-three/drei';
import {extend, type ThreeElement} from '@react-three/fiber';
import {Color, AdditiveBlending} from 'three';
import {planetFragment, planetVertex} from '../../shaders/planet/surface.glsl';
import {atmosphereFragment, atmosphereVertex} from '../../shaders/atmosphere/atmosphere.glsl';

const SurfaceMaterial = shaderMaterial({uTime:0,uMolten:0.8,uOcean:new Color('#172d42'),uLand:new Color('#6b3825')},planetVertex,planetFragment);
const AtmosphereMaterial = shaderMaterial({uColor:new Color('#f07b42'),uOpacity:0.8},atmosphereVertex,atmosphereFragment,(m)=>{m.transparent=true;m.depthWrite=false;m.blending=AdditiveBlending;});
extend({SurfaceMaterial,AtmosphereMaterial});
declare module '@react-three/fiber' {interface ThreeElements {surfaceMaterial: ThreeElement<typeof SurfaceMaterial>;atmosphereMaterial: ThreeElement<typeof AtmosphereMaterial>}}

export const Planet: React.FC<{time:number;radius?:number;molten?:number;atmosphere?:string;position?:[number,number,number];rotation?:number}> = ({time,radius=2,molten=.7,atmosphere='#ed7548',position=[0,0,0],rotation=0}) => (
 <group position={position} rotation={[0,rotation+time*.001,0]}>
  <mesh><sphereGeometry args={[radius,96,64]}/><surfaceMaterial uTime={time} uMolten={molten}/></mesh>
  <mesh scale={1.075}><sphereGeometry args={[radius,64,48]}/><atmosphereMaterial uColor={new Color(atmosphere)} uOpacity={0.85}/></mesh>
 </group>
);

import React from 'react';
import {shaderMaterial} from '@react-three/drei';
import {extend, type ThreeElement} from '@react-three/fiber';
import {Color, AdditiveBlending} from 'three';
import {starFragment, starVertex} from '../../shaders/solar/star.glsl';
import {coronaFragment,coronaVertex,flareFragment,flareVertex} from '../../shaders/solar/corona.glsl';

const StellarMaterial = shaderMaterial({uTime: 0}, starVertex, starFragment, (m) => {m.toneMapped=false;});
const CoronaMaterial=shaderMaterial({uTime:0},coronaVertex,coronaFragment,(m)=>{m.transparent=true;m.depthWrite=false;m.blending=AdditiveBlending;m.toneMapped=false;});
const FlareMaterial=shaderMaterial({uTime:0},flareVertex,flareFragment,(m)=>{m.transparent=true;m.depthWrite=false;m.blending=AdditiveBlending;m.side=2;m.toneMapped=false;});
extend({StellarMaterial,CoronaMaterial,FlareMaterial});
declare module '@react-three/fiber' {interface ThreeElements {stellarMaterial: ThreeElement<typeof StellarMaterial>;coronaMaterial:ThreeElement<typeof CoronaMaterial>;flareMaterial:ThreeElement<typeof FlareMaterial>}}

export const Star: React.FC<{time: number; radius?: number}> = ({time,radius=1.2}) => (
 <group>
  <mesh>
   <sphereGeometry args={[radius,64,48]}/><stellarMaterial uTime={time}/>
  </mesh>
  <mesh scale={1.18}><sphereGeometry args={[radius,48,32]}/><coronaMaterial uTime={time}/></mesh>
  <mesh scale={1.12}><sphereGeometry args={[radius,48,32]}/><meshBasicMaterial color="#ff9a50" transparent opacity={0.11} side={2} blending={AdditiveBlending} depthWrite={false}/></mesh>
  <mesh position={[0,radius*.73,0]} rotation={[0,0,-.36]} scale={[radius*1.35,.18,.22]}><sphereGeometry args={[1,32,20]}/><flareMaterial uTime={time}/></mesh>
  <mesh position={[radius*.2,-radius*.84,0]} rotation={[0,0,.48]} scale={[radius*.92,.12,.16]}><sphereGeometry args={[1,32,20]}/><flareMaterial uTime={time+2.4}/></mesh>
  <pointLight color="#ffbd78" intensity={125} distance={80} decay={2}/>
 </group>
);

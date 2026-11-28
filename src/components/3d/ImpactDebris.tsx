import React, {useMemo, useRef} from 'react';
import {InstancedMesh,Object3D,Color,MathUtils} from 'three';
import {hash01,seededSphere} from '../../animation/particleMotion';
import {shaderMaterial} from '@react-three/drei';
import {extend,type ThreeElement} from '@react-three/fiber';
import {asteroidFragment,asteroidVertex} from '../../shaders/planet/asteroid.glsl';

const AsteroidMaterial=shaderMaterial({},asteroidVertex,asteroidFragment);
extend({AsteroidMaterial});
declare module '@react-three/fiber' {interface ThreeElements {asteroidMaterial:ThreeElement<typeof AsteroidMaterial>}}

export const ImpactDebris:React.FC<{frame:number;count?:number;burst?:number}> = ({frame,count=900,burst=0})=>{
 const ref=useRef<InstancedMesh>(null);const dummy=useMemo(()=>new Object3D(),[]);const tint=useMemo(()=>new Color('#c2764a'),[]);
 const progress=MathUtils.clamp((frame-burst)/90,0,1);
 for(let i=0;i<count;i++){
  const [sx,sy,sz]=seededSphere(i,count,1);const initial=1.2+hash01(i+51)*.8;const travel=progress*(2.2+hash01(i+301)*5.5);
  dummy.position.set(sx*(initial+travel),sy*(initial+travel)*.68,sz*(initial+travel));
  dummy.rotation.set(frame*.015+i,frame*.009+i*.4,frame*.01);dummy.scale.setScalar(.018+hash01(i+82)*.07);dummy.updateMatrix();ref.current?.setMatrixAt(i,dummy.matrix);ref.current?.setColorAt(i,tint);
 }
 if(ref.current){ref.current.instanceMatrix.needsUpdate=true;if(ref.current.instanceColor)ref.current.instanceColor.needsUpdate=true;}
 return <instancedMesh ref={ref} args={[undefined,undefined,count]} frustumCulled={false}><dodecahedronGeometry args={[1,0]}/><asteroidMaterial/></instancedMesh>;
};

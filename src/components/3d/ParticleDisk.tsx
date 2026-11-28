import React, {useMemo, useRef} from 'react';
import {InstancedMesh, Object3D} from 'three';
import {diskParticle} from '../../animation/particleMotion';
import {shaderMaterial} from '@react-three/drei';
import {extend,type ThreeElement} from '@react-three/fiber';
import {Color} from 'three';
import {dustFragment,dustVertex} from '../../shaders/particles/dust.glsl';

const DustMaterial=shaderMaterial({uTime:0,uTint:new Color('#b6a38d'),uOpacity:1},dustVertex,dustFragment);
extend({DustMaterial});
declare module '@react-three/fiber' {interface ThreeElements {dustMaterial:ThreeElement<typeof DustMaterial>}}

export const ParticleDisk: React.FC<{frame:number;count?:number;inner?:number;outer?:number;speed?:number;color?:string;opacity?:number}> = ({frame,count=1800,inner=2.8,outer=8,speed=.62,color='#b6a38d',opacity=.88}) => {
 const ref=useRef<InstancedMesh>(null);
 const dummy=useMemo(()=>new Object3D(),[]);
 const tint=useMemo(()=>new Color(color),[color]);
 for(let i=0;i<count;i++){
  const [x,y,z]=diskParticle(i,frame,count,inner,outer,speed);
  const size=.012+((i*17)%11)/1200;
  dummy.position.set(x,y,z); dummy.rotation.set((i%7)*.2,frame*.003+i*.7,(i%13)*.13); dummy.scale.setScalar(size); dummy.updateMatrix(); ref.current?.setMatrixAt(i,dummy.matrix); ref.current?.setColorAt(i,tint);
 }
 if(ref.current){ref.current.instanceMatrix.needsUpdate=true;if(ref.current.instanceColor)ref.current.instanceColor.needsUpdate=true;}
 return <instancedMesh ref={ref} args={[undefined,undefined,count]} frustumCulled={false}>
  <icosahedronGeometry args={[1,1]}/><dustMaterial uTime={frame} uTint={tint} uOpacity={opacity} transparent={opacity<1}/>
 </instancedMesh>;
};

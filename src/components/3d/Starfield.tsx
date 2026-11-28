import React, {useMemo} from 'react';
import {Points, PointMaterial} from '@react-three/drei';
import {BufferGeometry, Float32BufferAttribute} from 'three';
import {hash01} from '../../animation/particleMotion';

export const Starfield: React.FC<{count?:number;spread?:number;frame:number}> = ({count=1400,spread=95,frame}) => {
 const geometry=useMemo(()=>{
  const positions=new Float32Array(count*3);
  for(let i=0;i<count;i++){
   const z=hash01(i+1)*2-1, angle=hash01(i+3000)*Math.PI*2, r=Math.sqrt(1-z*z)*spread;
   positions[i*3]=Math.cos(angle)*r;positions[i*3+1]=z*spread*.62;positions[i*3+2]=Math.sin(angle)*r-25;
  }
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(positions,3));return g;
 },[count,spread]);
 return <points geometry={geometry} rotation={[0,frame*.00008,0]}>
  <PointMaterial color="#d7e5ff" size={.075} sizeAttenuation transparent opacity={.8} depthWrite={false}/>
 </points>;
};

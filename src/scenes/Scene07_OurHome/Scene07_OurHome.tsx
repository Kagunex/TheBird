import React from 'react';
import {DeepSpace} from '../../components/effects/DeepSpace';
import {Planet} from '../../components/3d/Planet';

export const Scene07_OurHome:React.FC<{frame:number}>=({frame})=><>
 <DeepSpace frame={frame} nebula={false}/>
 <Planet time={frame/30} radius={3.25} molten={.04} atmosphere="#4d9aca" rotation={frame*.002}/>
 <mesh position={[0,0,-.18]} scale={1.085}><sphereGeometry args={[3.25,64,48]}/><meshBasicMaterial color="#72c9ef" transparent opacity={.035} side={2} depthWrite={false}/></mesh>
 <directionalLight position={[-8,5,8]} intensity={2.4} color="#c5e6ff"/>
</>;

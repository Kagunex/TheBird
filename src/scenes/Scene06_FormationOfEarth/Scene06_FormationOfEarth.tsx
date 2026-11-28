import React from 'react';
import {DeepSpace} from '../../components/effects/DeepSpace';
import {Planet} from '../../components/3d/Planet';
import {ImpactDebris} from '../../components/3d/ImpactDebris';

export const Scene06_FormationOfEarth:React.FC<{frame:number}>=({frame})=><>
 <DeepSpace frame={frame} nebula={false}/>
 <Planet time={frame/30} radius={3.05} molten={.76} atmosphere="#ec5b32" rotation={frame*.001}/>
 <ImpactDebris frame={frame-4350} count={440} burst={0}/>
 <mesh rotation={[Math.PI/2,.18,frame*.0008]}><torusGeometry args={[4.1,.012,4,160]}/><meshBasicMaterial color="#d77c50" transparent opacity={.44}/></mesh>
 <pointLight position={[-5,4,5]} intensity={80} color="#ff7a43" distance={34} decay={2}/>
</>;

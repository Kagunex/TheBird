import React from 'react';
import {DeepSpace} from '../../components/effects/DeepSpace';
import {AccretionBand} from '../../components/3d/AccretionBand';
import {Star} from '../../components/3d/Star';
import {Planet} from '../../components/3d/Planet';
import {OrbitGuide} from '../../components/3d/OrbitGuide';

export const Scene04_WorldsFromDust:React.FC<{frame:number}>=({frame})=><>
 <DeepSpace frame={frame} nebula={false}/><AccretionBand frame={frame}/><Star time={frame/30} radius=.82/>
 {[4.2,6.8,9.5].map((r,i)=><OrbitGuide key={r} radius={r}/>)}
 {[0,1,2,3].map((i)=>{const a=frame*.006*(1.35-i*.15)+i*1.5;const r=3.4+i*1.5;return <Planet key={i} time={frame/30} radius={.22+i*.13} molten={.3} position={[Math.cos(a)*r,Math.sin(a*1.1)*.08,Math.sin(a)*r]} rotation={a}/>;})}
</>;

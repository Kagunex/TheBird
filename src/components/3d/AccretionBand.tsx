import React from 'react';
import {ParticleDisk} from './ParticleDisk';

export const AccretionBand:React.FC<{frame:number;outer?:number}> = ({frame,outer=9})=><group rotation={[.08,0,-.035]}>
 <ParticleDisk frame={frame} count={2400} inner={2.2} outer={outer} speed={.72} color="#b18b67"/>
 <mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[5.4,.008,4,160]}/><meshBasicMaterial color="#e2955d" transparent opacity={.22}/></mesh>
 <mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[7.4,.005,4,160]}/><meshBasicMaterial color="#6d7c9c" transparent opacity={.16}/></mesh>
</group>;

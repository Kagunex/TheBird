import React from 'react';
import {DeepSpace} from '../../components/effects/DeepSpace';
import {Nebula} from '../../components/3d/Nebula';
import {ParticleDisk} from '../../components/3d/ParticleDisk';

export const Scene01_Opening:React.FC<{frame:number}>=({frame})=><>
 <DeepSpace frame={frame}/><Nebula time={frame/30} position={[-3,1,-7]} scale={[22,12,1]}/>
 <ParticleDisk frame={frame} count={620} inner={4} outer={18} speed=.12 color="#7b819a" opacity={.42}/>
</>;

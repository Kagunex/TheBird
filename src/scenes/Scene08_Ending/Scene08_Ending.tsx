import React from 'react';
import {DeepSpace} from '../../components/effects/DeepSpace';
import {Planet} from '../../components/3d/Planet';

export const Scene08_Ending:React.FC<{frame:number}>=({frame})=><>
 <DeepSpace frame={frame} nebula={false}/>
 <Planet time={frame/30} radius={2.4} molten={.025} atmosphere="#4d9aca" rotation={frame*.0016}/>
 <directionalLight position={[-8,4,6]} intensity={2.2} color="#d5e8ff"/>
</>;

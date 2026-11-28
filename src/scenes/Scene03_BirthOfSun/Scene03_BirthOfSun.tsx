import React from 'react';
import {DeepSpace} from '../../components/effects/DeepSpace';
import {Star} from '../../components/3d/Star';
import {ParticleDisk} from '../../components/3d/ParticleDisk';

export const Scene03_BirthOfSun:React.FC<{frame:number}>=({frame})=><>
 <DeepSpace frame={frame} nebula={false}/>
 <ParticleDisk frame={frame} count={2600} inner={2.4} outer={10} speed=.42 color="#c4966c"/>
 <Star time={frame/30} radius={2.05}/>
 {[0,1,2].map((i)=><mesh key={i} rotation={[.2+i*.9,frame*.002+i*2,Math.PI/2]} scale={[1,1,1]} position={[0,.15*i,0]}>
  <torusGeometry args={[2.35+i*.3,.025,8,100,Math.PI*.8]}/><meshBasicMaterial color={i===1?'#ffe0a8':'#ee8c4f'} transparent opacity={.25-i*.05}/>
 </mesh>)}
</>;

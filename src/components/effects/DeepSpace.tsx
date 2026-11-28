import React from 'react';
import {Starfield} from '../3d/Starfield';
import {Nebula} from '../3d/Nebula';

export const DeepSpace:React.FC<{frame:number;nebula?:boolean}> = ({frame,nebula=true})=><>
 <color attach="background" args={['#02040a']}/>
 <Starfield frame={frame}/>
 {nebula&&<Nebula time={frame/30} position={[0,0,-20]} scale={[48,28,1]}/>}
 <ambientLight intensity={.12}/>
 <directionalLight position={[-8,9,7]} intensity={1.1} color="#b6c8ff"/>
</>;

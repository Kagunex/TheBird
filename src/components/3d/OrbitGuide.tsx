import React from 'react';

export const OrbitGuide:React.FC<{radius:number;color?:string}> = ({radius,color='#a9c8d4'})=><mesh rotation={[Math.PI/2,0,0]}>
 <torusGeometry args={[radius,.006,3,180]}/><meshBasicMaterial color={color} transparent opacity={.28}/>
</mesh>;

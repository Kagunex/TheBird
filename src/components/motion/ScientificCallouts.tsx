import React from 'react';
import {interpolate} from 'remotion';
import {SCENES} from '../../animation/sceneTimings';

const facts:Record<string,{label:string;value:string}>={
 cloud:{label:'AWAN MOLEKULER',value:'Gas + debu antar-bintang'},
 sun:{label:'MATAHARI MUDA',value:'Terbentuk di pusat piringan'},
 dust:{label:'AKRESI',value:'Butir → planetesimal → embrio planet'},
 collision:{label:'PERTUMBUHAN PLANET',value:'Tabrakan dan penggabungan'},
 earth:{label:'BUMI HADEAN',value:'Diferensiasi + pelepasan volatil'},
 home:{label:'ATMOSFER BUMI',value:'Berubah sepanjang waktu'},
};
export const ScientificCallouts:React.FC<{frame:number}>=({frame})=>{
 const scene=SCENES.find(s=>frame>=s.start&&frame<s.end);const fact=scene?facts[scene.id]:undefined;
 if(!fact)return null;
 const local=frame-(scene?.start??0);const opacity=interpolate(local,[45,75,scene!.end-scene!.start-60,scene!.end-scene!.start-20],[0,.82,.82,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <div style={{position:'absolute',right:116,top:'44%',maxWidth:360,borderLeft:'1px solid rgba(222,179,127,.7)',padding:'4px 0 4px 18px',color:'#dce4ea',fontFamily:'Arial, sans-serif',opacity}}>
  <div style={{fontSize:11,letterSpacing:'.2em',color:'#e4b274',marginBottom:9}}>{fact.label}</div><div style={{fontSize:16,lineHeight:1.45}}>{fact.value}</div>
 </div>;
};

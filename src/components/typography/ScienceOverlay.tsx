import React from 'react';
import {interpolate} from 'remotion';
import {SCENES} from '../../animation/sceneTimings';

const timeLabels=['≈ 4,567 MILIAR TAHUN LALU','KERUNTUHAN · SKALA WAKTU TAK LINIER','MATAHARI MUDA · PIRINGAN TERSISA','JUTAAN TAHUN · AKRESI','PULUHAN JUTAAN TAHUN · TUMBUKAN','HADEAN · 4,567–4,000 JUTA TAHUN LALU','BUMI TERUS BERUBAH','HARI INI'];
export const ScienceOverlay:React.FC<{frame:number}>=({frame})=>{
 const index=Math.max(0,SCENES.findIndex(s=>frame>=s.start&&frame<s.end));const scene=SCENES[index]??SCENES[7];
 const local=frame-scene.start;const opacity=interpolate(local,[0,24,scene.end-scene.start-24,scene.end-scene.start],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const isEnd=scene.id==='ending';
 return <>
  {!isEnd&&<div style={{position:'absolute',top:72,left:112,color:'#f1f4f8',fontFamily:'Arial, sans-serif',letterSpacing:'.22em',fontSize:16,opacity:.74}}>
   <div style={{fontSize:12,color:'#e5a970',marginBottom:12}}>THE BIRTH OF A PLANET <span style={{color:'#687787'}}> / {String(index+1).padStart(2,'0')}</span></div>
   <div style={{fontSize:20,letterSpacing:'.18em',opacity}}>{scene.label}</div>
   <div style={{fontSize:11,letterSpacing:'.12em',color:'#9bacba',marginTop:9,opacity}}>{timeLabels[index]}</div>
  </div>}
  {isEnd&&<div style={{position:'absolute',left:100,right:100,top:'38%',textAlign:'center',opacity:interpolate(frame,[6240,6300,6630,6700],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
   <div style={{height:1,width:170,background:'#e4b274',margin:'0 auto 28px'}}/>
   <div style={{fontFamily:'Arial, sans-serif',fontSize:49,letterSpacing:'.24em',fontWeight:300,color:'#f5f0e8'}}>THE BIRTH OF A PLANET</div>
   <div style={{fontFamily:'Arial, sans-serif',fontSize:18,letterSpacing:'.28em',color:'#b9c6d3',marginTop:20}}>THE STORY OF OUR COSMIC ORIGINS</div>
  </div>}
  <div style={{position:'absolute',bottom:43,left:112,right:112,height:1,background:'rgba(180,198,213,.25)'}}>
   <div style={{height:2,width:`${Math.max(0,Math.min(100,frame/6750*100))}%`,background:'linear-gradient(90deg,#d99b65,#8bb9c6)'}}/>
   <div style={{position:'absolute',top:12,left:0,fontFamily:'Arial, sans-serif',fontSize:11,letterSpacing:'.14em',color:'#8291a0'}}>WAKTU KOSMIK · ILUSTRASI SKEMATIS</div>
  </div>
 </>;
};

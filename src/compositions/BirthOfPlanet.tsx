import React from 'react';
import {AbsoluteFill,interpolate,useCurrentFrame,useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {Bloom,EffectComposer} from '@react-three/postprocessing';
import {SCENES} from '../animation/sceneTimings';
import {CameraRig} from '../components/3d/CameraRig';
import {SubtitleTrack} from '../components/typography/SubtitleTrack';
import {ScienceOverlay} from '../components/typography/ScienceOverlay';
import {ScientificCallouts} from '../components/motion/ScientificCallouts';
import {AudioBed} from '../audio/AudioBed';
import {VIDEO} from '../config/video';
import {Scene01_Opening} from '../scenes/Scene01_Opening/Scene01_Opening';
import {Scene02_CosmicCloud} from '../scenes/Scene02_CosmicCloud/Scene02_CosmicCloud';
import {Scene03_BirthOfSun} from '../scenes/Scene03_BirthOfSun/Scene03_BirthOfSun';
import {Scene04_WorldsFromDust} from '../scenes/Scene04_WorldsFromDust/Scene04_WorldsFromDust';
import {Scene05_CosmicCollisions} from '../scenes/Scene05_CosmicCollisions/Scene05_CosmicCollisions';
import {Scene06_FormationOfEarth} from '../scenes/Scene06_FormationOfEarth/Scene06_FormationOfEarth';
import {Scene07_OurHome} from '../scenes/Scene07_OurHome/Scene07_OurHome';
import {Scene08_Ending} from '../scenes/Scene08_Ending/Scene08_Ending';

const sceneComponents=[Scene01_Opening,Scene02_CosmicCloud,Scene03_BirthOfSun,Scene04_WorldsFromDust,Scene05_CosmicCollisions,Scene06_FormationOfEarth,Scene07_OurHome,Scene08_Ending];
const VisualScene:React.FC<{frame:number}> = ({frame})=>{
 const index=Math.max(0,SCENES.findIndex(s=>frame>=s.start&&frame<s.end));
 const Scene=sceneComponents[index]??Scene08_Ending;
 return <Scene frame={frame}/>;
};

export const BirthOfPlanet:React.FC<{includeAudio?:boolean}>=({includeAudio=true})=>{
 const frame=useCurrentFrame();const {width,height}=useVideoConfig();
 const sourceFrame=frame*(SCENES[SCENES.length-1].end/VIDEO.durationInFrames);
 // Short black bridges conceal hard geography changes between chapters.
 const cut=SCENES.slice(1).reduce((nearest,s)=>Math.min(nearest,Math.abs(sourceFrame-s.start)),9999);
 const curtain=interpolate(cut,[0,5,10],[.82,0,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const fadeOut=interpolate(sourceFrame,[6700,6750],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <AbsoluteFill style={{backgroundColor:'#02040a',overflow:'hidden'}}>
  <ThreeCanvas width={width} height={height} camera={{fov:45,position:[0,0,20]}} dpr={[1,1.35]} gl={{antialias:true,powerPreference:'high-performance'}}>
   <CameraRig frame={sourceFrame}/><VisualScene frame={sourceFrame}/>
   <EffectComposer multisampling={0}><Bloom intensity={.72} luminanceThreshold={.72} luminanceSmoothing={.25} mipmapBlur/></EffectComposer>
  </ThreeCanvas>
  <AbsoluteFill style={{pointerEvents:'none'}}>
   <ScienceOverlay frame={sourceFrame}/><ScientificCallouts frame={sourceFrame}/><SubtitleTrack/>
   <div style={{position:'absolute',inset:0,background:'#02040a',opacity:Math.max(curtain,fadeOut),pointerEvents:'none'}}/>
  </AbsoluteFill>
  <AudioBed enabled={includeAudio}/>
 </AbsoluteFill>;
};

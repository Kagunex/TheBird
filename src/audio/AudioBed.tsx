import React from 'react';
import {Audio,interpolate,Sequence,staticFile} from 'remotion';
import {AUDIO_ASSETS} from './audioPlan';
import {SCENES} from '../animation/sceneTimings';
import {VIDEO} from '../config/video';

const sourceDuration=SCENES[SCENES.length-1].end;
const timelineScale=VIDEO.durationInFrames/sourceDuration;

export const AudioBed:React.FC<{enabled:boolean}>=({enabled})=>enabled?<>
 {AUDIO_ASSETS.map((asset)=>{
  const from=Math.round(asset.start*timelineScale);
  const durationInFrames=Math.max(1,Math.round(asset.duration*timelineScale));
  return <Sequence key={asset.id} from={from} durationInFrames={durationInFrames}>
  <Audio src={staticFile(asset.path)} volume={(frame)=>interpolate(frame,[0,24,durationInFrames-24,durationInFrames],[0,asset.gain,asset.gain,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}/>
 </Sequence>;
 })}
</>:null;

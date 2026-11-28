import React from 'react';
import {interpolate,useCurrentFrame} from 'remotion';
import {CAPTIONS} from '../../subtitles/narration';

export const SubtitleTrack:React.FC=()=>{
 const frame=useCurrentFrame();const caption=CAPTIONS.find((c)=>frame>=c.start&&frame<c.end);
 if(!caption)return null;
 const opacity=interpolate(frame,[caption.start,caption.start+10,caption.end-10,caption.end],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <div style={{position:'absolute',bottom:90,left:260,right:260,textAlign:'center',color:'#f4f6fa',fontFamily:'Arial, sans-serif',fontSize:31,fontWeight:400,lineHeight:1.42,textShadow:'0 2px 14px #000',opacity,letterSpacing:'.015em'}}>{caption.text}</div>;
};

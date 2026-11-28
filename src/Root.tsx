import React from 'react';
import {Composition} from 'remotion';
import {BirthOfPlanet} from './compositions/BirthOfPlanet';
import {VIDEO} from './config/video';

export const Root: React.FC = () => (
  <Composition
    id="BirthOfPlanet"
    component={BirthOfPlanet}
    durationInFrames={VIDEO.durationInFrames}
    fps={VIDEO.fps}
    width={VIDEO.width}
    height={VIDEO.height}
    defaultProps={{includeAudio: true}}
  />
);

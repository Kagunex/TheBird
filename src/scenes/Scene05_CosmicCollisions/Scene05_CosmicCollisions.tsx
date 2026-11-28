import React from 'react';
import { MathUtils } from 'three';
import { DeepSpace } from '../../components/effects/DeepSpace';
import { Planet } from '../../components/3d/Planet';
import { ImpactDebris } from '../../components/3d/ImpactDebris';

interface Scene05CosmicCollisionsProps {
  frame: number;
}

export const Scene05_CosmicCollisions: React.FC<Scene05CosmicCollisionsProps> = ({ frame }) => {
  const localFrame = frame - 3300;
  const approach = MathUtils.smoothstep(localFrame, 170, 360);

  return (
    <>
      <DeepSpace frame={frame} nebula={false} />

      <group position={[-1.1, 0, 0]}>
        <Planet
          time={frame / 30}
          radius={1.7}
          molten={0.82}
          position={[0, 0, 0]}
        />
      </group>

      <group
        position={[
          4.8 - approach * 3.25,
          0.4 + Math.sin(frame / 13) * 0.08,
          0,
        ]}
        rotation={[0.1, 0, frame * 0.001]}
      >
        <Planet
          time={frame / 30}
          radius={0.86}
          molten={0.9}
          atmosphere="#fa9a5b"
        />
      </group>

      <ImpactDebris
        frame={localFrame}
        count={1100}
        burst={330}
      />

      <pointLight
        position={[1.5, 0, 0]}
        color="#ffd394"
        intensity={localFrame > 325 && localFrame < 480 ? 70 : 1}
        distance={15}
        decay={2}
      />
    </>
  );
};

import React from 'react';
import { DeepSpace } from '../../components/effects/DeepSpace';
import { Nebula } from '../../components/3d/Nebula';
import { ParticleDisk } from '../../components/3d/ParticleDisk';
import { Star } from '../../components/3d/Star';

interface Scene02CosmicCloudProps {
  frame: number;
}

export const Scene02_CosmicCloud: React.FC<Scene02CosmicCloudProps> = ({ frame }) => {
  return (
    <>
      <DeepSpace frame={frame} />

      <Nebula
        time={frame / 30}
        position={[0, 0, -6]}
        scale={[32, 19, 1]}
      />

      <group rotation={[0.12, 0, 0.08]}>
        <ParticleDisk
          frame={frame}
          count={2200}
          inner={1.4}
          outer={11}
          speed={0.25}
          color="#a98c8a"
          opacity={0.7}
        />
      </group>

      <mesh scale={0.7}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshBasicMaterial
          color="#b96b54"
          transparent
          opacity={0.16}
        />
      </mesh>

      <Star
        time={frame / 30}
        radius={0.28}
      />
    </>
  );
};

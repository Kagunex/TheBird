import React from 'react';
import { DeepSpace } from '../../components/effects/DeepSpace';
import { Star } from '../../components/3d/Star';
import { ParticleDisk } from '../../components/3d/ParticleDisk';

interface Scene03BirthOfSunProps {
  frame: number;
}

export const Scene03_BirthOfSun: React.FC<Scene03BirthOfSunProps> = ({ frame }) => {
  return (
    <>
      <DeepSpace frame={frame} nebula={false} />

      <ParticleDisk
        frame={frame}
        count={2600}
        inner={2.4}
        outer={10}
        speed={0.42}
        color="#c4966c"
      />

      <Star time={frame / 30} radius={2.05} />

      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          rotation={[0.2 + i * 0.9, frame * 0.002 + i * 2, Math.PI / 2]}
          scale={[1, 1, 1]}
          position={[0, 0.15 * i, 0]}
        >
          <torusGeometry
            args={[2.35 + i * 0.3, 0.025, 8, 100, Math.PI * 0.8]}
          />
          <meshBasicMaterial
            color={i === 1 ? '#ffe0a8' : '#ee8c4f'}
            transparent
            opacity={0.25 - i * 0.05}
          />
        </mesh>
      ))}
    </>
  );
};

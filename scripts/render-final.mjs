import { spawnSync } from 'node:child_process';

const result = spawnSync(
  'npx',
  [
    'remotion',
    'render',
    'src/index.ts',
    'BirthOfPlanet',
    'out/the-birth-of-a-planet.mp4',
    '--codec=h264',
    '--audio-codec=aac',
    '--gl=swangle',
  ],
  {
    stdio: 'inherit',
    shell: false,
    env: {
      ...process.env,
      LIBGL_ALWAYS_SOFTWARE: '1',
    },
  }
);

process.exit(result.status ?? 1);

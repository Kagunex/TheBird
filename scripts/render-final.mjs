import {spawnSync} from 'node:child_process';

// Run manually only after assets are supplied and the requested review has occurred.
const result=spawnSync('npx',['remotion','render','src/index.ts','BirthOfPlanet','out/the-birth-of-a-planet.mp4','--codec=h264','--audio-codec=aac'],{stdio:'inherit',shell:false});
process.exit(result.status??1);

import {existsSync,readFileSync} from 'node:fs';

const source=readFileSync(new URL('../src/audio/audioPlan.ts',import.meta.url),'utf8');
const paths=[...source.matchAll(/path:'([^']+)'/g)].map((match)=>match[1]);
const missing=paths.filter((path)=>!existsSync(`public/${path}`));
if(missing.length){
 console.log('Audio assets not yet supplied:');
 for(const path of missing)console.log(`- public/${path}`);
 console.log('Keep includeAudio=false until these files exist.');
}else console.log('All configured audio files are present.');

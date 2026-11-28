export const asteroidVertex=/* glsl */ `
varying vec3 vNormal;varying vec3 vPos;varying vec3 vColor;
void main(){vPos=position;vNormal=normalize(normalMatrix*normal);vColor=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`;
export const asteroidFragment=/* glsl */ `
varying vec3 vNormal;varying vec3 vPos;varying vec3 vColor;
float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
void main(){float pits=hash(floor(vPos*17.));float light=.24+.76*max(dot(normalize(vNormal),normalize(vec3(-.45,.7,.8))),0.);vec3 rock=vColor*(.62+pits*.55);gl_FragColor=vec4(rock*light,1.);}`;

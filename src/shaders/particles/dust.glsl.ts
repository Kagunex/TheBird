export const dustVertex=/* glsl */ `
uniform float uTime;varying vec3 vNormal;varying vec3 vObjectPos;
void main(){vObjectPos=position;vec3 p=position+normal*(sin(position.x*19.+uTime*.025)*.018);vNormal=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);}`;
export const dustFragment=/* glsl */ `
uniform vec3 uTint;uniform float uOpacity;varying vec3 vNormal;varying vec3 vObjectPos;
float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
void main(){float grain=hash(floor(vObjectPos*38.));float shade=.32+.68*max(dot(normalize(vNormal),normalize(vec3(-.5,.8,.65))),0.);vec3 c=uTint*(shade*(.82+grain*.28));gl_FragColor=vec4(c,uOpacity);}`;

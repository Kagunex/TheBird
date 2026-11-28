export const planetVertex = /* glsl */ `
varying vec3 vPos; varying vec3 vNormal; varying vec2 vUv;
void main(){vPos=position;vNormal=normalize(normalMatrix*normal);vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`;

export const planetFragment = /* glsl */ `
uniform float uTime; uniform float uMolten; uniform vec3 uOcean; uniform vec3 uLand;
varying vec3 vPos; varying vec3 vNormal; varying vec2 vUv;
float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){float n=noise(vPos*4.0)+.45*noise(vPos*12.0);float ridge=abs(noise(vPos*7.0)-.5);vec3 crust=mix(uOcean,uLand,smoothstep(.42,.68,n));float lava=smoothstep(.68,.84,n+ridge*.2);vec3 hot=mix(vec3(.12,.018,.012),vec3(1.,.22,.025),lava);vec3 base=mix(crust,hot,uMolten);float light=.18+.82*max(dot(normalize(vNormal),normalize(vec3(-.6,.4,.8))),0.0);float fres=pow(1.0-max(dot(normalize(vNormal),normalize(vec3(0.,0.,1.))),0.0),3.0);gl_FragColor=vec4(base*light+fres*vec3(.08,.24,.34),1.0);}`;

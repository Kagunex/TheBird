export const starVertex = /* glsl */ `
varying vec3 vNormal; varying vec3 vPosition;
void main(){ vNormal=normalize(normalMatrix*normal); vPosition=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;

export const starFragment = /* glsl */ `
uniform float uTime; varying vec3 vNormal; varying vec3 vPosition;
float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){ float n=noise(vPosition*5.0+vec3(0.,uTime*.12,uTime*.04)); float bands=noise(vPosition*13.0-vec3(uTime*.08)); vec3 hot=mix(vec3(.72,.12,.018),vec3(1.0,.72,.32),smoothstep(.3,.8,n+bands*.3)); gl_FragColor=vec4(hot*(1.05+n*.8),1.0); }`;

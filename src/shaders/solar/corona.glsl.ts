export const coronaVertex=/* glsl */ `
varying vec3 vNormal; varying vec3 vView; varying vec3 vPos;
void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vNormal=normalize(normalMatrix*normal);vView=normalize(-mv.xyz);vPos=position;gl_Position=projectionMatrix*mv;}`;
export const coronaFragment=/* glsl */ `
uniform float uTime; varying vec3 vNormal; varying vec3 vView; varying vec3 vPos;
float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){float rim=pow(1.-abs(dot(normalize(vNormal),normalize(vView))),1.8);float plasma=noise(vPos*7.+vec3(0.,uTime*.18,0.));float filaments=smoothstep(.32,.85,plasma);float alpha=clamp(rim*(.18+filaments*.52),0.,.58);vec3 color=mix(vec3(.9,.12,.025),vec3(1.,.72,.28),filaments);gl_FragColor=vec4(color,alpha);}`;

export const flareVertex=/* glsl */ `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export const flareFragment=/* glsl */ `
uniform float uTime;varying vec2 vUv;
void main(){float edge=1.-smoothstep(.05,.5,abs(vUv.y-.5));float arc=smoothstep(.06,.46,vUv.x)*smoothstep(.98,.66,vUv.x);float pulse=.72+.28*sin(uTime*2.1+vUv.x*9.);float a=edge*arc*pulse*.78;vec3 c=mix(vec3(1.,.21,.025),vec3(1.,.88,.48),smoothstep(.28,.5,edge));gl_FragColor=vec4(c,a);}`;

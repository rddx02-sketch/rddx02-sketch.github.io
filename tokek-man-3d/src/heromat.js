// Materials of the characters: film plasma in the alpha channel of the colour map, rain on the costume, cloth fuzz, light from the street lamps around
import * as THREE from 'three';
// how far the jaw is open while he speaks
export const jaw={value:0};
// pupils: half width in metres, gaze to the side and up; the rim of the cape glows while he is in the air
export const eyeS={value:new THREE.Vector3(.0026,0,0)},edge={value:0};
export const plasma={value:.35},wet={value:0},time={value:0},rimC={value:new THREE.Color(0,0,0)};
export const NL=4;
// the lamps nearest to the action, shared by all characters (the city itself has its lamp light baked in)
export const lampP={value:Array.from({length:NL},()=>new THREE.Vector4(0,-99,0,1))},lampC={value:Array.from({length:NL},()=>new THREE.Vector3)};
const RAMP={fire:['vec3(.40,.085,.010)','vec3(1.,.31,.032)','vec3(1.,.52,.10)'],violet:['vec3(.14,.020,.34)','vec3(.52,.080,1.)','vec3(.78,.42,1.)'],ice:['vec3(.02,.12,.34)','vec3(.08,.45,1.)','vec3(.55,.85,1.)'],red:['vec3(.34,.010,.010)','vec3(1.,.055,.030)','vec3(1.,.34,.16)']};
export const LAMPS=`#include <lights_fragment_begin>
#ifdef RE_Direct
for(int i=0;i<${NL};i++){vec3 lv=(viewMatrix*vec4(uLp[i].xyz,1.)).xyz-geometryPosition;float ld2=dot(lv,lv),lf=max(0.,1.-ld2/(uLp[i].w*uLp[i].w));if(lf>0.){IncidentLight dl;dl.visible=true;dl.direction=lv*inversesqrt(ld2+1e-4);dl.color=uLc[i]*(lf*lf*3.14159/(ld2+1.6));RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}}
// film rig that follows the camera: soft cold fill from above the lens and a teal kicker from behind
{IncidentLight dl;dl.visible=true;dl.direction=normalize(vec3(.45,.75,.55));dl.color=vec3(.30,.36,.46)*uKey.x;RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);dl.direction=normalize(vec3(-.62,.55,-.52));dl.color=vec3(.42,.95,1.25)*uKey.y;RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);dl.direction=normalize(vec3(.80,.30,-.50));dl.color=vec3(1.25,.66,.30)*uKey.z;RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
#ifdef FACE
{IncidentLight dl;dl.visible=true;dl.direction=normalize(uFc.xyz);dl.color=vec3(1.,.85,.70)*uFc.w*FACE;RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
#endif
#endif`;
// strength of the rig: fill, teal kicker, warm kicker
// portrait light on the face: direction as seen from the camera, strength
export const faceL={value:new THREE.Vector4(-.55,.40,.74,.5)};
export const keyL={value:new THREE.Vector3(1.9,1.9,1.0)},keyB={value:new THREE.Vector3(.55,.75,.35)};
// kind: 'body' | 'head' | 'cloth' | 'cape' | 'bot' | 'plain';  o.ramp plasma colour, o.pl own brightness uniform, o.tint
export function patchHero(m,kind='body',o={}){const head=kind=='head',cloth=kind=='cloth'||kind=='cape',gpu=kind=='cape',bot=kind=='bot',R=RAMP[o.ramp||'fire'],pl=o.pl||plasma,old=m.onBeforeCompile,extra=o.extra||null;
m.onBeforeCompile=(s,r)=>{old&&old.call(m,s,r);s.uniforms.uPl=pl;s.uniforms.uWet=wet;s.uniforms.uT=time;s.uniforms.uRim=rimC;s.uniforms.uLp=lampP;s.uniforms.uLc=lampC;s.uniforms.uKey=o.key||(bot?keyB:keyL);s.uniforms.uFc=faceL;if(!bot)s.fragmentShader='#define FACE '+(o.face??(head?1.:cloth?.22:.34)).toFixed(3)+'\n'+s.fragmentShader;if(extra)Object.assign(s.uniforms,extra);
if(head){s.uniforms.uJaw=jaw;s.uniforms.uEye=eyeS}if(gpu)s.uniforms.uEdge=edge;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vBp;'+(head?'uniform float uJaw;':'')).replace('#include <begin_vertex>',head?`#include <begin_vertex>
{vec3 p=position;float ax=abs(p.x),low=smoothstep(1.6635,1.6515,p.y),w=smoothstep(1.6704,1.6676,p.y)*smoothstep(.050,.084,p.z)*mix(1.-smoothstep(.016,.033,ax),1.-smoothstep(.040,.058,ax),low);transformed.y-=uJaw*.0105*w;transformed.z-=uJaw*.0045*w*low;transformed.y+=uJaw*.0022*smoothstep(1.6678,1.6708,p.y)*smoothstep(1.6875,1.6755,p.y)*smoothstep(.10,.118,p.z)*(1.-smoothstep(.014,.030,ax));}`:'#include <begin_vertex>').replace('#include <project_vertex>',(gpu?'vBp=vec3(uv*vec2(1.6,1.2),0.);':'vBp=position;')+'\n#include <project_vertex>');
s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform float uPl,uWet,uT${head?',uJaw':gpu?',uEdge':''};${head?'uniform vec3 uEye;':''}uniform vec3 uRim,uKey;uniform vec4 uFc;uniform vec4 uLp[${NL}];uniform vec3 uLc[${NL}];varying vec3 vBp;float pM,wS,mB;vec3 eyeC;${extra?'uniform float uHurt,uDis,uFd;':''}
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n21(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float rivulet(vec3 p){vec2 q=vec2(atan(p.x,p.z+.03)*9.+p.x*14.,p.y);float a=n21(vec2(q.x*5.,q.y*3.+n21(q*8.)*1.5)),b=n21(vec2(q.x*9.+3.,q.y*16.+uT*1.3)),d=h21(floor(vec2(q.x*22.,q.y*95.+floor(uT*.7)*3.)));return smoothstep(.56,.80,a)*smoothstep(.35,.8,b)+step(.93,d)*.8;}
vec3 plasmaRamp(float m){vec3 a=${R[0]},b=${R[1]},c=${R[2]};return m<.55?mix(vec3(0.),mix(a,b,smoothstep(.12,.55,m)),smoothstep(0.,.18,m)):mix(b,c,smoothstep(.55,1.,m));}`)
.replace('#include <map_fragment>',gpu?`#include <map_fragment>
pM=0.;wS=uWet>.01?rivulet(vBp)*uWet:0.;if(gl_FrontFacing)diffuseColor.rgb*=vec3(.50,.36,.38);else diffuseColor.rgb*=vec3(.62,.70,.86);diffuseColor.rgb*=1.-.34*uWet;`:`#include <map_fragment>
${extra?'if(uFd>.01&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<uFd)discard;':''}pM=clamp((sampledDiffuseColor.a-.5)*2.,0.,1.);diffuseColor.a=1.;${head&&!o.ramp?`if(vBp.z>.05&&pM>.05&&abs(vBp.y-1.740)<.024){vec2 ec=vec2(vBp.x+(vBp.x<0.?.0382:-.0418),vBp.y-1.744);float h0=max(0.,1.-ec.y*ec.y/1.70e-4),o0=smoothstep(.0006,-.0004,abs(ec.x)-.0026*pow(h0,.7)-.0003)*step(.0001,h0);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.90,.47,.075)*(.72+.55*n21(vec2(atan(ec.x,ec.y)*9.,length(ec)*900.))),o0);ec-=uEye.yz;float h1=max(0.,1.-ec.y*ec.y/1.90e-4),w1=uEye.x*pow(h1,.55);diffuseColor.rgb*=1.-.985*smoothstep(.0005,-.0004,abs(ec.x)-w1)*step(.0001,h1);diffuseColor.rgb*=1.+.5*smoothstep(.0012,.0,abs(abs(ec.x)-w1-.0007))*h1;}`+'eyeC=diffuseColor.rgb*(.35+.65*smoothstep(.02,.30,diffuseColor.r));diffuseColor.rgb*=1.-.72*pM;mB=uJaw>.01&&vBp.z>.10?clamp(uJaw*2.6,0.,1.)*(1.-smoothstep(.0009,.0026,abs(vBp.y-1.6690)))*(1.-smoothstep(.016,.027,abs(vBp.x))):0.;diffuseColor.rgb*=1.-.94*mB;':''}wS=uWet>.01?rivulet(vBp)*uWet:0.;diffuseColor.rgb*=1.-(.30)*uWet*(1.-pM);${bot?'diffuseColor.rgb*=.62;':''}${extra?'diffuseColor.rgb*=mix(1.,.35+.3*n21(vBp.xy*31.),uDis);':''}`)
.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,roughnessFactor*${cloth?'.72':'.62'},uWet);roughnessFactor=mix(roughnessFactor,.13,clamp(wS,0.,1.)*${cloth?'.45':'.85'});`)
.replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
${cloth?'material.specularColor*=.45;material.specularF90=.35;':head?'material.specularColor*=mix(.75,1.,uWet);material.specularColor*=(1.-.80*pM)'+(o.ramp?'':'*(1.-.96*mB)')+';material.specularF90*=(1.-.75*pM)'+(o.ramp?'':'*(1.-.96*mB)')+';':''}`)
.replace('#include <lights_fragment_begin>',LAMPS)
.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
`+(head&&!o.ramp?`totalEmissiveRadiance+=eyeC*vec3(1.,.78,.42)*pM*(.30+uPl*.62);`:gpu?`if(uEdge>.01){float ea=texture2D(map,vMapUv,3.5).a,eb=texture2D(map,vMapUv,1.5).a;float er=max(smoothstep(.93,.55,ea)*.55,smoothstep(.96,.6,eb));totalEmissiveRadiance+=vec3(1.,.30,.035)*er*uEdge*(1.5+.5*sin(vBp.x*40.+uT*5.));}`:`totalEmissiveRadiance+=plasmaRamp(pM)*pM*uPl*${bot?'5.5':'2.6'};`)+(extra?'totalEmissiveRadiance+=vec3(1.,.50,.20)*uHurt*(.05+.55*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.));':''))
.replace('#include <opaque_fragment>',`{float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),${gpu?'4.2':cloth?'3.':'4.'});outgoingLight+=uRim*fr*(.12+.6*max(0.,normal.y*.5+.5))*${cloth?'1.15':bot?'.8':'1.5'}${gpu?'*(gl_FrontFacing?.18:.40)':''};${cloth?'outgoingLight+=diffuseColor.rgb*fr*(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*'+(gpu?'.8':'1.6')+';':''}}
#include <opaque_fragment>`)};
m.customProgramCacheKey=()=>'hero-'+kind+(o.ramp||'')+!!extra+(o.tag||'');return m}
// keeps the nearest lamps in the uniforms; lamps behind a wall fade out
const V=new THREE.Vector3;
export class Lamps{constructor(){this.s=Array.from({length:NL},()=>({l:null,w:0,t:0}));this.k=0}
set(L,solid){this.L=L;this.solid=solid;this.s.forEach(s=>{s.l=null;s.w=s.t=0})}
update(dt,p,g=1){if(!this.L)return;this.k-=dt;if(this.k<0){this.k=.09;const C=[];for(const l of this.L){const dx=l.p[0]-p.x,dy=l.p[1]-p.y-1.2,dz=l.p[2]-p.z,d=dx*dx+dy*dy+dz*dz;if(d>l.r*l.r*1.2)continue;let k=l.i/(d+1);if(l.d){const c=-(dx*l.d[0]+dy*l.d[1]+dz*l.d[2])/Math.sqrt(d+1e-6);if(c<l.a)continue}C.push([k,l])}C.sort((a,b)=>b[0]-a[0]);const top=C.slice(0,NL).map(c=>c[1]);for(const s of this.s)s.t=s.l&&top.includes(s.l)?1:0;for(const l of top)if(!this.s.some(s=>s.l===l)){const f=this.s.find(s=>!s.l||s.w<.02&&!s.t);if(f){f.l=l;f.w=0;f.t=1}}
if(this.solid)for(const s of this.s)if(s.l&&s.t){const l=s.l;V.set(l.p[0]-p.x,l.p[1]-p.y-1.3,l.p[2]-p.z);const d=V.length();V.divideScalar(d||1);const h=this.solid.ray({x:p.x,y:p.y+1.3,z:p.z},V,Math.max(.1,d-.45));s.t=h<d-.5?Math.min(.05,.6/l.i):1}}
this.s.forEach((s,i)=>{s.w+=(s.t-s.w)*Math.min(1,dt*7);if(s.l){const l=s.l,k=l.i*s.w*g*(l.fl?l.fl():1);lampP.value[i].set(l.p[0],l.p[1],l.p[2],l.r*1.25);lampC.value[i].set(l.c[0]*k,l.c[1]*k,l.c[2]*k)}else lampC.value[i].set(0,0,0)})}}

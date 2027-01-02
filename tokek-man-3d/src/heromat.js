// Materials of the characters: film plasma in the alpha channel of the colour map, rain on the costume, cloth fuzz, light from the street lamps around
import * as THREE from 'three';
// how far the jaw is open while he speaks
export const jaw={value:0};
// pupils: half width in metres, gaze to the side and up; the rim of the cape glows while he is in the air
export const eyeS={value:new THREE.Vector3(.0026,0,0)},edge={value:0};
// mouth: x = corners up (+) or down (-), y = teeth of pain; wear: 0 new costume .. 1 after a hard night
export const mood={value:new THREE.Vector2},wear={value:0};
// fine leather grain, shared by suit and helmet
export const detail={value:null};
export const plasma={value:.35},wet={value:0},time={value:0},rimC={value:new THREE.Color(0,0,0)};
export const NL=4;
// the lamps nearest to the action, shared by all characters (the city itself has its lamp light baked in)
export const lampP={value:Array.from({length:NL},()=>new THREE.Vector4(0,-99,0,1))},lampC={value:Array.from({length:NL},()=>new THREE.Vector3)};
const RAMP={fire:['vec3(.40,.085,.010)','vec3(1.,.31,.032)','vec3(1.,.52,.10)'],violet:['vec3(.14,.020,.34)','vec3(.52,.080,1.)','vec3(.78,.42,1.)'],ice:['vec3(.02,.12,.34)','vec3(.08,.45,1.)','vec3(.55,.85,1.)'],red:['vec3(.34,.010,.010)','vec3(1.,.055,.030)','vec3(1.,.34,.16)']};
export const LAMPS=`#include <lights_fragment_begin>
#ifdef RE_Direct
for(int i=0;i<${NL};i++){vec3 lv=(viewMatrix*vec4(uLp[i].xyz,1.)).xyz-geometryPosition;float ld2=dot(lv,lv),lf=max(0.,1.-ld2/(uLp[i].w*uLp[i].w));if(lf>0.){IncidentLight dl;dl.visible=true;dl.direction=lv*inversesqrt(ld2+1e-4);dl.color=uLc[i]*(lf*lf*3.14159/(ld2+1.6));
#ifdef FACE
// right below a street lamp the black leather must stay black: strong lamp light is held back and loses some of its yellow
float lq=dot(dl.color,vec3(.30,.59,.11));dl.color=mix(dl.color,vec3(lq),.30)/(1.+.45*lq);
#endif
RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}}
// film rig that follows the camera: soft cold fill from above the lens and a teal kicker from behind
#ifdef FACE
float rg=uRg;
#else
float rg=1.;
#endif
{IncidentLight dl;dl.visible=true;dl.direction=normalize(vec3(.45,.75,.55));dl.color=vec3(.30,.36,.46)*uKey.x*rg;RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);dl.direction=normalize(vec3(-.62,.55,-.52));dl.color=vec3(.42,.95,1.25)*uKey.y*rg;RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);dl.direction=normalize(vec3(.80,.30,-.50));dl.color=vec3(1.25,.66,.30)*uKey.z*rg;RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
#ifdef FACE
{IncidentLight dl;dl.visible=true;dl.direction=normalize(uFc.xyz);dl.color=vec3(1.,.85,.70)*uFc.w*FACE;RE_Direct(dl,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
#endif
#endif`;
// while he is played, seen from behind, the rig shines stronger than in the cut scenes: he must stand out on a phone in daylight
export const rigG={value:1};
// strength of the rig: fill, teal kicker, warm kicker
// portrait light on the face: direction as seen from the camera, strength
export const faceL={value:new THREE.Vector4(-.55,.40,.74,.5)};
export const keyL={value:new THREE.Vector3(2.7,2.8,1.6)},keyB={value:new THREE.Vector3(.55,.75,.35)};
// skin: light creeps around the edge of the shadow and turns red there
const SKIN=()=>THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}','{const vec3 sw=vec3(.36,.13,.07);vec3 sn=max(vec3(0.),(vec3(dot(geometryNormal,directLight.direction))+sw)/(1.+sw));reflectedLight.directDiffuse+=directLight.color*sn*mix(sn,vec3(1.),.55)*BRDF_Lambert(material.diffuseColor);}\n}');
// cloth: a part of the light comes through from the other side
const CLOTH=k=>THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}',`reflectedLight.directDiffuse+=(irradiance+directLight.color*max(0.,-dot(geometryNormal,directLight.direction))*${k})*BRDF_Lambert(material.diffuseColor);\n}`);
// kind: 'body' | 'head' (helmet) | 'face' | 'eye' | 'cloth' | 'cape' | 'bot' | 'plain';  o.ramp plasma colour, o.pl own brightness uniform, o.tint
export function patchHero(m,kind='body',o={}){const head=kind=='head',skin=kind=='face',eye=kind=='eye',cloth=kind=='cloth'||kind=='cape',gpu=kind=='cape',bot=kind=='bot',R=RAMP[o.ramp||'fire'],pl=o.pl||plasma,old=m.onBeforeCompile,extra=o.extra||null;
m.onBeforeCompile=(s,r)=>{old&&old.call(m,s,r);s.uniforms.uPl=pl;s.uniforms.uWet=wet;s.uniforms.uT=time;s.uniforms.uRim=rimC;s.uniforms.uLp=lampP;s.uniforms.uLc=lampC;s.uniforms.uKey=o.key||(bot?keyB:keyL);s.uniforms.uFc=faceL;s.uniforms.uRg=rigG;if(!bot)s.fragmentShader='#define FACE '+(o.face??(skin?1.:head?.62:eye?.0:cloth?.22:.34)).toFixed(3)+'\n'+s.fragmentShader;if(extra)Object.assign(s.uniforms,extra);
if(!bot&&!o.ramp)s.uniforms.uWr=wear;if(eye)s.uniforms.uEye=eyeS;if(o.dt){s.uniforms.uDt=detail}if(gpu)s.uniforms.uEdge=edge;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vBp;').replace('#include <project_vertex>',(gpu?'vBp=vec3(uv*vec2(1.6,1.2),0.);':'vBp=position;')+'\n#include <project_vertex>');
s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform float uPl,uWet,uT${gpu?',uEdge':''}${bot||o.ramp?'':',uWr'};${eye?'uniform vec3 uEye;':''}${o.dt?'uniform sampler2D uDt;vec3 dT;':''}uniform vec3 uRim,uKey;uniform vec4 uFc;uniform float uRg;uniform vec4 uLp[${NL}];uniform vec3 uLc[${NL}];varying vec3 vBp;float pM,wS,mB;vec3 eyeC;${extra?'uniform float uHurt,uDis,uFd;':''}${bot&&extra?'uniform float uNo;uniform sampler2D uSt;float rS=0.;':''}
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n21(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float rivulet(vec3 p){vec2 q=vec2(atan(p.x,p.z+.03)*9.+p.x*14.,p.y);float a=n21(vec2(q.x*5.,q.y*3.+n21(q*8.)*1.5)),b=n21(vec2(q.x*9.+3.,q.y*16.+uT*1.3)),d=h21(floor(vec2(q.x*22.,q.y*95.+floor(uT*.7)*3.)));return smoothstep(.56,.80,a)*smoothstep(.35,.8,b)+step(.93,d)*.8;}
vec3 plasmaRamp(float m){vec3 a=${R[0]},b=${R[1]},c=${R[2]};return m<.55?mix(vec3(0.),mix(a,b,smoothstep(.12,.55,m)),smoothstep(0.,.18,m)):mix(b,c,smoothstep(.55,1.,m));}`)
.replace('#include <map_fragment>',gpu?`#include <map_fragment>
pM=0.;wS=uWet>.01?rivulet(vBp)*uWet:0.;{float dn=smoothstep(.75,.12,vMapUv.y);diffuseColor.rgb*=mix(vec3(1.30,1.16,1.04),vec3(.72,.70,.60),dn);if(!gl_FrontFacing)diffuseColor.rgb*=vec3(1.25,1.12,1.18);}diffuseColor.rgb*=1.-.34*uWet;${o.ramp?'':'if(uWr>.02){float hq=n21(vBp.xy*vec2(13.,9.)+3.1)*.72+n21(vBp.xy*vec2(41.,30.))*.28,lw=smoothstep(.95,.25,vMapUv.y)*.5+.5;float ho=1.-uWr*.245*lw;if(hq>ho)discard;diffuseColor.rgb*=1.-.75*smoothstep(ho-.05,ho,hq);}'}`:`#include <map_fragment>
${extra?'if(uFd>.01&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<uFd)discard;':''}pM=clamp((sampledDiffuseColor.a-.5)*2.,0.,1.);diffuseColor.a=1.;${eye?`{pM=1.;bool gem=vMapUv.x>.5;
// glass: the amber lies a few millimetres below the surface and shifts with the view
vec3 Vv=normalize(vViewPosition),Nn=normalize(vNormal),e0=dFdx(-vViewPosition),e1=dFdy(-vViewPosition);vec2 t0=dFdx(vMapUv),t1=dFdy(vMapUv);vec3 p1=cross(e1,Nn),p0=cross(Nn,e0),T=p1*t0.x+p0*t1.x,B=p1*t0.y+p0*t1.y;vec2 K=gem?vec2(13.8,27.5):vec2(9.01,24.7);float vz=max(.35,dot(Vv,Nn));vec2 of=-vec2(dot(Vv,T)*inversesqrt(dot(T,T)+1e-12),dot(Vv,B)*inversesqrt(dot(B,B)+1e-12))/vz*(gem?.0050:.0036);vec2 uq=vMapUv+of*K;uq.x=gem?clamp(uq.x,.505,.995):clamp(uq.x,.004,.495);uq.y=clamp(uq.y,.005,.995);diffuseColor=vec4(texture2D(map,uq).rgb,1.);
vec2 q=(uq-(gem?vec2(.75,.5):vec2(.2478,.5926)))/K;if(!gem)q-=vec2(uEye.y*sign(vBp.x),-uEye.z);float hh=gem?.0118:.0081,w=(gem?.0023:min(uEye.x,.0021+uEye.x*.34))*pow(max(0.,1.-q.y*q.y/(hh*hh)),.62),sl=smoothstep(.00042,-.00030,abs(q.x)-w)*step(abs(q.y),hh);diffuseColor.rgb*=1.+.55*smoothstep(.0030,.0,abs(q.x)-w)*(1.-smoothstep(.6,1.,abs(q.y)/hh));diffuseColor.rgb*=1.-.99*sl;
// the rim of the lens lies in the shade of the mask
float rim=gem?smoothstep(.47,.80,length((vMapUv-vec2(.75,.5))*vec2(2.04,1.02))*.5*1.9):smoothstep(.010,.085,min(min(vMapUv.x*2.,1.-vMapUv.x*2.)*1.4,min(vMapUv.y,1.-vMapUv.y)));eyeC=diffuseColor.rgb*(gem?1.-.55*rim:.35+.65*rim);diffuseColor.rgb=eyeC*.22;}`:''}wS=uWet>.01?rivulet(vBp)*uWet${skin?'*.42':''}:0.;diffuseColor.rgb*=1.-(${skin?'.10':'.30'})*uWet*(1.-pM);${bot?'diffuseColor.rgb*=.62;':''}${bot&&extra?`{vec3 q=vBp+vec3(uNo*1.7,0.,uNo*.9);float g1=n21(q.xy*5.3+q.z*6.1),g2=n21(q.yz*19.+q.x*14.),g3=n21(vec2(q.x*83.+q.z*41.,q.y*57.)),g=g1*.60+g2*.34+g3*.06+.09*smoothstep(1.,.1,vBp.y);
float st=n21(vec2(q.x*44.+q.z*37.,q.y*2.3))*smoothstep(.44,.60,n21(q.xy*5.3+vec2(0.,.42)+q.z*6.1));rS=max(smoothstep(.585,.66,g),.75*smoothstep(.52,.72,st))*(1.-pM);float cp=smoothstep(.535,.565,g)*(1.-smoothstep(.585,.61,g))*step(.42,g3)*(1.-pM);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.060,.022,.010),vec3(.27,.105,.034),g3),rS*.88);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.35,.36),cp*.62);float mu=smoothstep(.46,.06,vBp.y)*smoothstep(.30,.62,g2);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.070,.056,.042),mu*.75);rS=max(rS,mu*.6);
if(vBp.z>-.03&&abs(abs(vBp.x)-.205)<.085&&abs(vBp.y-1.035)<.085){vec2 nu=vec2(.5+(vBp.x-sign(vBp.x)*.205)/.17,.5+(vBp.y-1.035)/.17);{float nk=texture2D(uSt,vec2((uNo+nu.x)*.25,nu.y)).r*(1.-pM)*(1.-rS*.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.64,.58),nk*.85);}}}`:''}${bot||o.ramp?'':cloth?'diffuseColor.rgb*=1.-.42*uWr*smoothstep(.42,.72,n21(vBp.xy*19.+vBp.z*9.));':(skin||eye)?'':`if(uWr>.02&&pM<.3${head?'&&diffuseColor.r<.20':''}){vec3 q=vBp*vec3(1.,1.,1.);float s1=n21(vec2(q.x*62.+q.y*210.,q.z*40.+q.y*16.)),s2=n21(vec2(q.y*72.-q.x*190.,q.x*30.+q.z*25.)),ar=n21(q.xy*7.3+q.z*5.);float sc=smoothstep(.82,.90,max(s1,s2))*smoothstep(.86-uWr*.30,.92-uWr*.30,ar);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.205,.215),sc*.85);diffuseColor.rgb*=1.-.35*uWr*smoothstep(.45,.75,n21(q.xy*23.+q.z*11.));}`}${extra?'diffuseColor.rgb*=mix(1.,.35+.3*n21(vBp.xy*31.),uDis);':''}`)
.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
${o.dt?`dT=texture2D(uDt,vMapUv*${o.dt.toFixed(1)}).xyz;roughnessFactor=clamp(roughnessFactor+(.5-dT.b)*.30,.06,1.);diffuseColor.rgb*=.80+.40*dT.b;`:''}roughnessFactor=mix(roughnessFactor,roughnessFactor*${cloth?'.80':skin?'.82':bot?'.62':'.90'},uWet);roughnessFactor=mix(roughnessFactor,${bot?'.13':'.24'},clamp(wS,0.,1.)*${cloth?'.18':bot?'.85':'.42'});${bot&&extra?'roughnessFactor=mix(roughnessFactor,.80,rS*.9);':''}`).replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
${bot&&extra?'metalnessFactor*=1.-.85*rS;':''}`)
.replace('#include <normal_fragment_maps>',o.dt?`#include <normal_fragment_maps>
normal=normalize(normal+(tbn[0]*(dT.x-.5)+tbn[1]*(dT.y-.5))*${o.dk.toFixed(2)});`:'#include <normal_fragment_maps>').replace('#include <lights_physical_pars_fragment>',skin?SKIN():cloth?CLOTH(gpu?'.55':'.20'):'#include <lights_physical_pars_fragment>')
.replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
${cloth?'material.specularColor*=.28;material.specularF90=.18;':kind=='body'||head?'material.specularColor*=.58;material.specularF90=.55;':skin?'material.specularColor*=.72;':eye?'material.specularColor*=1.5;':''}`)
.replace('#include <lights_fragment_begin>',LAMPS)
.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
`+(eye?`totalEmissiveRadiance+=eyeC*(.42+uPl*.62);`:skin?'':gpu?`if(uEdge>.01){float ea=texture2D(map,vMapUv,3.5).a,eb=texture2D(map,vMapUv,1.5).a;float er=max(smoothstep(.93,.55,ea)*.55,smoothstep(.96,.6,eb));totalEmissiveRadiance+=vec3(1.,.30,.035)*er*uEdge*.07*(1.+.6*sin(vBp.x*31.+uT*3.1)*sin(vBp.x*13.-uT*2.3));}`:`totalEmissiveRadiance+=plasmaRamp(pM)*pM*uPl*${bot?'5.5':'2.6'};`+(bot||o.ramp||cloth||head?'':'if(uWr>.25){float ck=abs(n21(vBp.xy*19.+vBp.z*12.)-.5),cm=smoothstep(.90-uWr*.17,.95-uWr*.17,n21(vBp.xy*4.3+vBp.z*3.1+vec2(2.7,8.1)));totalEmissiveRadiance+=vec3(1.,.36,.05)*smoothstep(.040,.004,ck)*cm*(.55+.45*sin(uT*9.+vBp.y*60.)*sin(uT*5.3))*1.8;}'))+(extra?'totalEmissiveRadiance+=vec3(1.,.50,.20)*uHurt*(.05+.55*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.));':''))
.replace('#include <opaque_fragment>',`{float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),${gpu?'4.2':cloth?'3.':'4.'});outgoingLight+=uRim*fr*(.12+.6*max(0.,normal.y*.5+.5))*${cloth?'1.15':bot?'.8':'1.5'}${gpu?'*(gl_FrontFacing?.34:.40)':''};${cloth?'outgoingLight+=diffuseColor.rgb*fr*(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*'+(gpu?'.8':'1.6')+';':''}}
#include <opaque_fragment>`)};
m.customProgramCacheKey=()=>'hero-'+kind+(o.ramp||'')+!!extra+(o.tag||'')+(o.dt||'');return m}
// keeps the nearest lamps in the uniforms; lamps behind a wall fade out
const V=new THREE.Vector3;
export class Lamps{constructor(){this.s=Array.from({length:NL},()=>({l:null,w:0,t:0}));this.k=0}
set(L,solid){this.L=L;this.solid=solid;this.s.forEach(s=>{s.l=null;s.w=s.t=0})}
update(dt,p,g=1){if(!this.L)return;this.k-=dt;if(this.k<0){this.k=.09;const C=[];for(const l of this.L){const dx=l.p[0]-p.x,dy=l.p[1]-p.y-1.2,dz=l.p[2]-p.z,d=dx*dx+dy*dy+dz*dz;if(d>l.r*l.r*1.2)continue;let k=l.i/(d+1);if(l.d){const c=-(dx*l.d[0]+dy*l.d[1]+dz*l.d[2])/Math.sqrt(d+1e-6);if(c<l.a)continue}C.push([k,l])}C.sort((a,b)=>b[0]-a[0]);const top=C.slice(0,NL).map(c=>c[1]);for(const s of this.s)s.t=s.l&&top.includes(s.l)?1:0;for(const l of top)if(!this.s.some(s=>s.l===l)){const f=this.s.find(s=>!s.l||s.w<.02&&!s.t);if(f){f.l=l;f.w=0;f.t=1}}
if(this.solid)for(const s of this.s)if(s.l&&s.t){const l=s.l;V.set(l.p[0]-p.x,l.p[1]-p.y-1.3,l.p[2]-p.z);const d=V.length();V.divideScalar(d||1);const h=this.solid.ray({x:p.x,y:p.y+1.3,z:p.z},V,Math.max(.1,d-.45));s.t=h<d-.5?Math.min(.05,.6/l.i):1}}
this.s.forEach((s,i)=>{s.w+=(s.t-s.w)*Math.min(1,dt*7);if(s.l){const l=s.l,k=l.i*s.w*g*(l.fl?l.fl():1);lampP.value[i].set(l.p[0],l.p[1],l.p[2],l.r*1.25);lampC.value[i].set(l.c[0]*k,l.c[1]*k,l.c[2]*k)}else lampC.value[i].set(0,0,0)})}}

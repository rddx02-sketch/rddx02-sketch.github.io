// Third-person camera: shoulder view, wide combat view, glide chase, collision with the city, shake, cut-scene shots
import * as THREE from 'three';import {wrap,damp,clamp,smooth} from './player.js';
const V=()=>new THREE.Vector3,a=V(),b=V(),c=V(),d=V(),UP=new THREE.Vector3(0,1,0),qa=new THREE.Quaternion;
export class Cam{constructor(cam){this.c=cam;this.yaw=0;this.pit=.12;this.d=3.6;this.f=V();this.sh=0;this.t=0;this.fov=60;this.idle=9;this.side=.42;this.h=1.52;this.shot=null;this.bl=0;this.fp=V();this.fl=V();this.roll=0;this.kick=0;this.fo=0}
snap(p,yaw,pit=.12){this.yaw=yaw;this.pit=pit;this.f.copy(p);this.f.y+=this.h;this.d=3.6;this.first=true;this.s1=1}
shake(k){if(this.calm)k*=.22;this.sh=Math.min(1.2,Math.max(this.sh,k))}
// from the picture that is on screen now into the play camera, without a cut
flow(T=.9){const k=this.c;this.shot=null;this.fw={p:k.position.clone(),q:k.quaternion.clone(),f:k.fov,t:0,T,h:null}}
// a shot is a function(t)->{p,l,f,r}; it ends by itself after T seconds, or stays until cleared
play(fn,T,o={}){this.shot={fn,T,t:0,o};this.bl=0}stop(){this.shot=null}
update(dt,P,I,mode,solid,o={}){const cam=this.c;this.t+=dt;const A=cam.aspect,port=A<1;const[lx,ly]=I?I.look():[0,0];if(lx||ly)this.idle=0;else this.idle+=dt;this.yaw=wrap(this.yaw+lx);this.pit=clamp(this.pit-ly,-.95,1.25);
let D=3.15,H=1.52,S=.48,F=60,kf=14;const sp=Math.hypot(P.v.x,P.v.z);
if(mode=='fight'){D=5.2;H=1.60;S=.12;F=61;kf=6}else if(mode=='glide'){D=4.15;H=1.15;S=0;F=68+clamp((sp-10)*1.2,0,13)}else if(mode=='climb'){D=3.7;H=1.25;S=.2}else if(mode=='ceil'){D=3.7;H=.42;S=.50;F=64;kf=9}else if(sp>6.3){D=3.6;F=66}
if(port){D*=1.22;S*=.5;F=Math.min(88,F+15)}else if(A>1.9)F-=3;
// drift behind the hero while he moves and nobody touches the camera
if(this.idle>1.0&&sp>1.5&&mode!='fight'){const to=mode=='climb'||mode=='ceil'?P.yaw:Math.atan2(P.v.x,P.v.z),dy=wrap(to-this.yaw),k=mode=='glide'?1.9:mode=='climb'?2:.95*(1-Math.pow(Math.abs(dy)/Math.PI,2));this.yaw=wrap(this.yaw+clamp(dy,-1.2,1.2)*k*dt*Math.min(1,(this.idle-1)*2));this.pit=damp(this.pit,mode=='glide'?.30:mode=='climb'?-.10:mode=='ceil'?-.12:P.v.y<-6?.45:.14,1.1,dt)}
if(mode=='fight'&&o.near&&this.idle>.9){const w=wrap(Math.atan2(o.near.x-P.pos.x,o.near.z-P.pos.z)-this.yaw),e=Math.abs(w)-.62;if(e>0)this.yaw=wrap(this.yaw+Math.sign(w)*Math.min(e,1.1)*1.9*dt);this.pit=damp(this.pit,.27,.9,dt)}
if(o.yaw!=null&&this.idle>.6)this.yaw=wrap(this.yaw+wrap(o.yaw-this.yaw)*(1-Math.exp(-dt*1.6)));
a.copy(P.pos);a.y+=H;if(o.focus&&mode=='fight'){a.lerp(b.copy(o.focus).setY(o.focus.y+H),port?.15:.38)}if(this.first){this.f.copy(a);this.first=false}this.f.x=damp(this.f.x,a.x,kf,dt);this.f.z=damp(this.f.z,a.z,kf,dt);this.f.y=damp(this.f.y,a.y,P.st=='ground'?9:16,dt);
const dir=c;this.S=damp(this.S??S,S,5,dt);const rx=-Math.cos(this.yaw),rz=Math.sin(this.yaw);b.copy(this.f);b.x+=rx*this.S;b.z+=rz*this.S;
// free length behind him; u lifts the camera and tips it down, so with his back to a wall it looks over the obstacle
if(solid){const sr=solid.ray(this.f,d.set(rx,0,rz),this.S+.25);if(sr<this.S+.25){b.copy(this.f);b.x+=rx*Math.max(0,sr-.25);b.z+=rz*Math.max(0,sr-.25)}}
const free=u=>{const pt=Math.min(1.32,Math.max(this.pit,this.pit+.62*u)),cp=Math.cos(pt);dir.set(-Math.sin(this.yaw)*cp,Math.sin(pt),-Math.cos(this.yaw)*cp);let l=D;if(!solid)return l;if(u>.02&&solid.ray(b,UP,1.1*u+.3)<1.1*u+.3)return 0;for(const[ox,oy]of[[0,0],[.22,.12],[-.22,.12],[0,-.18]]){d.copy(b);d.x+=rx*ox;d.z+=rz*ox;d.y+=oy+1.1*u;const r=solid.ray(d,dir,D+.3);if(r<D+.3)l=Math.min(l,r-.28)}return l};
let L=free(0),e=0;if(L<1.9&&solid&&mode!='climb'&&mode!='ceil')for(const k of[.3,.6,1])if(free(k)>Math.max(1.9,L+.5)){e=k;break}this.xp=this.s1?e:damp(this.xp||0,e,e>(this.xp||0)?6:2.4,dt);this.s1=0;if(this.xp<.004)this.xp=0;L=Math.max(.7,Math.min(free(this.xp),D-.95*this.xp));b.y+=1.1*this.xp;this.d=L<this.d?damp(this.d,L,26,dt):damp(this.d,L,3.2,dt);
const pos=a.copy(b).addScaledVector(dir,this.d);if(solid){solid.skC=1;const g=solid.ground(pos.x,pos.z,pos.y+1.2,.1);solid.skC=0;if(pos.y<g+.22)pos.y=g+.22}const look=b;b.y-=.75*this.xp;let fv=F,ro=0;this.fov=damp(this.fov,F,4,dt);fv=this.fov+this.fo;
cam.position.copy(pos);cam.up.copy(UP);cam.lookAt(look);
if(this.shot){const s=this.shot;s.t+=dt;if(s.T&&s.t>=s.T){const cb=s.o.end;this.shot=null;this.bk=s.o.out??0;cb&&cb()}else{const r=s.fn(s.t,s.T?s.t/s.T:0);s.r=r;const k=s.o.in?smooth(s.t/s.o.in):1;if(k<1){cam.position.lerp(r.p,k);d.copy(look).lerp(r.l,k);cam.lookAt(d)}else{cam.position.copy(r.p);cam.lookAt(r.l)}fv=fv+((port&&!r.x?(r.f||50)+14:r.f||50)-fv)*k;ro=(r.r||0)*k}}
if(this.fw&&!this.shot){const w=this.fw;if(!w.h){w.h=P.pos.clone();if(w.p.distanceTo(cam.position)>17)w.t=9}w.t+=dt;const k=smooth(w.t/w.T);if(k>=1)this.fw=null;else{a.copy(w.p).add(P.pos).sub(w.h);cam.position.lerpVectors(a,cam.position,k);qa.copy(cam.quaternion);cam.quaternion.slerpQuaternions(w.q,qa,k);fv=w.f+(fv-w.f)*k}}else if(this.shot)this.fw=null;
this.sh=Math.max(0,this.sh-dt*1.9);const q=this.sh*this.sh,T=this.t;if(q>.0005){cam.rotateX(Math.sin(T*47)*.016*q);cam.rotateY(Math.sin(T*53+1)*.016*q);cam.rotateZ(Math.sin(T*41+2)*.020*q)}this.roll=damp(this.roll,(o.roll||0)+ro,5,dt);if(Math.abs(this.roll)>.0005)cam.rotateZ(this.roll);this.kick=damp(this.kick,0,7,dt);fv+=this.kick;
if(Math.abs(cam.fov-fv)>.01){cam.fov=fv;cam.updateProjectionMatrix()}cam.updateMatrixWorld()}}

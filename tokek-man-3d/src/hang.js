// Clinging to a ceiling like a gecko: belly up, four pads on the steel, face forward. The title and the opening use it.
import * as THREE from 'three';import {limb,turn} from './ik.js';import {smooth} from './player.js';import {crawl} from './crawl.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),c=V(),e=V(),Q=new THREE.Quaternion,X=V(1,0,0),Y=V(0,1,0);
// where: the steel arm below the sign of the watch tower (underside), his middle, heading north
export const ARM={x:5.2,y:62.30,z:-54.35};
const B0=V(ARM.x,ARM.y-1.33,ARM.z),PI=Math.PI,por=()=>innerHeight>innerWidth;
// a smooth path through keys [t, px,py,pz, lx,ly,lz, lens, roll], relative to his first place
export const path=K=>{const n=K.length,M=K.map((k,i)=>k.map((v,j)=>{if(!j||!i||i==n-1)return 0;const a=K[i-1],b=K[i+1];return(b[j]-a[j])/(b[0]-a[0])}));return t=>{t=Math.min(K[n-1][0],Math.max(K[0][0],t));let i=0;while(i<n-2&&t>K[i+1][0])i++;const A=K[i],B=K[i+1],h=B[0]-A[0],u=(t-A[0])/h,a=u*u*(3-2*u),p=u*(1-u)*(1-u)*h,q=u*u*(u-1)*h,v=j=>A[j]+(B[j]-A[j])*a+M[i][j]*p+M[i+1][j]*q;return{p:V(B0.x+v(1),B0.y+v(2),B0.z+v(3)),l:V(B0.x+v(4),B0.y+v(5),B0.z+v(6)),f:v(7),r:v(8)}}};
// the first picture: upside-down lens, so that he seems to sit upright while the rain rises
export const FACE=()=>por()?[.10,.74,1.98,.02,.89,.60,30,PI]:[.30,.63,1.86,.40,.60,.60,33,PI];
export class Hang{constructor(g){this.g=g;this.ph=0;this.v=0;this.h=1;this.k=1;this.up=false}
// takes hold at the middle z; the body lies .33 m under the steel
on(z=ARM.z){const P=this.g.p;P.place(ARM.x,ARM.y-1.33,z,0);P.st='free';P.A.set(P.restPose,{fade:0,name:'rest'});this.h=this.k=1;this.ph=.12;this.v=0;this.up=true;P.extraPose=dt=>this.pose(dt);P.h.look.ty=P.h.look.y=0;P.h.look.tp=P.h.look.p=-.74;P.h.fing.forEach(f=>f.to=-.16);P.h.first=true}
pose(dt){const P=this.g.p,H=P.h,R=H.root,B=H.bones,h=this.h,T=this.g.T;if(this.v&&dt){P.pos.z+=this.v*dt;this.ph+=dt*this.v/1.24}const s=Math.min(1,Math.abs(this.v)*2.6),br=Math.sin(T*1.5)*.010;
// h=1 on the ceiling, h=0 the free pose below (the turn in the air)
Q.setFromAxisAngle(Y,P.yaw);R.quaternion.copy(Q).multiply(Q.setFromAxisAngle(X,P.pitch+(PI/2-P.pitch)*h)).multiply(Q.setFromAxisAngle(Y,PI*h));c.set(0,1,0).applyQuaternion(R.quaternion);R.position.set(P.pos.x-c.x,P.pos.y+1-c.y+br*h,P.pos.z-c.z);if(h<.02)return;
{const w=-Math.cos(this.ph*6.283)*.075*(.3+.7*s);e.set(0,1.25,0).applyQuaternion(R.quaternion);R.rotateZ(w);R.position.add(e).sub(c.set(0,1.25,0).applyQuaternion(R.quaternion))}R.updateMatrixWorld(true);const k=this.k;if(k<.01)return;crawl(P,{k,ph:this.ph,dx:0,dy:1,sp:s,z:.325,up:(this.up0??.62)*h})}
// lets go: half a roll in the air, the cape opens, and the player has the controls
drop(){const g=this.g,P=g.p,film=!!g.cam.fw&&this.up;if(!this.up)this.on(ARM.z+.45);this.up=false;this.v=0;const t0=g.T;P.go('air');P.A.set(P.airp,{fade:.30,name:'air'});P.flip=0;P.jumps=2;P.v.set(0,-.4,2.4);P.air0=P.pos.y;P.h.look.ty=P.h.look.tp=P.h.look.tz=0;P.h.fing.forEach(f=>f.to=.3);P.extraPose=dt=>{const t=g.T-t0;this.k=1-smooth(t/.16);this.h=1-smooth((t-.05)/.62);if(this.h<=.001)P.extraPose=null;else this.pose(dt)};P.safe.set(3,34.02,26);P.safeY=0;g.cam.snap(P.pos,0,.22);if(film){const C=g.cam3,f0=C.fov-(C.aspect<1?14:0),d=C.position.clone().sub(P.pos),a0=Math.atan2(d.x,d.z),r0=Math.hypot(d.x,d.z),l=V(),p=V(),shot=t=>{const u=smooth(t/.95),w=smooth(t/.6),a=a0+(2.62-a0)*u,r=r0+(4.1-r0)*u;return{p:p.set(P.pos.x+Math.sin(a)*r,P.pos.y+d.y+(1.75-d.y)*u,P.pos.z+Math.cos(a)*r),l:l.set(P.pos.x,P.pos.y+.64+.40*w,P.pos.z+.63*(1-w)+.5*u),f:f0+(64-f0)*u}};g.cam.play(shot,0);const s=g.cam.shot;g.wait(.95).then(()=>{if(g.cam.shot===s)g.cam.flow(.9)}).catch(()=>{})}g.snd.play('tokek',{v:.5});g.snd.play('pad',{v:.8});const gd=()=>({x:3.4,z:25.5,y:34,z0:P.pos.z,y0:P.pos.y+.5});g.until(()=>{if(P.st=='air'&&g.T-t0>.40){P.guide=gd();P.flare=1;P.glide();return true}return P.st!='air'||g.T-t0>3}).catch(()=>{})}
off(){this.up=false;this.g.p.extraPose=null;const L=this.g.p.h.look;L.ty=L.tp=L.tz=L.z=0}}

// the same grip while the player has the controls: he walks upside down below a steel walk
export class Crawl extends Hang{constructor(g){super(g);this.up0=.26;this.h=this.k=0;this.to=0;this.kv=0}
grab(){const P=this.g.p;this.to=1;this.up=true;P.extraPose=this.f=dt=>this.pose(dt);P.h.fing.forEach(f=>f.to=-.16)}
release(){if(!this.to)return;this.to=0;this.up=false;const P=this.g.p;P.h.fing.forEach(f=>f.to=.3)}
kill(){const P=this.g.p;if(P.extraPose===this.f)P.extraPose=null;this.to=0;this.h=this.k=0;this.up=false;if(this.lk){this.lk=0;const L=P.h.look;L.ty=L.tp=L.tz=0}}
pose(dt){const P=this.g.p,a=Math.min(1,dt*9);this.h0=Math.max(0,Math.min(1,(this.h0??0)+(this.to?dt/.34:-dt/.30)));this.k0=Math.max(0,Math.min(1,(this.k0??0)+(this.to?dt/.20:-dt/.14)));this.h=smooth(this.h0);this.k=smooth(this.k0);if(!this.to&&this.h0<=0){this.k0=0;this.kill();return}const v=P.spd;this.ph+=dt*v/1.24;this.v=v;this.lk=1;const L=P.h.look;L.tp=-.42*this.h;L.ty=0;super.pose(0);if(this.to&&Math.floor(this.ph*2)!=Math.floor((this.pp??this.ph)*2))this.g.on('pad');this.pp=this.ph}}

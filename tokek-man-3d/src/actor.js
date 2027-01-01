// Plays clips on the hero: inertial transitions, root motion taken from the actor's hips, heading hand-over after spins
import * as THREE from 'three';import {Pose,sample,mix,Inert} from './anim.js';
const qy=(q,i=0)=>{const x=q[i],y=q[i+1],z=q[i+2],w=q[i+3];return Math.atan2(2*(x*z+w*y),1-2*(x*x+y*y))};
const rotY=(q,a)=>{const s=Math.sin(a/2),c=Math.cos(a/2),x=q[0],y=q[1],z=q[2],w=q[3];q[0]=c*x+s*z;q[1]=c*y+s*w;q[2]=c*z-s*x;q[3]=c*w-s*y};
export class Actor{constructor(h){this.h=h;this.pack=h.pack;const n=this.pack.n;this.out=new Pose(n);this.cur=new Pose(n);this.tmp=new Pose(n);this.ine=new Inert(n);this.yaw=0;this.pos=h.root.position;this.clip=null;this.t=0;this.speed=1;this.move=new THREE.Vector3;this.lastp=[0,0,0];this.done=false;this.root=true;this.layers=[];this.up=null;
const J=this.pack.joints;this.maskUp=J.map(j=>/Spine|neck|Head|Shoulder|Arm|Hand/.test(j)?1:0)}
yawOf(p){return qy(p.q)-this.h0}
// loco: function(out,dt) writes a full pose (blended locomotion); clip: one-shot or loop from the pack
set(src,o={}){const f=o.fade??.22;const shown=this.tmp.copy(this.out);this.src=src;this.t=o.from||0;this.speed=o.speed||1;this.root=o.root!==false;this.end=o.end;this.done=false;
const T=this.cur;if(typeof src=='function')src(T,0);else{const c=this.pack.clips[src];this.clip=c;sample(c,this.t,T);this.lastp=[T.p[0],T.p[1],T.p[2]];if(this.root&&!c.loop){T.p[0]=0;T.p[2]=0}}
if(typeof src=='function')this.clip=null;
if(o.heading){const d=qy(shown.q)-qy(T.q);this.yaw+=d;rotY(shown.q,-d);const c=Math.cos(-d),s=Math.sin(-d),x=shown.p[0],z=shown.p[2];shown.p[0]=x*c+z*s;shown.p[2]=-x*s+z*c}
if(f>0)this.ine.start(shown,T,f);this.name=typeof src=='string'?src:o.name||'loco'}
update(dt){const T=this.cur;this.move.set(0,0,0);this.t+=dt*this.speed;if(typeof this.src=='function')this.src(T,dt);else{const c=this.clip,D=this.end??c.dur;if(!c.loop&&this.t>=D){this.t=D;this.done=true}sample(c,this.t,T);if(this.root&&!c.loop){const dx=T.p[0]-this.lastp[0],dz=T.p[2]-this.lastp[2],s=Math.sin(this.yaw),k=Math.cos(this.yaw);this.move.set(dx*k+dz*s,0,-dx*s+dz*k);this.lastp=[T.p[0],T.p[1],T.p[2]];T.p[0]=0;T.p[2]=0}}
this.out.copy(T);this.ine.apply(this.out,dt);if(this.up&&this.up.w>.001)mix(this.out,this.up.pose,this.up.w,this.out,this.maskUp);return this.out}
show(){this.h.root.rotation.y=this.yaw;this.h.apply(this.out)}}

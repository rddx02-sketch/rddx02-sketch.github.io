// Motion-capture clips, inertial blending, pose layers. Poses are flat quaternion arrays (joint order of the pack).
import * as THREE from 'three';
export class Pack{constructor(j,buf){this.joints=j.joints;this.n=j.joints.length;this.clips={};for(const c of j.clips){c.q=new Int16Array(buf,c.o,c.n*this.n*4);c.p=new Float32Array(buf,c.op,c.n*3);this.clips[c.name]=c}}
static async load(u,get){const[j,b]=await Promise.all([get(u+'.json?v=33','json'),get(u+'.bin?v=33','arrayBuffer')]);return new Pack(j,b)}}
export class Pose{constructor(n){this.q=new Float32Array(n*4);this.p=new Float32Array(3);this.n=n;for(let i=0;i<n;i++)this.q[i*4+3]=1}
copy(o){this.q.set(o.q);this.p.set(o.p);return this}}
const K=1/32767;
export function sample(c,t,o){const f=c.loop?((t*c.fps)%(c.n-1)+(c.n-1))%(c.n-1):Math.min(Math.max(t*c.fps,0),c.n-1),a=Math.min(f|0,c.n-1),b=Math.min(a+1,c.n-1),w=f-a,n=o.n,A=a*n*4,B=b*n*4,q=c.q,r=o.q;
for(let i=0;i<n*4;i+=4){const x=q[A+i],y=q[A+i+1],z=q[A+i+2],s=q[A+i+3];let X=q[B+i],Y=q[B+i+1],Z=q[B+i+2],S=q[B+i+3];if(x*X+y*Y+z*Z+s*S<0){X=-X;Y=-Y;Z=-Z;S=-S}
const e=x+(X-x)*w,g=y+(Y-y)*w,h=z+(Z-z)*w,k=s+(S-s)*w,l=1/Math.hypot(e,g,h,k);r[i]=e*l;r[i+1]=g*l;r[i+2]=h*l;r[i+3]=k*l}
for(let i=0;i<3;i++)o.p[i]=c.p[a*3+i]+(c.p[b*3+i]-c.p[a*3+i])*w;return o}
export function mix(a,b,w,o,mask){const n=a.n;for(let j=0;j<n;j++){const m=mask?w*mask[j]:w,i=j*4,x=a.q[i],y=a.q[i+1],z=a.q[i+2],s=a.q[i+3];let X=b.q[i],Y=b.q[i+1],Z=b.q[i+2],S=b.q[i+3];if(x*X+y*Y+z*Z+s*S<0){X=-X;Y=-Y;Z=-Z;S=-S}
const e=x+(X-x)*m,g=y+(Y-y)*m,h=z+(Z-z)*m,k=s+(S-s)*m,l=1/Math.hypot(e,g,h,k);o.q[i]=e*l;o.q[i+1]=g*l;o.q[i+2]=h*l;o.q[i+3]=k*l}
const m=mask?w*mask[0]:w;for(let i=0;i<3;i++)o.p[i]=a.p[i]+(b.p[i]-a.p[i])*m;return o}
// inertial transition: the pose difference at the switch dies out, so there is never a pop or a double image
export class Inert{constructor(n){this.n=n;this.d=new Float32Array(n*4);this.dp=new Float32Array(3);this.t=1;this.T=1;this.on=false}
start(shown,target,T){const n=this.n;for(let i=0;i<n*4;i+=4){const ax=shown.q[i],ay=shown.q[i+1],az=shown.q[i+2],aw=shown.q[i+3],bx=-target.q[i],by=-target.q[i+1],bz=-target.q[i+2],bw=target.q[i+3];
let x=aw*bx+ax*bw+ay*bz-az*by,y=aw*by-ax*bz+ay*bw+az*bx,z=aw*bz+ax*by-ay*bx+az*bw,w=aw*bw-ax*bx-ay*by-az*bz;if(w<0){x=-x;y=-y;z=-z;w=-w}this.d[i]=x;this.d[i+1]=y;this.d[i+2]=z;this.d[i+3]=w}
for(let i=0;i<3;i++)this.dp[i]=shown.p[i]-target.p[i];this.t=0;this.T=T;this.on=true}
apply(p,dt){if(!this.on)return;this.t+=dt;const u=this.t/this.T;if(u>=1){this.on=false;return}const k=1-u*u*u*(u*(u*6-15)+10);
for(let i=0;i<this.n*4;i+=4){let x=this.d[i]*k,y=this.d[i+1]*k,z=this.d[i+2]*k,w=1+(this.d[i+3]-1)*k;const l=1/Math.hypot(x,y,z,w);x*=l;y*=l;z*=l;w*=l;const X=p.q[i],Y=p.q[i+1],Z=p.q[i+2],W=p.q[i+3];
p.q[i]=w*X+x*W+y*Z-z*Y;p.q[i+1]=w*Y-x*Z+y*W+z*X;p.q[i+2]=w*Z+x*Y-y*X+z*W;p.q[i+3]=w*W-x*X-y*Y-z*Z}
for(let i=0;i<3;i++)p.p[i]+=this.dp[i]*k}}

// The way a gecko goes up a wall: belly close to it, elbows and knees out to the sides, diagonal feet, the spine swings from side to side
import * as THREE from 'three';import {limb,turn,setWorldQ} from './ik.js';
const V=()=>new THREE.Vector3,c=V(),e=V(),a=V(),X=V(),Y=V(),Z=V(),q=new THREE.Quaternion,m=new THREE.Matrix4,sm=x=>{x=x<0?0:x>1?1:x;return x*x*(3-2*x)};
// turns a bone so that the forward and up direction it has in the rest pose point where we want them (directions in the space of the hero)
export function orient(h,n,fx,fy,fz,ux,uy,uz,k=1){const R=h.root;Z.set(fx,fy,fz).normalize();Y.set(ux,uy,uz);Y.addScaledVector(Z,-Y.dot(Z)).normalize();X.crossVectors(Y,Z);m.makeBasis(X,Y,Z);q.setFromRotationMatrix(m).premultiply(R.getWorldQuaternion(new THREE.Quaternion)).multiply(h.bindQ[n]);setWorldQ(h.bones[n],q,k)}
// stretch of way that belongs to one full cycle, for the direction of travel
export const stride=(dx,dy)=>.80+.44*Math.abs(dy);
/* o: k weight, ph phase 0..1, dx/dy direction of travel in the plane of the wall, sp 0..1 how much he moves, z distance of the wall in front of the spine, up extra arch of the back, br breath */
export function crawl(P,o){const h=P.h,B=h.bones,R=h.root,{k,ph,dx,dy,sp,z,br=0}=o,L=stride(dx,dy)/2,w=Math.cos(ph*6.28319),w2=Math.sin(ph*6.28319),A=Math.abs(dy);
// shoulders against hips: the side that reaches is the side that stretches
const roll=(n,v,x=0)=>{turn(B[n],q.setFromAxisAngle(a.set(0,0,1).applyQuaternion(R.quaternion),v*k));if(x)turn(B[n],q.setFromAxisAngle(a.set(1,0,0).applyQuaternion(R.quaternion),x*k))};
const s0=.34+.66*sp,sw=.115*w*s0*(.35+.65*A),ar=o.up||0;roll('Spine02',sw,.07-ar*.3);roll('Spine01',sw*1.15,-.04-ar*.4);roll('Spine',sw*.9,-.15-ar*.3);
const grip=(x,y,f,lift)=>{f=((f%1)+1)%1;let s,l=0;if(f<.5)s=.5-f*2;else{const t=sm((f-.5)*2);s=t-.5;l=Math.sin(t*Math.PI)}l*=sp;return{x:x+dx*s*L+(x>0?1:-1)*l*.05,y:y+dy*s*L,z:z-l*lift,l}},
at=(x,y,zz)=>c.set(x,y,zz).applyMatrix4(R.matrixWorld),dir=(x,y,zz)=>e.set(x,y,zz).transformDirection(R.matrixWorld);
for(const s of[1,-1]){const S=s>0?'Left':'Right',gh=grip(s*.385,1.535,ph+(s>0?0:.5),.12),gf=grip(s*.335,.560,ph+(s>0?.5:0),.10);
// the shoulder goes along with the reaching arm
const re=(gh.y-1.50)*.55;turn(B[S+'Shoulder'],q.setFromAxisAngle(a.set(0,0,1).applyQuaternion(R.quaternion),s*Math.max(-.12,Math.min(.38,re))*k));
limb(B[S+'Arm'],B[S+'ForeArm'],B[S+'Hand'],at(gh.x,gh.y-.075,gh.z-.048-gh.l*.02),dir(s*1,-.42+.25*Math.max(0,gh.y-1.55),-.62),k);P.hand(S,s,k,s*(.30+.25*(1-gh.l)),1,gh.l*.55);
limb(B[S+'UpLeg'],B[S+'Leg'],B[S+'Foot'],at(gf.x,gf.y-.045,gf.z-.105),dir(s*1,.50,-.30-.1*gf.l),k);orient(h,S+'Foot',s*.52,.80,.34-gf.l*.5,-s*.05,.30,-.95,k);orient(h,S+'ToeBase',s*.46,.90,.06,0,.02,-1,k)}}

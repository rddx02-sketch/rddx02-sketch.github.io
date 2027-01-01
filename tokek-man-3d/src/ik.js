// Two-bone IK and aiming on three.js bones, in world space, with blend weight
import * as THREE from 'three';
const V=()=>new THREE.Vector3,Q=()=>new THREE.Quaternion,a=V(),b=V(),c=V(),d=V(),p=V(),u=V(),v=V(),q=Q(),w=Q(),pq=Q(),s0=Q(),s1=Q(),ql=Q(),sc=V();
const wp=(o,x)=>o.setFromMatrixPosition(x.matrixWorld);
export const worldQ=(x,o)=>{x.matrixWorld.decompose(sc,o,sc);return o};
// turn a bone by a world rotation
export function turn(x,r){worldQ(x.parent,pq);worldQ(x,w);w.premultiply(r);x.quaternion.copy(pq.invert().multiply(w));x.updateWorldMatrix(false,true)}
export function setWorldQ(x,r,k=1){worldQ(x.parent,pq);pq.invert().multiply(r);if(k<1)x.quaternion.slerp(pq,k);else x.quaternion.copy(pq);x.updateWorldMatrix(false,true)}
export function limb(A,B,C,T,pole,k=1){if(k<=.001)return;s0.copy(A.quaternion);s1.copy(B.quaternion);ql.copy(C.quaternion);wp(a,A);wp(b,B);wp(c,C);const l1=a.distanceTo(b),l2=b.distanceTo(c);d.copy(T).sub(a);let L=d.length();const m=(l1+l2)*.998;L=Math.min(Math.max(L,Math.abs(l1-l2)*1.02+.02),m);d.normalize();const co=(l1*l1+L*L-l2*l2)/(2*l1*L),si=Math.sqrt(Math.max(0,1-co*co));p.copy(pole).addScaledVector(d,-pole.dot(d));if(p.lengthSq()<1e-6)p.set(0,0,1).addScaledVector(d,-d.z);p.normalize();u.copy(a).addScaledVector(d,l1*co).addScaledVector(p,l1*si);
v.copy(b).sub(a).normalize();p.copy(u).sub(a).normalize();q.setFromUnitVectors(v,p);turn(A,q);wp(b,B);wp(c,C);v.copy(c).sub(b).normalize();p.copy(a).addScaledVector(d,L).sub(b).normalize();q.setFromUnitVectors(v,p);turn(B,q);if(k<1){A.quaternion.slerpQuaternions(s0,A.quaternion.clone(),k);B.quaternion.slerpQuaternions(s1,B.quaternion.clone(),k);A.updateWorldMatrix(false,true)}}
// rotate bone so that its world direction dir0 points along dir1 (weight k)
export function aim(x,dir0,dir1,k=1){q.setFromUnitVectors(v.copy(dir0).normalize(),p.copy(dir1).normalize());if(k<1)q.slerp(s0.identity(),1-k);turn(x,q)}

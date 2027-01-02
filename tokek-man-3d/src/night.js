// The night of the city. Gloom comes in from the harbour, block by block; a place that is saved lights up again,
// a defeat costs one block until the mission is over, and the number of dark houses follows all of it
import * as THREE from 'three';import {U} from './wmat.js';import {smooth,clamp} from './player.js';import {SIG} from './zones.js';import {Beacon} from './beacon.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
export const HOUSES=2150,ALL=140738;
export class Night{constructor(m){this.m=m;this.g=m.g;this.z=168;this.walk=0;this.lim=100;this.saved=0;this.falls=0;this.n=0;this.t0=0;this.bc=new Beacon(m.g);this.w=0}
get blocks(){return Math.max(0,this.saved-this.falls)}get total(){return ALL-this.blocks*HOUSES}
begin(cp){if(cp==0){this.saved=this.falls=0}else if(!this.ok)try{const[a,b]=(localStorage.getItem('tm3d_blk')||'0,0').split(',').map(Number);this.saved=a||0;this.falls=b||0}catch(_){}this.ok=1;this.t0=this.g.T;this.walk=0;this.cp=cp;this.n=this.goal()}
store(){try{localStorage.setItem('tm3d_blk',this.saved+','+this.falls)}catch(_){}}
// z: everything north of it has no current. k: how far the lights there have died
set(z,k=1){this.z=z;U.dk.value.set(z,30,k,0)}
harbour(k){this.set(168,k);SIG.bk.value.set(.535,.088,k,0);this.bc.base.value=.26*(1-k);this.bc.lev.value=this.bc.lv0=1-.38*k}
// the front moves to a new line; on its way each row of houses falls with a dull blow, or comes back with a click
to(z,T=1.6){const g=this.g,a=this.z,id=this.mv=(this.mv||0)+1,S=this.m.snd;let n=Math.floor(a/18);return g.until(t=>{if(this.mv!=id)return true;const u=clamp(t/T,0,1),x=a+(z-a)*(u*u*(3-2*u)*.6+u*.4);this.set(x);const q=Math.floor(x/18);if(q!=n){n=q;S.play(z<a?'down':'up',{v:z<a?.30:.6})}return u>=1}).catch(()=>{})}
goal(){const zn=this.m.zn,t=this.g.T-this.t0;return Math.round((zn=='road'?52000+Math.min(7000,t*26):zn=='yard'?61000+Math.min(9000,t*24):38400+(168-this.z)*62)-(this.saved-this.falls)*HOUSES)}
step(dt){const g=this.g,zn=this.m.zn;this.bc.step(g.T);if(this.walk&&zn=='roof'&&!g.p.lock&&this.z>this.lim){const a=Math.floor(this.z/18);this.set(Math.max(this.lim,this.z-this.walk*dt));if(Math.floor(this.z/18)!=a)this.m.snd.play('down',{v:.22})}
const to=this.goal();this.n+=(to-this.n)*Math.min(1,dt*1.4);this.w-=dt;if(this.w<0){this.w=.12;this.m.ui.dark(Math.round(this.n))}}
// a place is safe: the lights behind it come back, seen for two seconds
async save(z,cam){const g=this.g,S=this.m.snd,P=g.p,ui=this.m.ui;this.saved++;this.store();if(cam){P.lock=true;ui.cut(true);P.v.set(0,0,0);g.cam.play(cam,0)}try{await g.wait(cam?.35:.1);if(z){const a=this.z;for(const[k,T]of[[.35,.07],[.02,.10],[.5,.05],[.1,.16]]){this.set(a+(z-a)*k*.35);S.play('up',{v:.35});await g.wait(T)}this.to(z,1.25)}else S.play('up');S.play('ok');ui.note('Satu blok menyala lagi');await g.wait(cam?1.75:.2)}finally{if(cam){P.lock=false;ui.cut(false);if(g.cam.shot)g.cam.flow(.8)}}}
fall(){this.falls++;this.store();return this.blocks}}

// The stolen current shows the way by itself: pulses of plasma run along the cables to the place where the city is being emptied
import * as THREE from 'three';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),a=V();
// each leg is a chain of cables [from, to, sag]; poles that carry them stand at the edges of the roofs
export const LEGS=[
[[[3.9,63.7,-57.2],[8.7,37.0,21.7],3.2],[[8.7,37.0,21.7],[2.7,36.8,40.7],.55]],
[[[2.7,36.8,40.7],[.7,36.8,48.5],.35],[[.7,36.8,48.5],[-13.9,36.25,61.2],.7]],
[[[-13.9,36.25,61.2],[1.7,36.9,67.5],.7],[[1.7,36.9,67.5],[1.9,48.5,76.3],.35],[[1.9,48.5,76.3],[3.1,48.6,91.6],.5]],
[[[3.1,48.6,91.6],[5.4,32.8,128.5],2.6],[[5.4,32.8,128.5],[8,31.35,140.7],.3]],
[[[8,31.35,140.7],[1.5,32.8,151.6],.4],[[1.5,32.8,151.6],[5.9,6.9,172.0],1.3]]];
export const POLES=[[8.7,34,21.7,3.05],[2.7,34,40.7,2.85],[.7,34,48.5,2.85],[1.7,34,67.5,2.95],[1.9,46,76.3,2.55],[3.1,46,91.6,2.65],[5.4,30,128.5,2.85],[1.5,30,151.6,2.85]];
// static part: poles and cables
export function arusStatic(g,K){for(const[x,y,z,h]of POLES){g.cyl('metal',x,y,z,.045,h,{n:7,r2:.032,c:[.34,.35,.37],S:1.4});g.box('metal',x,y+h-.10,z,.46,.05,.05,{c:[.30,.31,.33],st:9});for(const s of[-.19,.19])g.cyl('paint',x+s,y+h-.05,z,.035,.10,{n:7,c:[.50,.24,.12],S:1})}for(const L of LEGS)for(const[p,q,s]of L){K.wire(p,q,s);K.wire([p[0]+.12,p[1]-.05,p[2]],[q[0]+.12,q[1]-.05,q[2]],s*1.08)}}
export class Arus{constructor(g){this.g=g;this.P=[];this.i=-1;this.n=0;this.T=0;this.C=LEGS.map(L=>{const p=[];let l=0;for(const[a,b,s]of L)for(let i=p.length?1:0;i<=18;i++){const t=i/18,q={x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t-4*s*t*(1-t),z:a[2]+(b[2]-a[2])*t,w:.20*Math.min(1.4,s)*4*t*(1-t)};if(p.length){const o=p[p.length-1];l+=Math.hypot(q.x-o.x,q.y-o.y,q.z-o.z)}q.l=l;p.push(q)}return p})}
// which leg carries the current now; -1 none
to(i){if(i!=this.i){this.i=i;this.n=0}}
at(C,l,o){let i=1;while(i<C.length-1&&C[i].l<l)i++;const p=C[i-1],q=C[i],t=(l-p.l)/Math.max(1e-4,q.l-p.l),T=this.g.T;o.set(p.x+(q.x-p.x)*t,p.y+(q.y-p.y)*t,p.z+(q.z-p.z)*t);const w=p.w+(q.w-p.w)*t;if(w>0){const k=w*(.62+.42*Math.sin(T*1.1)+.26*Math.sin(T*2.7+1)+.30*Math.sin(T*4.9+o.x*1.9+o.z*1.3+o.y*2.6));o.x-=.86*k;o.y+=.10*k;o.z-=.44*k}return o}
step(dt){const g=this.g,F=g.fx.p,low=g.tier.low;if(dt<=0)return;if(this.i>=0&&(this.n-=dt)<0){this.n=low?1.5:1.0;this.P.push({C:this.C[this.i],l:0,e:this.C[this.i].at(-1).l})}const c=g.cam3.position;for(const q of this.P){q.l+=dt*25;if(q.l>=q.e){q.dead=1;this.at(q.C,q.e,a);F.glow(a,.55,[2.4,.85,.16],.22);continue}for(let k=0;k<(low?1:3);k++){const l=q.l-k*.34;if(l<0)continue;this.at(q.C,l,a);const d=a.distanceTo(c);F.glow(a,(.17-.035*k)+Math.min(1.1,d*.0085),[2.6-.7*k,.92-.3*k,.17-.05*k],.075)}if(!q.h&&Math.hypot(a.x-g.p.pos.x,a.z-g.p.pos.z)<4.5){q.h=1;g.snd.from('zapt',a,{v:.14})}}this.P=this.P.filter(q=>!q.dead)}}

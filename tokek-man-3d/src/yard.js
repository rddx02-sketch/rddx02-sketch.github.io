// Zone three: pier 13, the container yard where the truck ends up
import * as THREE from 'three';import {Geo} from './geo.js';import {Kit} from './zones.js';import {cont,crane,mastO,obox,signO} from './road.js';
const WARM=[1,.56,.22],FLOOD=[1,.84,.60],RED=[1,.10,.06],VIO=[.55,.12,1],TEAL=[.20,.85,1];
const CC=[[.36,.085,.06],[.06,.14,.26],[.09,.20,.17],[.36,.22,.055],[.26,.27,.29],[.14,.09,.21],[.30,.13,.05]];
import {PUD} from './hazard.js';
export const ARENA={x0:-17,x1:17,z0:-15,z1:19};
export function zoneYard(){const g=new Geo(60),K=new Kit(g);g.seed=41;const R=()=>g.r();
g.quad('asphalt',[-75,0,80],[150,0,0],[0,0,-150],{S:5,sa:60,sb:60});g.quad('asphalt',[-300,-.02,300],[600,0,0],[0,0,-235],{S:5,sa:30,sb:12});
g.quad('water',[-500,-3,-70],[1000,0,0],[0,0,-700],{S:9,sa:30,sb:20});g.box('wall',0,-4,-70.5,150,4.02,1,{S:4,st:6});
// yellow lines of the yard
for(const x of[-17,17])g.quad('paint',[x-.07,.012,19],[.14,0,0],[0,0,-34],{c:[.62,.46,.08]});for(const z of[-15,19])g.quad('paint',[-17,.012,z+.07],[34,0,0],[0,0,-.14],{c:[.62,.46,.08]});for(let i=-3;i<=3;i++)g.quad('paint',[i*5-.05,.013,19],[.10,0,0],[0,0,-5],{c:[.58,.58,.54]});
// containers: box with collision; along 'z' or 'x'
const C=(x,z,y,dir,c,o={})=>{const w=dir?12.2:2.44,d=dir?2.44:12.2;cont(g,x,y,z,dir?Math.PI/2:0,c,{st:2.4,...o});g.boxes.push({a:[x-w/2,y,z-d/2],b:[x+w/2,y+2.6,z+d/2],climb:y<.1||true})};const pick=()=>CC[R()*CC.length|0];
const stack=(x,z,dir,n)=>{for(let h=0;h<n;h++)C(x+(R()-.5)*.14,z+(R()-.5)*.14,h*2.6,dir,pick())};
// west and east walls of containers, with lanes between them
for(const[s,X]of[[-1,-20.5],[1,20.5]])for(let j=0;j<3;j++){const z=-12+j*13.2,n0=2+(R()*2|0);stack(X,z,0,j==1?3:n0);stack(X+s*2.62,z,0,3+(R()*2|0));if(j!=1)stack(X+s*5.3,z,0,2+(R()*3|0));stack(X+s*13,z,0,3+(R()*2|0));stack(X+s*15.7,z,0,2+(R()*3|0))}
for(let j=0;j<3;j++){const x=-13.2+j*13.2;if(j!=1){stack(x,23,1,2);stack(x,25.7,1,3)}stack(x,33,1,3+(R()*2|0));stack(x,35.7,1,2+(R()*3|0))}
for(const x of[-27,27]){stack(x,-26,1,2);stack(x,-28.7,1,3)}
// small cover and clutter
C(-9.5,-9.5,0,1,CC[3]);g.box('metal',10.5,0,11.5,1.2,1.1,1.2,{c:[.30,.22,.13],col:1,S:1.5});g.box('metal',11.6,0,12.9,1.0,.9,1.0,{c:[.26,.20,.13],col:1,S:1.5});g.box('metal',10.9,1.1,11.7,.9,.8,.9,{c:[.28,.21,.13],col:1,S:1.5,climb:false});for(const[x,z]of[[-15.2,8],[-15.8,9.1],[-14.7,9.3],[15.4,-3.2],[15.9,-4.2]]){const c=x<0?[.012,.032,.060]:[.075,.020,.010];g.cyl('paint',x,0,z,.295,.90,{c,n:18,dome:.012,S:1,col:1});for(const t of[.02,.29,.59,.865])g.cyl('metal',x,t,z,.312,.032,{c:c.map(v=>v*.8+.02),n:18,S:1})}
// bollards and the edge of the quay
for(let x=-60;x<=60;x+=12){g.cyl('metal',x,0,-68,.32,.75,{c:[.25,.2,.1],n:12,r2:.40,dome:.1})}
// flood light masts
for(const[x,z]of[[-17.6,-17.2],[17.6,-17.2],[-17.6,21],[17.6,21]])mastO(g,K,x,0,z,15,FLOOD,620);
// gantry crane over the arena (legs outside) and others at the quay
const H=23;for(const x of[-27.5,27.5])for(const z of[-3.2,7.2]){g.box('metal',x,0,z,1.3,H,1.3,{c:[.38,.12,.06],S:3,st:4,col:1,climb:false})}for(const z of[-3.2,7.2])g.box('metal',0,H,z,64,1.7,1.5,{c:[.38,.12,.06],S:3,st:5,col:1,climb:false});for(const x of[-27.5,27.5])g.box('metal',x,H,2,1.6,1.4,12,{c:[.38,.12,.06],S:3,st:4,col:1,climb:false});g.box('metal',6,H+1.7,2,6,1.9,8,{c:[.22,.23,.25],S:3,st:4,col:1,climb:false});for(const[x,z]of[[4.2,.6],[7.8,.6],[4.2,3.4],[7.8,3.4]])K.seg([x,H,z],[x,13.2,z],.03,'metal',[.4,.4,.42]);cont(g,6,10.5,2,0,CC[1],{l:6.1,bot:1});obox(g,'dark',6,10.44,2,2.44,.06,6.1,0,{});for(const x of[-22,-11,0,11,22]){for(const z of[-3.2,7.2])g.box('glow',x,H-.08,z,.7,.08,.4,{c:FLOOD,st:9,bot:true});K.light([x,H-.5,2],FLOOD,Math.abs(x)<12?760:420,40,{halo:0,d:[0,-1,0],a:.1})}for(const x of[-31,31])K.light([x,H+2.6,2],RED,3,12,{halo:3,blink:2.6});
for(const x of[-52,2,56])crane(g,K,x,0,-56,Math.PI/2*3,40);
// warehouse on the north side with the pier sign
g.box('wall',0,0,58,78,11,18,{S:5,st:5,col:1,top:'roof',tS:6});for(let i=-3;i<=3;i++){g.box('metal',i*10.5,0,48.94,6.4,5.4,.12,{c:[.28,.34,.40],S:3,st:3});const p=[i*10.5,6.3,48.6];g.box('dark',p[0],p[1],p[2],.5,.14,.6,{st:9});g.box('glow',p[0],p[1]-.05,p[2]-.1,.36,.05,.3,{c:WARM,st:9,bot:true});K.light([p[0],p[1]-.3,p[2]-.3],WARM,16,14,{halo:2.2,hk:.5})}
signO(g,K,5,-14,7.5,48.8,8,Math.PI,{i:8});
// a cargo ship on the water
{const sx=-20,sz=-118;obox(g,'metal',sx,-3.5,sz,150,13,24,.05,{S:6,c:[.16,.07,.06],st:12});obox(g,'metal',sx+58,9,sz,16,20,20,.05,{S:5,c:[.42,.43,.45],st:8});for(let i=0;i<11;i++)for(let k=0;k<3;k++)if(R()<.9)obox(g,'cont',sx-62+i*10.2,9.5+k*2.6,sz+(R()-.5),9.6,2.6,20,.05,{S:3.2,c:pick(),st:10});for(let i=0;i<4;i++)for(let k=0;k<3;k++)g.box('glow',sx+49.5,13+k*5,sz-7+i*4.6,.2,1,1.8,{c:[1,.72,.38],st:9});K.light([sx+58,32,sz],RED,2,16,{halo:5,blink:2.1});for(let i=0;i<5;i++)K.light([sx-60+i*26,19,sz+12.5],FLOOD,30,26,{halo:5,hk:.6})}
// town behind the warehouse
for(let i=-5;i<=5;i++){const x=i*31+R()*8,h=24+R()*50;g.box(R()<.5?'tower':'apt',x,0,92+R()*18,24,h,24,{S:20,S2:18,topAlign:1,st:14,top:null})}
// a cable walk from wall to wall: the gecko crosses the pier above the robots
K.walk(-19.2,3.4,19.2,3.4,6.35,{w:1.6,c:[1,.16,.07],tk:.42,li:1.7});
// broken cables that end in the puddles
for(const[x,z,,c]of PUD){const A=c,Z=[x+.25,.03,z+.15],n=9;let p=null;for(let i=0;i<=n;i++){const t=i/n,q=[A[0]+(Z[0]-A[0])*t,A[1]+(Z[1]-A[1])*t-3.2*t*(1-t)*Math.min(1,A[1]/6),A[2]+(Z[2]-A[2])*t];q[1]=Math.max(.03,q[1]);if(p)K.seg(p,q,.024,'dark',[.6,.5,.4]);p=q}}
// red ship lamps on the walls of containers
for(const s of[-1,1])for(const z of[-10.5,2,13.5]){g.cyl('metal',s*19.45,7.9,z,.05,1.3,{n:6,c:[.3,.3,.32]});g.cyl('glow',s*19.45,9.2,z,.13,.24,{n:10,c:[1,.06,.03],dome:.06});K.light([s*18.6,8.9,z],[1,.07,.04],z==2?90:60,17,{halo:2.4,hk:.9})}
for(const q of[[-19.1,7.8,-.6,0,.26],[19.1,7.8,6.2,0,.24],[-12.6,5.2,21.7,0,.24],[-15.2,2.6,-8.2,0,.22]])K.spill(...q);
// one container carries a number
K.num=[[-19.262,1.06,1.9,Math.PI/2,3.3]];
// light from the open truck
K.light([3.5,1.9,-7.9],VIO,3.2,9,{halo:0});g.boxes.push({a:[-300,-4,-70],b:[300,0,300],climb:false,t:'lantai'});
g.boxes.push({a:[-60,-5,-72],b:[60,12,-69],climb:false});for(const[x,z,w,d]of[[-36.5,10,1,130],[36.5,10,1,130],[0,45,80,1]])g.boxes.push({a:[x-w/2,0,z-d/2],b:[x+w/2,14,z+d/2],climb:false});
return{g,K}}

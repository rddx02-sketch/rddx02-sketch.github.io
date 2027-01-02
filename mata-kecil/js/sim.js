// Mesin aturan murni: tanpa DOM, tanpa grafis. Jalan di browser, Node, dan nantinya di server Colyseus.
import {SOLIDS,SWIM,isPit,onBridge,ZONES,LINKS,P,SPEC,CHAIN,FOOD,SECRETS,QT,KINDS,WORLD,TRADERS} from './data.js';
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const H=Math.hypot,cl=(v,a,b)=>v<a?a:v>b?b:v;
export const dist=(a,b)=>H(a.x-b[0],a.y-b[1],a.z-b[2]);
export function modeOf(a){return a.kind=='semut'?'w':a.kind=='ikan'||((a.kind=='nyamuk'||a.kind=='capung')&&a.stage==0)?'s':'f'}
export function zoneOf(x,z,m,y){if(m=='s'){for(const r of SWIM)if(x>=r.x0-.6&&x<=r.x1+.6&&z>=ZONES[r.id][2]&&z<=ZONES[r.id][3])return r.id;return'got'}
 for(const k of['mandi','kamar','dapur','teras'])if(x>=ZONES[k][0]&&x<=ZONES[k][1]&&z>=ZONES[k][2]&&z<ZONES[k][3])return k;return'taman'}
// Titik tujuan berikutnya melewati pintu/jembatan. Dipakai panah penunjuk, bot, dan uji otomatis.
export function guide(a,t){const m=modeOf(a),za=zoneOf(a.x,a.z,m),zb=zoneOf(t[0],t[2],m);if(za==zb)return t;
 const q=[[za,null]],seen={[za]:1};let first=null;
 while(q.length&&!first){const[c,f]=q.shift();for(const l of LINKS){if(!l[7].includes(m))continue;const o=l[0]==c?l[1]:l[1]==c?l[0]:null;if(!o||seen[o])continue;seen[o]=1;const g=f||[l,o];if(o==zb){first=g;break}q.push([o,g])}}
 if(!first)return t;const[l,o]=first;const[,,lx,lz,ly,ax,hw]=l;if(lx===null)return t;const dir=o==l[1]?1:-1;
 if(ax=='x'){const off=Math.abs(a.z-lz)>hw-1;const d=(a.x-lx)*dir;return off&&d>-2.6?[lx-3.2*dir,ly,lz]:off?[lx-2*dir,ly,lz]:[lx+4*dir,ly,lz]}
 const off=Math.abs(a.x-lx)>hw-1,s=Math.sign(lz-a.z)||dir;if(l[7]=='w'&&l[0]=='teras')return off?[lx,0,a.z<22?15:29]:[lx,0,dir>0?30:14];
 return off?[lx,ly,lz-(m=='s'?1.6:3.2)*dir]:[lx,ly,lz+(m=='s'?2:4)*dir]}
export class Sim{
 constructor(seed,kind,save={}){this.r=rng(seed);this.t=0;this.ev=[];this.coinsGot=0;
  this.p=this.actor(kind,SPEC[kind].start);Object.assign(this.p,{hp:3,level:1,xp:0,stage:0,step:0,prog:0,branch:null,inv:{},coins:0,hat:null,inv0:0,skillT:0,cd:0,hold:0,carry:null,safe:0,aware:0,tele:null,hazT:5,faints:0,skills:0,hurts:0,questDone:0},save);
  this.sec={...SECRETS[Math.floor(this.r()*3)],prog:0};
  if(save.stage>0||save.step>0){const c=kind=='ikan'?[10,-3,22]:[3,kind=='semut'?0:6,32];[this.p.x,this.p.y,this.p.z]=c}
  this.food={};for(const k in FOOD)this.food[k]=FOOD[k].map((q,i)=>({i,x:q[0],y:q[1],z:q[2],bx:q[0],by:q[1],bz:q[2],on:1,rt:0}));
  this.coins=[];for(let i=0;i<14;i++)this.coins.push(this.coinAt());
  this.bots=KINDS.filter(k=>k!=kind).map((k,i)=>{const b=this.actor(k,k=='ikan'?[8,-3,22]:k=='semut'?[9,0,30]:[2+i*4,7,34]);b.stage=2;b.level=6;b.name={nyamuk:'Kwame',semut:'Hana',ikan:'Diego',capung:'Ayu'}[k];b.bot=1;b.tg=null;b.w=0;b.say=null;return b});
  this.lele={x:-20,y:-3.6,z:22,dir:1,cool:0};this.q=null;this.score=0}
 actor(kind,p){return{kind,x:p[0],y:p[1],z:p[2],vx:0,vy:0,vz:0,yaw:0,stage:0,climb:0,moving:0}}
 coinAt(){const r=this.r;const k=this.p.kind;if(k=='ikan'){const s=SWIM[1+Math.floor(r()*3)];return{x:s.x0+1+r()*(s.x1-s.x0-2),y:-4.6+r()*2.6,z:s.z0+.6+r()*(s.z1-s.z0-1.2),on:1}}
  for(let i=0;i<40;i++){const x=-50+r()*100,z=12+r()*64;if(isPit(x,z)||SOLIDS.some(s=>x>s.x0-1&&x<s.x1+1&&z>s.z0-1&&z<s.z1+1))continue;return{x,y:k=='semut'?.9:2+r()*5,z,on:1}}return{x:-4,y:.9,z:32,on:1}}
 emit(t,d){this.ev.push({t,d})}
 mission(){return CHAIN[this.p.kind][this.p.step]||null}
 // ---- gerak ----
 move(a,ix,iy,iz,dt,mul=1){const m=modeOf(a),sp=SPEC[a.kind].sp[a.stage?1:0]*mul*(a.branch=='cepat'?1.2:1);const k=1-Math.exp(-dt*(m=='w'?12:6));
  a.vx+=(ix*sp-a.vx)*k;a.vz+=(iz*sp-a.vz)*k;a.vy+=(iy*sp*.75-a.vy)*k;let nx=a.x+a.vx*dt,nz=a.z+a.vz*dt,ny=a.y+a.vy*dt;a.climb=0;
  a.moving=H(a.vx,a.vz);if(a.moving>.4){const ty=Math.atan2(a.vx,a.vz);let d=ty-a.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));a.yaw+=d*Math.min(1,dt*9)}
  if(m=='s'){const reg=(a.kind=='nyamuk')?[SWIM[0]]:a.kind=='capung'?[SWIM[3]]:SWIM.slice(1);const inn=(x,z)=>reg.find(r=>x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1);
   if(!inn(nx,nz)){if(inn(nx,a.z)){nz=a.z;a.vz=0}else if(inn(a.x,nz)){nx=a.x;a.vx=0}else{nx=a.x;nz=a.z;if(!inn(nx,nz)){const r=reg[0];nx=cl(nx,r.x0,r.x1);nz=cl(nz,r.z0,r.z1)}}}
   const r=inn(nx,nz)||reg[0];a.x=nx;a.z=nz;a.y=cl(ny,r.y0,r.y1);return}
  nx=cl(nx,WORLD.x0+1,WORLD.x1-1);nz=cl(nz,WORLD.z0+.5,WORLD.z1-2);const R=.55;
  const hit=(x,y,z)=>{for(const s of SOLIDS)if(x>s.x0-R&&x<s.x1+R&&z>s.z0-R&&z<s.z1+R&&y<s.y1-.05&&y+.7>s.y0)return s;return null};
  if(m=='w'){const pit=(x,z)=>isPit(x,z)&&!onBridge(x,z);
   if(pit(nx,nz)){if(!pit(nx,a.z)){nz=a.z;a.vz=0}else if(!pit(a.x,nz)){nx=a.x;a.vx=0}else{nx=a.x;nz=a.z}}
   let s=hit(nx,a.y,nz);if(s){if(!s.wall&&s.y1<13){a.y+=dt*8*Math.max(.35,Math.min(1,H(ix,iz)));a.climb=1;if(a.y>=s.y1)a.y=s.y1;else{nx=a.x;nz=a.z}}else if(!hit(nx,a.y,a.z)){nz=a.z}else if(!hit(a.x,a.y,nz)){nx=a.x}else{nx=a.x;nz=a.z}}
   let g=onBridge(nx,nz)?.5:0;for(const q of SOLIDS)if(!q.wall&&q.y1<13&&nx>q.x0-R&&nx<q.x1+R&&nz>q.z0-R&&nz<q.z1+R&&a.y>=q.y1-.06)g=Math.max(g,q.y1);
   if(!a.climb){if(a.y>g)a.y=Math.max(g,a.y-dt*16);else a.y=g}a.x=nx;a.z=nz;return}
  let fl=isPit(nx,nz)&&!onBridge(nx,nz)?-.6:.6;ny=Math.max(ny,fl);const inH=nz<11&&nx>-41&&nx<25;ny=Math.min(ny,inH?22.6:30);
  if(hit(nx,ny,nz)){if(!hit(nx,a.y,nz))ny=a.y;else if(!hit(nx,ny,a.z)){nz=a.z;a.vz=0}else if(!hit(a.x,ny,nz)){nx=a.x;a.vx=0}else{nx=a.x;nz=a.z;if(hit(nx,ny,nz))ny=a.y}}
  a.x=nx;a.y=ny;a.z=nz}
 // kendali otomatis
 pilot(a,t,dt,mul=1,stop=.8){const m=modeOf(a),g=guide(a,t),via=g!==t;let dx=g[0]-a.x,dz=g[2]-a.z;const hd=H(dx,dz);let ty=g[1];
  if(m=='f'&&!via&&hd>7)ty=Math.max(t[1],a.z<10.5?12:11);if(a.esc>0){a.esc-=dt;const c=dx;dx=-dz*a.es;dz=c*a.es;if(m=='f')ty=Math.min(21,a.y+5)}
  const n=H(dx,dz)||1,d=dist(a,t);if(d<stop){this.move(a,0,0,0,dt);return 1}
  this.move(a,hd>.3?dx/n:0,m=='w'?0:cl((ty-a.y)*.8,-1,1),hd>.3?dz/n:0,dt,mul*Math.min(1,hd/1.2+.25));
  a.stk=(a.stk||0)+dt;if(a.stk>.9){if(H(a.x-(a.lx??1e9),a.y-(a.ly??0),a.z-(a.lz??0))<.5&&d>stop){a.esc=.7;a.es=this.r()<.5?1:-1}a.lx=a.x;a.ly=a.y;a.lz=a.z;a.stk=0}return 0}
 // ---- tujuan sekarang ----
 target(){const p=this.p,m=this.mission();const near=(L)=>{let b=null,bd=1e9;for(const f of L)if(f.on){const d=H(f.x-p.x,f.y-p.y,f.z-p.z);if(d<bd){bd=d;b=f}}return b&&[b.x,b.y,b.z]};
  if(this.q)return this.qTarget();if(!m)return p.questDone&&this.contract?near(this.food[this.contract.k]):P.grate.map((v,i)=>p.kind=='ikan'?v:[50,p.kind=='semut'?0:4,16.5][i]);
  if(m.t=='collect'||m.t=='hunt')return near(this.food[m.k]);if(m.t=='deliver')return p.carry?m.to:near(this.food[m.k]);if(m.t=='goto')return m.to;if(m.t=='rings')return m.pts[p.prog];
  if(m.t=='bite')return BITE[p.prog%3];if(m.t=='trade')return this.mk();return null}
 mk(){return this.p.kind=='ikan'?[5,-2,24.6]:this.p.kind=='semut'?P.market:[5,3,31]}
 xp(n){const p=this.p;p.xp+=n;while(p.xp>=100){p.xp-=100;p.level++;this.emit('level',p.level);if(p.level==4&&!p.branch)this.emit('branch')}}
 give(k,n=1){this.p.inv[k]=(this.p.inv[k]||0)+n}
 done(){const p=this.p,m=this.mission();p.prog=0;p.step++;p.coins+=8;this.emit('mission',m);if(m.evo&&p.stage<m.evo){p.stage=m.evo;p.hp=3;p.carry=null;
   if(m.evo==1&&p.kind=='nyamuk'){p.x=17;p.y=12;p.z=-27}if(m.evo==1&&p.kind=='capung'){p.x=30;p.y=3;p.z=55}this.emit('evolve',p.stage)}this.xp(88)}
 tick(n=1){const p=this.p,m=this.mission();p.prog+=n;this.emit('prog',p.prog);if(p.prog>=m.n)this.done()}
 hurt(src){const p=this.p;if(p.safe>0)return;p.hp--;p.hurts++;p.safe=2.5;p.carry=null;p.hold=0;this.emit('hurt',src);if(this.q)this.q.hurt++;
  if(p.hp<=0){p.faints++;p.hp=3;p.safe=4;const m=modeOf(p);const c=m=='s'?(p.kind=='nyamuk'?SPEC.nyamuk.start:p.kind=='capung'?SPEC.capung.start:this.q?[40,-3,22]:[-52,-3,22]):this.q?[38,m=='w'?0:6,15]:p.z<10.5?[6,m=='w'?0:8,-1]:[3,m=='w'?0:6,31];[p.x,p.y,p.z]=c;p.vx=p.vy=p.vz=0;this.emit('faint')}}
 skill(){const p=this.p;if(p.cd>0)return 0;p.cd=5;p.skillT=p.kind=='nyamuk'?4:p.kind=='semut'?4:.55;p.skills++;if(this.sec.id=='jahil')this.sec.prog++;
  if(p.kind=='ikan'||p.kind=='capung'){const s=p.kind=='ikan'?26:32;p.vx=Math.sin(p.yaw)*s;p.vz=Math.cos(p.yaw)*s}this.emit('skill',p.kind);return 1}
 trade(i){const p=this.p,o=TRADERS[i];if((p.inv[o.want]||0)<o.wn)return 0;p.inv[o.want]-=o.wn;this.give(o.give,o.gn);this.emit('trade',o);const m=this.mission();if(m&&m.t=='trade')this.done();return 1}
 nearMarket(){return dist(this.p,this.mk())<(this.p.kind=='ikan'?5:6.5)}
 canQuest(){return!this.q&&this.p.step>=CHAIN[this.p.kind].length&&!this.p.questDone}
 // ---- langkah utama ----
 step(dt,i){const p=this.p;this.t+=dt;p.cd=Math.max(0,p.cd-dt);p.skillT=Math.max(0,p.skillT-dt);p.safe=Math.max(0,p.safe-dt);
  if(i.skill)this.skill();let mul=p.skillT>0?(p.kind=='semut'?1.7:p.kind=='nyamuk'?1:2.6):1;if(p.carry&&p.kind=='semut')mul*=.82;
  if(i.pilot)this.pilot(p,i.pilot,dt,mul*(i.sp||1),i.stop??.8);else this.move(p,i.mx||0,i.my||0,i.mz||0,dt,mul);
  for(const k in this.food)for(const f of this.food[k]){if(!f.on){f.rt-=dt;if(f.rt<=0)f.on=1}else if(k=='agas'||k=='jentik'||k=='jentik2'||k=='mikroba'){const s=k=='agas'?2.2:.7;f.x=f.bx+Math.sin(this.t*.7+f.i*2)*s;f.y=f.by+Math.sin(this.t*1.1+f.i)*s*.3;f.z=f.bz+Math.cos(this.t*.6+f.i*3)*s*.5}}
  this.pick();this.mis(dt,i);this.hazard(dt);this.botStep(dt);if(this.q)this.quest(dt,i);
  for(const c of this.coins)if(c.on&&H(c.x-p.x,c.y-p.y,c.z-p.z)<1.7){c.on=0;p.coins+=2;if(this.sec.id=='koin')this.sec.prog++;this.emit('coin');Object.assign(c,this.coinAt())}}
 pick(){const p=this.p,m=this.mission(),R=p.kind=='capung'&&p.skillT>0?2.8:1.6;const want=this.q?null:m?m.k:this.contract?.k;
  for(const k in this.food){const own=SPEC[p.kind].item;if(k!=want&&k!=own&&!(k=='embun'&&modeOf(p)=='f')&&k!='logam')continue;if(k=='remah'&&k!=want)continue;
   for(const f of this.food[k]){if(!f.on||H(f.x-p.x,f.y-p.y,f.z-p.z)>R)continue;
    if(m&&m.t=='hunt'&&k==want&&p.skillT<=0&&H(f.x-p.x,f.y-p.y,f.z-p.z)>1.1)continue;
    if(m&&m.t=='deliver'&&k==want){if(!p.carry){p.carry=k;f.on=0;f.rt=12;this.emit('grab',k)}continue}
    f.on=0;f.rt=14;if(['embun','gula','lumut','serbuk','logam'].includes(k))this.give(k);this.xp(3);this.emit('eat',k);
    if(!this.q&&m&&m.t!='trade'&&k==m.k)this.tick();else if(this.contract&&k==this.contract.k){this.contract.p++;if(this.contract.p>=this.contract.n){p.coins+=15;this.xp(40);this.emit('contract');this.newContract()}}}}}
 newContract(){const k=SPEC[this.p.kind].item;this.contract={k,n:5+Math.floor(this.r()*4),p:0}}
 mis(dt,i){const p=this.p,m=this.mission();if(!m||this.q){p.aware=Math.max(0,p.aware-dt);return}
  if(m.t=='goto'&&dist(p,m.to)<4)return this.done();if(m.t=='rings'&&dist(p,m.pts[p.prog])<2.9){this.tick();return}
  if(m.t=='deliver'&&p.carry&&dist(p,m.to)<2.6){p.carry=null;this.give('gula');this.emit('drop');this.tick();return}
  if(m.t=='bite'){const b=BITE[p.prog%3];if(dist(p,b)<1.9&&i.act){p.hold+=dt;p.aware+=dt*(p.skillT>0?.16:.36)*(p.branch=='senyap'?.7:1);if(p.aware>=1){p.aware=.2;this.hurt('tepuk');return}if(p.hold>=2){p.hold=0;p.aware=0;this.emit('bite');this.tick()}}else{p.hold=Math.max(0,p.hold-dt*.5);p.aware=Math.max(0,p.aware-dt*.35)}}}
 // ancaman dengan bayangan peringatan
 hazKind(){const p=this.p,m=modeOf(p),z=zoneOf(p.x,p.z,m);if(p.kind=='nyamuk'&&p.stage==0)return'gayung';if(z=='dapur'&&m=='w'&&p.y<1)return'sandal';if(p.kind=='capung'&&p.stage==0)return'lidah';if(this.q&&this.q.phase==1&&p.kind=='nyamuk'&&dist(p,[50,16,12])<7)return'tepuk';if(z=='taman'&&m=='w')return'sandal';if(z=='taman'&&m=='f'&&p.y<12&&p.x>12&&p.x<46&&p.z>40&&p.z<66)return'lidah';return null}
 hazard(dt){const p=this.p;if(p.kind=='ikan')this.cat(dt);if(p.tele){const h=p.tele;h.t-=dt;if(h.t<=0){p.tele=null;this.emit('strike',h);if(H(h.x-p.x,h.z-p.z)<h.r&&Math.abs(h.y-p.y)<5)this.hurt(h.k)}return}
  const k=this.hazKind();if(!k)return;p.hazT-=dt*(p.branch=='senyap'?.6:1);if(p.hazT<=0){p.hazT=4+this.r()*4;p.tele={k,...this.aim(),t:1.25,T:1.25,r:2.7};this.emit('warn',p.tele)}}
 aim(){const p=this.p,l=.2+this.r()*1.05;return{x:p.x+p.vx*l,y:p.y,z:p.z+p.vz*l}}
 cat(dt){const l=this.lele,p=this.p;l.cool=Math.max(0,l.cool-dt);if(this.q)return;const near=p.z<25.3&&H(l.x-p.x,l.z-p.z)<9&&l.cool<=0&&p.safe<=0;l.ch=near;const sp=near?6.6:4;const tx=near?p.x:l.x+l.dir*5,tz=near?p.z:22,ty=near?p.y:-3.6;const d=H(tx-l.x,tz-l.z)||1;
  l.x=cl(l.x+(tx-l.x)/d*sp*dt,-46,14);l.z=cl(l.z+(tz-l.z)/d*sp*dt,19.8,24.2);l.y+=cl(ty-l.y,-1,1)*dt*2;l.yaw=Math.atan2(tx-l.x,tz-l.z);if(l.x>=14)l.dir=-1;if(l.x<=-46)l.dir=1;
  if(H(l.x-p.x,l.y-p.y,l.z-p.z)<2.1){this.hurt('lele');l.cool=5}}
 botStep(dt){for(const b of this.bots){if(this.q){this.qBot(b,dt);continue}b.w-=dt;if(!b.tg||b.w<=0){b.w=5+this.r()*6;const m=modeOf(b);b.tg=m=='s'?[-10+this.r()*36,-2-this.r()*3,20+this.r()*4]:m=='w'?[-16+this.r()*26,0,29+this.r()*22]:[-20+this.r()*40,4+this.r()*7,30+this.r()*34]}this.pilot(b,b.tg,dt,.55,1.5)}}
 // ---- quest gabungan: Got Mampet ----
 startQuest(){const q=this.q={phase:0,t:0,water:0,hurt:0,over:0,done:{},pull:0,pulse:0,near:{},T:0};for(const k of KINDS)q.done[k]=0;this.p.hurts=0;this.p.carry=null;this.p.hold=0;if(this.sec.id=='koin')this.sec.prog=0;if(this.sec.id=='jahil')this.sec.prog=0;
  this.bots.forEach(b=>{b.h=0;b.carry=null});this.emit('quest',0)}
 qGather(k){return k=='ikan'?[47,-3,22]:k=='semut'?[49,0,16.5]:k=='capung'?[47,5,20]:[46,7,17]}
 qTarget(){const q=this.q,p=this.p;if(q.phase!=1)return this.qGather(p.kind);if(q.done[p.kind]>=4)return null;if(p.kind=='semut'&&p.carry)return P.bin;return QT[p.kind][q.done[p.kind]]}
 qWork(a,act,dt,need){const q=this.q,k=a.kind,t=QT[k][q.done[k]];if(!t)return;if(k=='semut'&&a.carry){if(dist(a,P.bin)<2.8){a.carry=null;q.done[k]++;this.emit('qtask',k)}return}
  if(dist(a,t)<(k=='ikan'?1.9:2.3)&&act){a.h=(a.h||0)+dt;if(!a.bot)a.hold=a.h*2/need;if(a.h>=need){a.h=0;a.hold=0;if(k=='semut'){a.carry='sampah';this.emit('grab','sampah')}else{q.done[k]++;this.emit('qtask',k)}}}else{a.h=Math.max(0,(a.h||0)-dt);if(!a.bot)a.hold=a.h*2/need}}
 qBot(b,dt){const q=this.q,boost=this.p.branch=='pemandu'?1.4:1;if(q.phase==1&&q.done[b.kind]<4){const t=b.kind=='semut'&&b.carry?P.bin:QT[b.kind][q.done[b.kind]];this.pilot(b,t,dt,.5*boost,1.2);this.qWork(b,1,dt,8/boost)}else this.pilot(b,this.qGather(b.kind),dt,1,2)}
 quest(dt,i){const q=this.q,p=this.p;q.t+=dt;q.T+=dt;
  if(q.phase==0){if(dist(p,this.qGather(p.kind))<8&&q.t>3){q.phase=1;q.t=0;this.emit('quest',1)}return}
  if(q.phase==1){q.water=Math.min(1,q.water+dt/150);if(q.water>=1){q.water=.55;q.over++;this.emit('flood')}this.qWork(p,i.act,dt,2.2);if(KINDS.every(k=>q.done[k]>=4)){q.phase=2;q.t=0;q.pulse=0;this.emit('quest',2)}return}
  if(q.phase==2){q.pulse=(q.pulse+dt/1.5)%1;q.lock=Math.max(0,(q.lock||0)-dt);q.pull+=dt*.025;if(i.tap&&q.lock<=0){q.lock=.45;const good=q.pulse>.6&&q.pulse<.95;q.pull+=good?.17:.05;this.emit(good?'pullG':'pullB')}if(q.pull>=1)this.finish()}}
 finish(){const q=this.q,p=this.p;const s=this.sec,ok=s.id=='mulus'?q.hurt==0:s.prog>=s.n;const stars=1+(q.over==0?1:0)+(q.hurt<=1?1:0);const coin=25+stars*5+(ok?20:0);p.coins+=coin;p.questDone=1;p.stage=3;this.q=null;this.newContract();this.xp(150);
  this.emit('win',{stars,coin,ok,secret:s,time:q.T,bots:this.bots.map(b=>({n:b.name,k:b.kind,s:SECRETS[Math.floor(this.r()*3)],ok:this.r()<.5}))});this.sec={...SECRETS[Math.floor(this.r()*3)],prog:0}}
}
export const BITE=[[-29.5,5.9,-22.5],[-21.6,6.5,-24.1],[-33.9,7.1,-24.8]];

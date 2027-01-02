// Mesin aturan murni: tanpa DOM, tanpa grafis. Jalan di browser, Node, dan nantinya di server Colyseus.
import {SOLIDS,SWIM,isPit,onBridge,ZONES,LINKS,P,SPEC,CHAIN,FOOD,SECRETS,QT,KINDS,WORLD,TRADERS,FOG,phy} from './data.js?v=5';import {bedH} from './tubuh.js?v=5';import {Malam} from './malam.js?v=5';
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
  this.p=this.actor(kind,SPEC[kind].start);Object.assign(this.p,{hp:3,level:1,xp:0,stage:0,step:0,prog:0,branch:null,inv:{},coins:0,hat:null,inv0:0,skillT:0,cd:0,hold:0,carry:null,safe:0,aware:0,tele:null,hazT:5,faints:0,skills:0,hurts:0,questDone:0,fogN:0,br:1,cer:0,gigitSari:0},save);
  this.sec={...SECRETS[Math.floor(this.r()*3)],prog:0};
  if(save.stage>0||save.step>0){const c=kind=='ikan'?[10,-3,22]:kind=='semut'?(save.step<2?SPEC.semut.start:save.step<4?[-33,0,58.4]:[8.6,0,28.8]):[6,kind=='nyamuk'?2:4,31];[this.p.x,this.p.y,this.p.z]=c}
  this.food={};for(const k in FOOD)this.food[k]=FOOD[k].map((q,i)=>({i,x:q[0],y:q[1],z:q[2],bx:q[0],by:q[1],bz:q[2],on:1,rt:0}));
  this.coins=[];for(let i=0;i<14;i++)this.coins.push(this.coinAt());
  this.bots=KINDS.filter(k=>k!=kind).map((k,i)=>{const b=this.actor(k,k=='ikan'?[8,-3,22]:k=='semut'?[9.8,0,28.6]:[7+i*2,2,30]);b.stage=2;b.level=6;b.name={nyamuk:'Kwame',semut:'Hana',ikan:'Diego',capung:'Ayu'}[k];b.bot=1;b.tg=null;b.w=0;b.say=null;return b});
  this.st=null;if(kind=='nyamuk'&&(this.p.cer||0)<5)this.st=new Malam(this,this.p.cer||0,this.p.gigitSari||0);
  this.lele={x:-20,y:-3.6,z:22,dir:1,cool:0};this.q=null;this.score=0}
 actor(kind,p){return{kind,x:p[0],y:p[1],z:p[2],vx:0,vy:0,vz:0,yaw:0,stage:0,climb:0,moving:0}}
 coinAt(){const r=this.r;const k=this.p.kind;if(k=='ikan'){const s=SWIM[1+Math.floor(r()*3)];return{x:s.x0+1+r()*(s.x1-s.x0-2),y:-4.6+r()*2.6,z:s.z0+.6+r()*(s.z1-s.z0-1.2),on:1}}
  for(let i=0;i<60;i++){const an=k=='semut',ga=an&&(this.p.step>=2||this.p.questDone),x=an?(ga?-38+r()*9:12.2+r()*11):-50+r()*100,z=an?(ga?54+r()*9:-15+r()*5.8):12+r()*64;if(an&&!ga){if(SOLIDS.some(s=>s.y0>=9&&s.y0<12&&x>s.x0-.2&&x<s.x1+.2&&z>s.z0-.2&&z<s.z1+.2))continue;return{x,y:9.14,z,on:1}}if(isPit(x,z)||SOLIDS.some(s=>x>s.x0-1&&x<s.x1+1&&z>s.z0-1&&z<s.z1+1))continue;return{x,y:an?.14:1.5+r()*5,z,on:1}}return{x:-4,y:.5,z:32,on:1}}
 emit(t,d){this.ev.push({t,d})}
 mission(){return this.st?null: CHAIN[this.p.kind][this.p.step]||null}
 // ---- gerak ----
 move(a,ix,iy,iz,dt,mul=1){const m=modeOf(a),F=phy(a),sp=F.sp*mul*(a.branch=='cepat'?1.2:1);const k=1-Math.exp(-dt*(m=='w'?12:6));
  a.vx+=(ix*sp-a.vx)*k;a.vz+=(iz*sp-a.vz)*k;a.vy+=(iy*sp*.75-a.vy)*k;let nx=a.x+a.vx*dt,nz=a.z+a.vz*dt,ny=a.y+a.vy*dt;a.climb=0;
  a.moving=H(a.vx,a.vz);if(a.moving>F.sp*.05){const ty=Math.atan2(a.vx,a.vz);let d=ty-a.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));a.yaw+=d*Math.min(1,dt*9)}
  if(m=='s'){const reg=(a.kind=='nyamuk')?[SWIM[0]]:a.kind=='capung'?[SWIM[3]]:SWIM.slice(1);const inn=(x,z)=>reg.find(r=>x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1);
   if(!inn(nx,nz)){if(inn(nx,a.z)){nz=a.z;a.vz=0}else if(inn(a.x,nz)){nx=a.x;a.vx=0}else{nx=a.x;nz=a.z;if(!inn(nx,nz)){const r=reg[0];nx=cl(nx,r.x0,r.x1);nz=cl(nz,r.z0,r.z1)}}}
   const r=inn(nx,nz)||reg[0];a.x=nx;a.z=nz;a.y=cl(ny,this.st&&a===this.p?.3:r.y0,this.st&&a===this.p?Math.min(r.y1,this.st.top):r.y1);return}
  nx=cl(nx,WORLD.x0+1,WORLD.x1-1);nz=cl(nz,WORLD.z0+.5,WORLD.z1-1.6);const R=F.R,hh=R*2;
  const hit=(x,y,z)=>{for(const s of SOLIDS)if(y<s.y1-.004&&y+hh>s.y0&&x>s.x0-R&&x<s.x1+R&&z>s.z0-R&&z<s.z1+R&&(!s.r||H(x-s.cx,z-s.cz)<s.r+R))return s;return null};
  if(m=='w'){const pit=(x,z)=>isPit(x,z)&&!onBridge(x,z);
   if(pit(nx,nz)){if(!pit(nx,a.z)){nz=a.z;a.vz=0}else if(!pit(a.x,nz)){nx=a.x;a.vx=0}else{nx=a.x;nz=a.z}}
   const s=hit(nx,a.y,nz);if(s){const want=H(ix,iz);if(!s.wall&&!s.nc&&want>.15){a.y=Math.min(s.y1,a.y+dt*F.sp*.85*want);a.climb=1;if(a.y<s.y1-.004){nx=a.x;nz=a.z}}else if(!hit(nx,a.y,a.z)){nz=a.z}else if(!hit(a.x,a.y,nz)){nx=a.x}else if(s.r){const d=H(a.x-s.cx,a.z-s.cz)||1,tx=-(a.z-s.cz)/d,tz=(a.x-s.cx)/d,v=(a.vx*tx+a.vz*tz)*dt;nx=a.x+tx*v;nz=a.z+tz*v;const e=H(nx-s.cx,nz-s.cz)||1,k=Math.max(1,(s.r+R+.002)/e);nx=s.cx+(nx-s.cx)*k;nz=s.cz+(nz-s.cz)*k}else{nx=a.x;nz=a.z}}
   let g=onBridge(nx,nz)?.5:0;for(const q of SOLIDS)if(!q.wall&&!q.nc&&a.y>=q.y1-.006&&nx>q.x0-R&&nx<q.x1+R&&nz>q.z0-R&&nz<q.z1+R&&(!q.r||H(nx-q.cx,nz-q.cz)<q.r+R))g=Math.max(g,q.y1);
   if(!a.climb){if(a.y>g+.004){a.y=Math.max(g,a.y-dt*Math.max(1.6,F.sp*1.3));a.climb=-1}else a.y=g}a.x=nx;a.z=nz;return}
  const inH=nz<11&&nx>-41&&nx<25,fl=Math.max(isPit(nx,nz)&&!onBridge(nx,nz)?-.97+R*2:onBridge(nx,nz)?.5+R:R,bedH(nx,nz,this.isi)+R*.6);ny=Math.min(Math.max(ny,fl),inH?23.4:34);
  if(hit(nx,ny,nz)){if(!hit(nx,a.y,nz))ny=a.y;else if(!hit(nx,ny,a.z)){nz=a.z;a.vz=0}else if(!hit(a.x,ny,nz)){nx=a.x;a.vx=0}else{const s=hit(nx,ny,nz);if(s.r){const d=H(nx-s.cx,nz-s.cz)||1;nx=s.cx+(nx-s.cx)/d*(s.r+R+.003);nz=s.cz+(nz-s.cz)/d*(s.r+R+.003);if(hit(nx,ny,nz)){nx=a.x;nz=a.z}}else{nx=a.x;nz=a.z;if(hit(nx,ny,nz))ny=a.y}}}
  a.x=nx;a.y=ny;a.z=nz}
 // kendali otomatis
 pilot(a,t,dt,mul=1,stop=.5){const F=phy(a);stop*=F.pick;const m=modeOf(a),g=guide(a,t),via=g!==t;let dx=g[0]-a.x,dz=g[2]-a.z;const hd=H(dx,dz);let ty=g[1];
  if(m=='f'&&!via&&hd>7)ty=Math.max(t[1],a.z<10.5?12:11);if(a.esc>0){a.esc-=dt;const c=dx;dx=-dz*a.es;dz=c*a.es;if(m=='f')ty=Math.min(21,a.y+4)}
  const n=H(dx,dz)||1,d=dist(a,t);if(d<stop){this.move(a,0,0,0,dt);return 1}
  const hs=hd>stop*.3?Math.min(1,hd/(F.sp*.22)+.06):0;this.move(a,dx/n*hs,m=='w'?0:cl((ty-a.y)*4/F.sp,-1,1),dz/n*hs,dt,mul);
  a.stk=(a.stk||0)+dt;if(a.stk>.9){if(H(a.x-(a.lx??1e9),a.y-(a.ly??0),a.z-(a.lz??0))<F.sp*.12&&d>Math.max(stop,F.sp*.35)){a.esc=.7;a.es=this.r()<.5?1:-1}a.lx=a.x;a.ly=a.y;a.lz=a.z;a.stk=0}return 0}
 // ---- tujuan sekarang ----
 target(){const p=this.p,m=this.mission();const near=(L)=>{let b=null,bd=1e9;for(const f of L)if(f.on){const d=H(f.x-p.x,f.y-p.y,f.z-p.z);if(d<bd){bd=d;b=f}}return b&&[b.x,b.y,b.z]};
  if(this.st&&!this.q)return this.st.target();if(this.q)return this.q.id=='fog'?this.fTarget():this.qTarget();if(!m)return p.questDone&&this.contract?near(this.food[this.contract.k]):P.grate.map((v,i)=>p.kind=='ikan'?v:[50,p.kind=='semut'?0:4,16.5][i]);
  if(m.t=='collect'||m.t=='hunt')return near(this.food[m.k]);if(m.t=='deliver')return p.carry?m.to:near(this.food[m.k]);if(m.t=='goto')return m.to;if(m.t=='rings')return m.pts[p.prog];
  if(m.t=='bite')return BITE[p.prog%3];if(m.t=='trade')return this.mk();return null}
 mk(){const M=P.market;return this.p.kind=='ikan'?[M[0],-1.5,25]:this.p.kind=='semut'?[M[0],0,M[2]+.3]:[M[0],.7,M[2]+.2]}
 xp(n){const p=this.p;p.xp+=n;while(p.xp>=100){p.xp-=100;p.level++;this.emit('level',p.level);if(p.level==4&&!p.branch)this.emit('branch')}}
 give(k,n=1){this.p.inv[k]=(this.p.inv[k]||0)+n}
 done(){const p=this.p,m=this.mission();p.prog=0;p.step++;p.coins+=8;this.emit('mission',m);if(m.evo&&p.stage<m.evo){p.stage=m.evo;p.hp=3;p.carry=null;
   if(m.evo==1&&p.kind=='nyamuk'){p.x=17;p.y=10.2;p.z=-28}if(m.evo==1&&p.kind=='capung'){p.x=29;p.y=1.2;p.z=52}this.emit('evolve',p.stage)}this.xp(88)}
 tick(n=1){const p=this.p,m=this.mission();p.prog+=n;this.emit('prog',p.prog);if(p.prog>=m.n)this.done()}
 hurt(src){const p=this.p;if(this.st&&!this.q)return this.st.hurt(src);if(p.safe>0)return;p.hp--;p.hurts++;p.safe=2.5;p.carry=null;p.hold=0;this.emit('hurt',src);if(this.q)this.q.hurt++;
  if(p.hp<=0){p.faints++;p.hp=3;p.safe=4;const m=modeOf(p);const c=this.q?.id=='fog'?FOG[p.kind].home:m=='s'?(p.kind=='nyamuk'?SPEC.nyamuk.start:p.kind=='capung'?SPEC.capung.start:this.q?[40,-3,22]:[-52,-3,22]):m=='w'?(this.q?[49.8,0,16]:p.z<10.5?SPEC.semut.start:p.x<-20?[-33.4,0,58.6]:[8.8,0,28.8]):this.q?[44,6,15]:p.z<10.5?[6,8,-1]:[6,4,31];[p.x,p.y,p.z]=c;p.vx=p.vy=p.vz=0;this.emit('faint')}}
 skill(){const p=this.p;if(p.cd>0)return 0;p.cd=5;p.skillT=p.kind=='nyamuk'?4:p.kind=='semut'?4:.55;p.skills++;if(this.sec.id=='jahil')this.sec.prog++;
  if(p.kind=='ikan'||p.kind=='capung'){const s=p.kind=='ikan'?15:28;p.vx=Math.sin(p.yaw)*s;p.vz=Math.cos(p.yaw)*s}this.emit('skill',p.kind);return 1}
 trade(i){const p=this.p,o=TRADERS[i];if((p.inv[o.want]||0)<o.wn)return 0;p.inv[o.want]-=o.wn;this.give(o.give,o.gn);this.emit('trade',o);const m=this.mission();if(m&&m.t=='trade')this.done();return 1}
 nearMarket(){return!this.st&&!this.p.ride&&dist(this.p,this.mk())<{ikan:3.4,semut:1.5,nyamuk:2.6,capung:3.4}[this.p.kind]}
 get isi(){const D=this.st&&this.st.D;return!(D&&D.st!='tidur')}
 canFog(){return!this.st&&!this.q&&!!this.p.questDone}
 canQuest(){return!this.st&&!this.q&&this.p.step>=CHAIN[this.p.kind].length&&!this.p.questDone}
 // ---- langkah utama ----
 step(dt,i){const p=this.p;this.t+=dt;p.cd=Math.max(0,p.cd-dt);p.skillT=Math.max(0,p.skillT-dt);p.safe=Math.max(0,p.safe-dt);if(this.st&&!this.q)return this.st.step(dt,i);
  if(i.skill)this.skill();let mul=p.skillT>0?(p.kind=='semut'?2:p.kind=='nyamuk'?1:2.2):1;if(p.carry&&p.kind=='semut')mul*=.82;
  if(p.ride)return this.rideStep(dt);{const tg=this.target();if(tg&&!i.pilot){const d=dist(p,tg),g=phy(p).pick*5;if(d<g&&modeOf(p)!='w')mul*=.34+.66*d/g}}
  if(i.pilot)this.pilot(p,i.pilot,dt,mul*(i.sp||1),i.stop??.5);else this.move(p,i.mx||0,i.my||0,i.mz||0,dt,mul);
  for(const k in this.food)for(const f of this.food[k]){if(!f.on){f.rt-=dt;if(f.rt<=0)f.on=1}else if(k=='agas'||k=='jentik'||k=='jentik2'||k=='mikroba'){const s=k=='agas'?1.6:k=='jentik'?.6:.25;f.x=f.bx+Math.sin(this.t*.7+f.i*2)*s;f.y=f.by+Math.sin(this.t*1.1+f.i)*s*.3;f.z=f.bz+Math.cos(this.t*.6+f.i*3)*s*.5}}
  this.pick();this.mis(dt,i);this.hazard(dt);this.botStep(dt);if(this.q)this.quest(dt,i);
  for(const c of this.coins)if(c.on&&H(c.x-p.x,c.y-p.y,c.z-p.z)<phy(p).pick*1.3+.1){c.on=0;p.coins+=2;if(this.sec.id=='koin')this.sec.prog++;this.emit('coin');Object.assign(c,this.coinAt())}}
 pick(){const p=this.p,m=this.mission(),R=phy(p).pick*(p.kind=='capung'&&p.skillT>0?2:1);const want=this.q?null:m?m.k:this.contract?.k;
  for(const k in this.food){const own=SPEC[p.kind].item;if(k!=want&&k!=own&&!(k=='embun'&&modeOf(p)=='f')&&k!='logam')continue;if(k=='remah'&&k!=want)continue;
   for(const f of this.food[k]){if(!f.on||H(f.x-p.x,f.y-p.y,f.z-p.z)>R)continue;
    if(m&&m.t=='hunt'&&k==want&&p.skillT<=0&&H(f.x-p.x,f.y-p.y,f.z-p.z)>.5)continue;
    if(m&&m.t=='deliver'&&k==want){if(!p.carry){p.carry=k;f.on=0;f.rt=12;this.emit('grab',k)}continue}
    f.on=0;f.rt=14;if(['embun','gula','lumut','serbuk','logam'].includes(k))this.give(k);this.xp(3);this.emit('eat',k);
    if(!this.q&&m&&m.t!='trade'&&k==m.k)this.tick();else if(this.contract&&k==this.contract.k){this.contract.p++;if(this.contract.p>=this.contract.n){p.coins+=15;this.xp(40);this.emit('contract');this.newContract()}}}}}
 newContract(){const k=SPEC[this.p.kind].item;this.contract={k,n:5+Math.floor(this.r()*4),p:0}}
 mis(dt,i){const p=this.p,m=this.mission();if(!m||this.q){p.aware=Math.max(0,p.aware-dt);return}
  if(m.t=='goto'&&dist(p,m.to)<phy(p).go)return this.done();if(m.t=='rings'&&dist(p,m.pts[p.prog])<(p.kind=='ikan'?1.3:2.4)){this.tick();return}
  if(m.t=='deliver'&&p.carry&&dist(p,m.to)<phy(p).go){p.carry=null;this.give('gula');this.emit('drop');this.tick();return}
  if(m.t=='bite'){const b=BITE[p.prog%3];if(dist(p,b)<.34&&i.act){p.hold+=dt;p.aware+=dt*(p.skillT>0?.16:.36)*(p.branch=='senyap'?.7:1);if(p.aware>=1){p.aware=.2;this.hurt('tepuk');return}if(p.hold>=2){p.hold=0;p.aware=0;this.emit('bite');this.tick()}}else{p.hold=Math.max(0,p.hold-dt*.5);p.aware=Math.max(0,p.aware-dt*.35)}}}
 // ancaman dengan bayangan peringatan
 hazKind(){const p=this.p,m=modeOf(p),z=zoneOf(p.x,p.z,m);if(p.kind=='nyamuk'&&p.stage==0)return'gayung';if(z=='dapur'&&m=='w')return p.y<1?'sandal':p.y<9.3?'jari':null;if(p.kind=='capung'&&p.stage==0)return'lidah';if(this.q&&this.q.phase==1&&p.kind=='nyamuk'&&dist(p,[50,16,12])<4)return'tepuk';if(z=='taman'&&m=='w')return'sandal';if(z=='taman'&&m=='f'&&p.y<12&&p.x>12&&p.x<46&&p.z>40&&p.z<66)return'lidah';return null}
 hazard(dt){const p=this.p;if(this.q?.id=='fog'){p.tele=null;return}if(p.kind=='ikan')this.cat(dt);if(p.tele){const h=p.tele;h.t-=dt;if(h.t<=0){p.tele=null;this.emit('strike',h);if(H(h.x-p.x,h.z-p.z)<h.r&&Math.abs(h.y-p.y)<h.r*1.6)this.hurt(h.k)}return}
  const k=this.hazKind();if(!k)return;p.hazT-=dt*(p.branch=='senyap'?.6:1);if(p.hazT<=0){p.hazT=4+this.r()*4;const T=k=='gayung'||p.kind=='semut'?1.7:1.3;p.tele={k,...this.aim(),t:T,T,r:{gayung:.85,sandal:1.15,jari:.42,tepuk:.9,lidah:.5}[k]};this.emit('warn',p.tele)}}
 aim(){const p=this.p,l=.2+this.r()*1.05;return{x:p.x+p.vx*l,y:p.y,z:p.z+p.vz*l}}
 cat(dt){const l=this.lele,p=this.p;l.cool=Math.max(0,l.cool-dt);if(this.q)return;const near=p.z<25.3&&H(l.x-p.x,l.z-p.z)<9&&l.cool<=0&&p.safe<=0;l.ch=near;const sp=near?4.5:2.6;const tx=near?p.x:l.x+l.dir*5,tz=near?p.z:22,ty=near?p.y:-3.6;const d=H(tx-l.x,tz-l.z)||1;
  l.x=cl(l.x+(tx-l.x)/d*sp*dt,-46,14);l.z=cl(l.z+(tz-l.z)/d*sp*dt,19.8,24.2);l.y+=cl(ty-l.y,-1,1)*dt*2;l.yaw=Math.atan2(tx-l.x,tz-l.z);if(l.x>=14)l.dir=-1;if(l.x<=-46)l.dir=1;
  if(H(l.x-p.x,l.y-p.y,l.z-p.z)<1.15){this.hurt('lele');l.cool=5}}
 botStep(dt){for(const b of this.bots){if(b.trap){b.vx=b.vy=b.vz=0;b.moving=0;continue}if(this.q&&this.q.id!='fog'){this.qBot(b,dt);continue}b.w-=dt;if(!b.tg||b.w<=0){b.w=5+this.r()*6;const m=modeOf(b);b.tg=m=='s'?[-10+this.r()*36,-2-this.r()*3,20+this.r()*4]:m=='w'?[7+this.r()*5,0,28+this.r()*2.4]:b.kind=='nyamuk'?[4+this.r()*10,.6+this.r()*2.5,28+this.r()*7]:[-20+this.r()*40,3+this.r()*7,30+this.r()*34]}this.pilot(b,b.tg,dt,.5,1)}}
 // ---- quest gabungan: Got Mampet ----
 startQuest(){const q=this.q={id:'got',phase:0,t:0,water:0,hurt:0,over:0,done:{},pull:0,pulse:0,near:{},T:0};for(const k of KINDS)q.done[k]=0;this.p.hurts=0;this.p.carry=null;this.p.hold=0;if(this.sec.id=='koin')this.sec.prog=0;if(this.sec.id=='jahil')this.sec.prog=0;
  this.bots.forEach((b,i)=>{b.h=0;b.carry=null;b.trap=0;const g=this.qGather(b.kind);b.x=g[0]-(b.kind=='semut'?.5:3+i);b.y=g[1];b.z=g[2];b.vx=b.vy=b.vz=0});if(modeOf(this.p)!='s'&&this.p.kind!='capung')this.ride(this.qGather(this.p.kind));this.emit('quest',0)}
 qGather(k){return k=='ikan'?[47,-3,22]:k=='semut'?[50,0,16.3]:k=='capung'?[47,5,20]:[48.6,13,15]}
 qTarget(){const q=this.q,p=this.p;if(q.phase!=1)return this.qGather(p.kind);if(q.done[p.kind]>=4)return null;if(p.kind=='semut'&&p.carry)return P.bin;return QT[p.kind][q.done[p.kind]]}
 qWork(a,act,dt,need){const q=this.q,k=a.kind,t=QT[k][q.done[k]];if(!t)return;if(k=='semut'&&a.carry){if(dist(a,P.bin)<.5){a.carry=null;q.done[k]++;this.emit('qtask',k)}return}
  if(dist(a,t)<({semut:.34,ikan:.9,capung:1.3,nyamuk:.75}[k])&&act){a.h=(a.h||0)+dt;if(!a.bot)a.hold=a.h*2/need;if(a.h>=need){a.h=0;a.hold=0;if(k=='semut'){a.carry='sampah';this.emit('grab','sampah')}else{q.done[k]++;this.emit('qtask',k)}}}else{a.h=Math.max(0,(a.h||0)-dt);if(!a.bot)a.hold=a.h*2/need}}
 qBot(b,dt){const q=this.q,boost=this.p.branch=='pemandu'?1.4:1;if(q.phase==1&&q.done[b.kind]<4){const t=b.kind=='semut'&&b.carry?P.bin:QT[b.kind][q.done[b.kind]];this.pilot(b,t,dt,.5*boost,.6);this.qWork(b,1,dt,8/boost)}else this.pilot(b,this.qGather(b.kind),dt,.7,2)}
 quest(dt,i){if(this.q.id=='fog')return this.fQuest(dt,i);const q=this.q,p=this.p;q.t+=dt;q.T+=dt;
  if(q.phase==0){if(!p.ride&&dist(p,this.qGather(p.kind))<(p.kind=='semut'?1.5:6)&&q.t>2){q.phase=1;q.t=0;this.emit('quest',1)}return}
  if(q.phase==1){q.water=Math.min(1,q.water+dt/150);if(q.water>=1){q.water=.55;q.over++;this.emit('flood')}this.qWork(p,i.act,dt,2.2);if(KINDS.every(k=>q.done[k]>=4)){q.phase=2;q.t=0;q.pulse=0;this.emit('quest',2)}return}
  if(q.phase==2){q.pulse=(q.pulse+dt/1.5)%1;q.lock=Math.max(0,(q.lock||0)-dt);q.pull+=dt*.025;if(i.tap&&q.lock<=0){q.lock=.45;const good=q.pulse>.6&&q.pulse<.95;q.pull+=good?.17:.05;this.emit(good?'pullG':'pullB')}if(q.pull>=1)this.finish()}}
 finish(){const q=this.q,p=this.p;const s=this.sec,ok=s.id=='mulus'?q.hurt==0:s.prog>=s.n;const stars=1+(q.over==0?1:0)+(q.hurt<=1?1:0);const coin=25+stars*5+(ok?20:0);p.coins+=coin;p.questDone=1;p.stage=3;this.q=null;this.newContract();this.xp(150);
  this.emit('win',{stars,coin,ok,secret:s,time:q.T,bots:this.bots.map(b=>({n:b.name,k:b.kind,s:SECRETS[Math.floor(this.r()*3)],ok:this.r()<.5}))});this.sec={...SECRETS[Math.floor(this.r()*3)],prog:0}}
 // ---- tumpangan Kak Pipit: hewan kecil tidak perlu berjalan berjam-jam ----
 canRide(){if(this.st)return false;const p=this.p,t=this.target();if(!t||p.ride||modeOf(p)=='s'||p.kind=='capung'||this.q?.id=='fog'||p.carry)return false;return H(t[0]-p.x,t[2]-p.z)>(p.kind=='semut'?11:30)}
 ride(t){const p=this.p,pt=[[p.x,p.y,p.z]],za=zoneOf(p.x,p.z,'f'),zb=zoneOf(t[0],t[2],'f'),door={dapur:[[7,12,2],[7,12,16]],kamar:[[-26,13.5,4],[-26,13.5,16]],mandi:[[6,12,-22],[6,12,-10],[7,12,2],[7,12,16]]};const out=z=>!door[z];
  if(door[za])pt.push(...door[za]);if(out(za)||za!=zb){const a=pt.at(-1),e=door[zb]?door[zb].at(-1):t,d=H(a[0]-e[0],a[2]-e[2]);if(d>8)pt.push([a[0]+(e[0]-a[0])*.35,Math.min(30,8+d*.22),a[2]+(e[2]-a[2])*.35],[a[0]+(e[0]-a[0])*.7,Math.min(24,7+d*.16),a[2]+(e[2]-a[2])*.7])}
  if(door[zb]&&za!=zb)pt.push(...[...door[zb]].reverse());const s=p.kind=='semut'?.35:.8;pt.push([t[0]+s*.6,p.kind=='semut'?t[1]:t[1]+.3,t[2]+(p.kind=='semut'&&t[1]>8.9?.7:-s)]);let L=0;const c=[0];for(let i=1;i<pt.length;i++)c.push(L+=H(pt[i][0]-pt[i-1][0],pt[i][1]-pt[i-1][1],pt[i][2]-pt[i-1][2]));p.ride={pt,c,L,t:0,T:Math.max(2.4,Math.min(6.5,L/17)),yaw:p.yaw};p.tele=null;p.vx=p.vy=p.vz=0;this.emit('ride')}
 rideStep(dt){const p=this.p,r=p.ride;r.t+=dt;const at=u=>{const k=u*u*(3-2*u)*r.L;let i=1;while(i<r.c.length-1&&r.c[i]<k)i++;const f=cl((k-r.c[i-1])/((r.c[i]-r.c[i-1])||1),0,1),n=r.pt,q=j=>n[cl(j,0,n.length-1)],a=q(i-2),b=q(i-1),c=q(i),d=q(i+1);return[0,1,2].map(m=>.5*(2*b[m]+(c[m]-a[m])*f+(2*a[m]-5*b[m]+4*c[m]-d[m])*f*f+(3*b[m]-a[m]-3*c[m]+d[m])*f*f*f))};const u=Math.min(1,r.t/r.T),a=at(u),b=at(Math.min(1,u+.01));p.x=a[0];p.y=Math.max(0,a[1]);p.z=a[2];if(H(b[0]-a[0],b[2]-a[2])>.001){const ty=Math.atan2(b[0]-a[0],b[2]-a[2]);p.yaw+=Math.atan2(Math.sin(ty-p.yaw),Math.cos(ty-p.yaw))*Math.min(1,dt*5)}p.safe=Math.max(p.safe,.1);this.botStep(dt);if(this.q){this.q.t+=dt;this.q.T+=dt}if(u>=1){const e=r.pt.at(-1);[p.x,p.y,p.z]=e;p.ride=null;this.emit('land')}}
 // ---- quest gabungan: Malam Fogging ----
 startFog(){const p=this.p,F=FOG[p.kind],N=p.fogN||0;const pool=F.kids.map((k,i)=>({i,x:k[0],y:k[1],z:k[2],hx:k[0],hy:k[1],hz:k[2],st:0,c:0}));pool.splice(Math.floor(this.r()*pool.length),1);
  this.q={id:'fog',phase:1,N,t:0,T:0,hurt:0,kids:pool,fx:999,cy:N?5:9,sweep:0,warn:0,waves:0,done:{},push:.35,heat:0,stun:0,tail:[],saved:0,lost:0,friend:0,ft:20,acc:{}};for(const k of KINDS)this.q.done[k]=0;
  Object.assign(p,{carry:null,hold:0,hp:3,br:1,tele:null});p.ride=null;[p.x,p.y,p.z]=F.home;if(this.sec.id!='mulus')this.sec.prog=0;this.emit('fog',1)}
 get fMax(){return this.p.branch=='pemandu'?3:2}
 safeAt(x,y,z){const F=FOG[this.p.kind];return[F.home,...F.safe].some(s=>H(x-s[0],(y-s[1])*.8,z-s[2])<F.r*1.06)}
 fTarget(){const p=this.p,q=this.q,F=FOG[p.kind];if(q.phase!=1)return null;const nr=L=>{let b=null,d=1e9;for(const k of L){const v=H(k[0]-p.x,k[1]-p.y,k[2]-p.z);if(v<d){d=v;b=k}}return b};
  const S=nr([F.home,...F.safe]),ds=dist(p,S);const eta=q.sweep?(q.fx-17-p.x)/q.sp:q.warn>0?q.warn+(62-17-p.x)/q.sp:99;if(eta>-34/Math.max(1,q.sp||1)&&eta<ds/(phy(p).sp*.75)+1.4)return S;
  const tail=q.kids.filter(k=>k.st==1).length,free=q.kids.filter(k=>k.st==0);if(q.friend==1&&tail<2)return[q.tp.x,q.tp.y,q.tp.z];if(tail>=this.fMax||(!free.length&&tail))return F.home;if(free.length)return nr(free.map(k=>[k.x,k.y,k.z]));if(q.friend==1)return[q.tp.x,q.tp.y,q.tp.z];return F.home}
 fQuest(dt,i){const q=this.q,p=this.p,F=FOG[p.kind];q.t+=dt;q.T+=dt;
  if(q.phase==1){ // gelombang asap
   if(q.sweep){q.fx-=q.sp*dt;if(q.fx<-78){q.sweep=0;q.fx=999;q.cy=Math.max(3.5,8-q.N)}else for(const k of q.kids)if(k.st==0&&!k.hit&&Math.abs(k.x-q.fx)<17){k.hit=1;k.c++;if(k.c>=(q.N?3:4)){k.st=3;q.lost++;this.emit('lost',k)}}}
   else if(q.warn>0){q.warn-=dt;if(q.warn<=0){q.sweep=1;q.waves++;q.sp=11+Math.min(5,q.N)*1.2;q.fx=62;q.kids.forEach(k=>k.hit=0);this.emit('wave')}}
   else{q.cy-=dt;if(q.cy<=0){q.warn=Math.max(2,3.2-q.N*.25);this.emit('fogwarn')}}
   const inn=q.sweep&&Math.abs(p.x-q.fx)<17,ok=this.safeAt(p.x,p.y,p.z);q.in=inn?(ok?.25:1):0;if(inn&&!ok&&p.safe<=0){p.br-=dt*(p.branch=='senyap'?.5:.7);if(p.br<.45&&q.kids.some(k=>k.st==1)){for(const k of q.kids)if(k.st==1){k.st=0;k.x=k.hx;k.y=k.hy;k.z=k.hz}this.emit('scatter')}if(p.br<=0){p.br=.6;this.hurt('asap');for(const k of q.kids)if(k.st==1){k.st=0;k.x=k.hx;k.y=k.hy;k.z=k.hz}}}else p.br=Math.min(1,p.br+dt*.5);
   // anak-anak mengekor
   q.tail.unshift([p.x,p.y,p.z]);if(q.tail.length>150)q.tail.pop();let n=q.kids.filter(k=>k.st==1).length,j=0;for(const k of q.kids){if(k.st==0&&n<this.fMax&&H(k.x-p.x,k.y-p.y,k.z-p.z)<phy(p).pick*1.5){k.st=1;n++;this.emit('kid',n)}if(k.st==1){const t=q.tail[Math.min(q.tail.length-1,9+9*j++)],f=Math.min(1,dt*9);k.x+=(t[0]-k.x)*f;k.y+=(t[1]-k.y)*f;k.z+=(t[2]-k.z)*f}}
   if(n&&dist(p,F.home)<F.r){for(const k of q.kids)if(k.st==1){k.st=2;q.saved++;this.xp(8);p.coins+=2}q.done[p.kind]=q.saved;this.emit('saved',q.saved)}
   // teman terjebak
   q.ft-=dt;if(!q.friend&&q.ft<=0&&!q.sweep&&q.warn<=0){const b=this.bots[Math.floor(this.r()*3)],s=F.kids[Math.floor(this.r()*F.kids.length)];q.friend=1;q.tb=b;b.trap=1;b.x=s[0]+F.r*.3;b.y=s[1];b.z=s[2]-F.r*.2;if(p.kind=='ikan'){b.z=Math.max(19.2,Math.min(s[2]>42?62:24.8,b.z))}q.tp={x:b.x,y:b.y,z:b.z};this.emit('trap',b)}
   if(q.friend==1){if(dist(p,[q.tp.x,q.tp.y,q.tp.z])<phy(p).pick*1.6&&i.act){p.hold+=dt;if(p.hold>=2){p.hold=0;q.friend=2;q.tb.trap=0;q.tb.w=0;if(p.kind=='ikan'&&modeOf(q.tb)!='s')[q.tb.x,q.tb.y,q.tb.z]=[2,modeOf(q.tb)=='w'?0:5,31];this.xp(20);this.emit('freed',q.tb)}}else p.hold=Math.max(0,p.hold-dt)}
   for(const b of this.bots){const k=b.kind;q.acc[k]=(q.acc[k]??this.r()*4)+dt*(p.branch=='pemandu'?1.4:1)*(b.trap?0:1);if(q.acc[k]>13&&q.done[k]<6){q.acc[k]=this.r()*4;q.done[k]++}}
   if(q.saved+q.lost>=q.kids.length&&q.friend!=1&&!q.sweep&&q.warn<=0){if(!q.friend)q.friend=3;q.phase=2;q.t=0;p.br=1;q.in=0;this.emit('fog',2)}return}
  // dorong asap: tahan, tapi jangan sampai kelelahan
  q.stun=Math.max(0,q.stun-dt);const go=i.act&&q.stun<=0;q.on=go;if(go){q.heat+=dt*.34;q.push+=dt*.15;if(q.heat>=1){q.heat=1;q.stun=1.7;this.emit('tired')}}else q.heat=Math.max(0,q.heat-dt*.5);q.push=Math.max(.05,q.push-dt*(.045+Math.min(5,q.N)*.006));if(q.push>=1)this.fFinish()}
 fFinish(){const q=this.q,p=this.p,s=this.sec,ok=s.id=='mulus'?q.hurt==0:s.prog>=s.n;const stars=1+(q.saved>=5?1:0)+(q.saved>=6&&q.friend!=1&&q.hurt<=1?1:0);const coin=30+stars*8+q.N*4+(ok?20:0);p.coins+=coin;p.fogN=(p.fogN||0)+1;this.bots.forEach(b=>b.trap=0);this.q=null;p.hold=0;this.xp(150);this.emit('winFog',{stars,coin,ok,secret:s,time:q.T,saved:q.saved,N:q.N,first:p.fogN==1,friend:q.friend==2&&q.tb.name});this.sec={...SECRETS[Math.floor(this.r()*3)],prog:0}}
}
const bp=(x,z)=>[x,bedH(x,z)+.03,z];
// pipi, lengan kanan, betis kiri
export const BITE=[bp(-35.7,-26.1),bp(-28.7,-28.1),bp(-23,-24.2)];

// Cerita nyamuk "Perang Malam": lima adegan. Aturan murni, tanpa DOM dan tanpa grafis, supaya bisa jalan di server.
import {SOLIDS} from './data.js?v=5';import {guide,dist,BITE} from './sim.js?v=5';
const H=Math.hypot,cl=(v,a,b)=>v<a?a:v>b?b:v,PI=Math.PI,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const JUDUL=[null,['Air Surut','The Tub Drains'],['Perang Malam','Night War'],['Sari','Sari'],['Akibat','Consequences'],['Menebus','Making It Right']];
const SUB=[null,['Penthouse lantai 2, pukul 05.10','Second floor, 5:10 am'],['Tiga hari kemudian, pukul 01.43','Three days later, 1:43 am'],['Dapur, pukul 02.20','The kitchen, 2:20 am'],['',''],['Keesokan malamnya','The next night']];SUB[1]=['Kamar mandi, pukul 05.10','The bathroom, 5:10 am'];
export const GELAS=[-34.4,8,3.2],EMBER=[-13,0,14],BUNGA=[[-17.5,8,11.75],[-9,14.5,11.75],[-1.5,8,11.75]],SARI=[-1.4,0,-1.2],LENGAN=[.45,2.95,-.8],MEJA=[-.2,5.06,-5.2],LUBANG=[18,0,-29.4];
export const BARANG=[{id:'lampu',p:[-37.5,6.1,-17.5],x:['PRANG! Lampu tidur itu hadiah mertua.','CRASH! That lamp was from his mother-in-law.']},{id:'laptop',p:[-36.6,9,4.6],x:['KRAK! Laptop kantor. Besok ada rapat.','CRACK! His work laptop. Big meeting tomorrow.']},{id:'seni',p:[-26,14.3,-33.6],x:['Lukisan miring. Jujur, jadi lebih bagus.','The painting tilts. Honestly, an improvement.']},{id:'seni2',p:[-10.9,13,-22],x:['BRAK! Lukisan kedua juga kena.','WHAM! There goes the second painting.']},{id:'tv',p:[-10.8,11.7,5.8],x:['TV 65 inci. Cicilannya masih sembilan bulan.','The 65-inch TV. Nine payments to go.']}];
const KAMAR=[-39.7,-10.65,.05,23,-33.6,9.8],DAPUR=[-9.35,23.8,.05,23,-15.3,9.8];
// apakah garis pandang terhalang benda
export function halang(a,b){for(const s of SOLIDS){if(s.id=='atap')continue;let t0=0,t1=1,ok=1;for(const[o,d,l,h]of[[a[0],b[0]-a[0],s.x0,s.x1],[a[1],b[1]-a[1],s.y0,s.y1],[a[2],b[2]-a[2],s.z0,s.z1]]){if(Math.abs(d)<1e-6){if(o<l||o>h)ok=0}else{let p=(l-o)/d,r=(h-o)/d;if(p>r)[p,r]=[r,p];t0=Math.max(t0,p);t1=Math.min(t1,r)}}if(ok&&t0<t1&&t1<.999)return true}return false}
// titik gigit di tubuh yang berdiri: tengkuk, punggung, betis kiri, betis kanan, siku kiri
export const TITIK=[[0,13.75,-1.25],[.7,11.2,-1.72],[-1.35,3.1,-1.5],[1.35,3.1,-1.5],[2.75,9.6,-.75]];
export function titik(D,i){const[a,y,b]=TITIK[i],c=Math.cos(D.yaw),s=Math.sin(D.yaw);return[D.x+a*c+b*s,y,D.z-a*s+b*c]}
export class Malam{
 constructor(S,cer=0,gigit=0){this.S=S;this.gigit=gigit;this.lock=0;this.t=0;this.q=[];this.coins=0;this.mulai(cer+1,1)}
 get p(){return this.S.p}
 emit(t,d){this.S.emit(t,d)}
 say(w,a,b){this.emit('say',[w,[a,b]])}
 taruh(x,y,z,yaw){const p=this.p;p.x=x;p.y=y;p.z=z;p.vx=p.vy=p.vz=0;if(yaw!=null)p.yaw=yaw;p.tele=null;p.hold=0;p.aware=0;this.nempel=null;this.emit('potong',p.yaw)}
 mulai(n,ulang){const p=this.p,S=this.S;this.sc=n;this.ph='';this.t=0;this.top=7.8;this.D=null;this.ng=null;this.aim=null;this.lampu=1;this.disko=0;this.pintu=0;this.cek=0;p.hp=3;p.safe=3.2;p.carry=null;S.q=null;
  this.lock=ulang===2?1.2:2.9;this['a'+n]();this.emit('kartu',{n,x:JUDUL[n],s:n==4?(this.gigit?['Tiga hari kemudian','Three days later']:['Teras, pukul 02.40','The terrace, 2:40 am']):SUB[n],ulang:ulang===2})}
 lolos(n){const p=this.p;p.cer=this.sc;p.coins+=15;this.emit('babak',this.sc);this.S.xp(n||110)}
 gagal(k){this.emit('gagal',k);this.p.faints++;const c=this.cekp;this.mulai(this.sc,2);if(c&&this.sc==2)this.pulih(c)}
 hurt(src){const p=this.p;if(p.safe>0||this.lock>0)return;p.hp--;p.hurts++;p.safe=2.2;this.nempel=null;p.hold=0;this.emit('hurt',src);if(p.hp<=0)this.gagal(src)}
 batas(b){const p=this.p;p.x=cl(p.x,b[0],b[1]);p.y=cl(p.y,b[2],b[3]);p.z=cl(p.z,b[4],b[5])}
 gerak(dt,i,mul=1){const p=this.p,S=this.S;if(i.skill)S.skill();if(this.nempel){const n=this.nempel,k=Math.min(1,dt*14);p.x+=(n[0]-p.x)*k;p.y+=(n[1]-p.y)*k;p.z+=(n[2]-p.z)*k;p.vx=p.vy=p.vz=0;p.moving=0;return}
  const tg=this.target();if(tg&&!i.pilot&&p.stage>0){const d=dist(p,tg);if(d<2)mul*=.45+.55*d/2}
  if(i.pilot)S.pilot(p,i.pilot,dt,mul*(i.sp||1),i.stop??.3);else S.move(p,i.mx||0,i.my||0,i.mz||0,dt,mul)}
 ikut(dt,on=1){const n=this.ng,p=this.p;if(!n||!on)return;const s=Math.sin(p.yaw),c=Math.cos(p.yaw),k=p.stage?1:.8,tx=p.x-s*.5*k+c*.42*k,ty=p.y+.12+Math.sin(this.t*2.3)*.08,tz=p.z-c*.5*k-s*.42*k,f=1-Math.exp(-dt*3.2);const ox=n.x,oz=n.z;n.x+=(tx-n.x)*f;n.y+=(ty-n.y)*f;n.z+=(tz-n.z)*f;if(H(n.x-ox,n.z-oz)>.002)n.yaw=Math.atan2(n.x-ox,n.z-oz)}
 step(dt,i){const p=this.p;if(this.lock>0){this.lock-=dt;if(this.lock<=0)this.emit('main');return}this.t+=dt;this.disko=Math.max(0,this.disko-dt);this['s'+this.sc](dt,i)}
 kata(k,w,a,b){if(!this.K[k]){this.K[k]=1;this.say(w,a,b)}}
 // ===== 1. Air Surut =====
 a1(){const p=this.p,r=this.S.r;p.stage=0;this.K={};this.emit('ganti');this.level=8;this.taruh(20.6,5.5,-27.4,-2.2);this.dapat=0;this.spons=17;this.plk=Array.from({length:19},(_,i)=>{const e=i%4==0,a=r()*6.28,d=e?1.2+r()*.7:2.2+r()*2.6;return{x:cl(18+Math.cos(a)*d*1.15,13,23),z:cl(-29.4+Math.sin(a)*d*.85,-33,-25.8),f:.25+r()*.6,w:e?2:1,on:1,y:0}});
  this.sib=Array.from({length:6},(_,i)=>({x:14+r()*8,y:3+r()*3,z:-32+r()*5,f:.3+r()*.5,T:10+i*8,st:0,a:r()*6}));this.ng={x:20.2,y:5.2,z:-27,yaw:0,st:0}}
 s1(dt,i){const p=this.p,u=Math.min(1,this.t/68);this.level=8-7.1*u;this.top=this.level-.15;this.tarik=.15+1.35*u*u;
  const dx=LUBANG[0]-p.x,dz=LUBANG[2]-p.z,d=H(dx,dz)||1;this.gerak(dt,i);{const k=this.tarik/(1+d*.22)*dt;p.x=cl(p.x+dx/d*k-dz/d*k*.55,12.6,23.4);p.z=cl(p.z+dz/d*k+dx/d*k*.55,-33.4,-25.4);p.y=cl(p.y-k*.25,.5,this.top)}
  for(const s of this.plk){s.y=Math.max(.4,s.f*this.level);if(!s.on)continue;s.x+=Math.sin(this.t*.8+s.f*30)*dt*.12;if(H(s.x-p.x,s.y-p.y,s.z-p.z)<.3){s.on=0;this.dapat+=s.w;this.emit('eat','mikroba')}}
  for(const s of this.sib){if(s.st==2)continue;if(this.t>s.T){s.st=1;const a=LUBANG[0]-s.x,b=LUBANG[2]-s.z,e=H(a,b)||1,k=dt*(1+(this.t-s.T)*.9);s.x+=a/e*k-b/e*k;s.z+=b/e*k+a/e*k;s.y=Math.max(.2,s.y-dt*.9);if(e<.5){s.st=2;this.emit('hanyut')}}else{s.x+=Math.sin(this.t*.6+s.a)*dt*.25;s.z+=Math.cos(this.t*.5+s.a)*dt*.25;s.y=Math.min(s.f*this.level,s.y)}}
  this.ikut(dt);if(this.ng)this.ng.y=Math.min(this.ng.y,this.top);
  if(this.t>1)this.kata('a','Nging','Airnya turun! Mereka membuka penyumbatnya!','The water is dropping! They pulled the plug!');if(this.t>14)this.kata('b','Nging','Satu per satu mereka tersedot... Makan, cepat besar!','They are being sucked down, one by one... Eat, grow fast!');if(this.t>32)this.kata('c','Nging','Jangan dekat-dekat pusaran itu!','Stay away from that whirlpool!');
  this.spons-=dt;if(this.spons<=0&&!p.tele){this.spons=13+this.S.r()*5;p.tele={k:'gayung',...this.S.aim(),t:1.7,T:1.7,r:.85};this.emit('warn',p.tele)}
  if(p.tele){const h=p.tele;h.t-=dt;if(h.t<=0){p.tele=null;this.emit('strike',h);if(H(h.x-p.x,h.z-p.z)<h.r&&Math.abs(h.y-p.y)<1.4)this.hurt('gayung')}}
  if(this.sc!=1||this.lock>0)return;if(d<.5&&p.y<1.6){const a=this.S.r()*6.28;p.x=18+Math.cos(a)*4.4;p.z=-29.4+Math.sin(a)*3;p.y=this.top;this.hurt('pusaran');if(this.lock>0)return}
  if(this.dapat>=14&&this.ph!='naik'){this.ph='naik';p.hold=0;this.say('Nging','Kulitmu retak! Ke permukaan, SEKARANG!','Your skin is splitting! To the surface, NOW!')}
  if(this.ph=='naik'){if(p.y>this.top-.55&&i.act){p.hold+=dt*.7;if(p.hold>=2){p.hold=0;this.emit('lahir');p.stage=1;this.emit('ganti');this.lolos(100);return this.mulai(2)}}else p.hold=Math.max(0,p.hold-dt*.6)}
  if(this.t>80)this.gagal('surut')}
 // ===== Pak Darto =====
 darto(x,z,yaw,st){return this.D={x,z,yaw,st,t:0,see:0,cool:1.5,miss:0,slap:null,hot:0,lx:x,lz:z,mv:0,side:0,ss:1,wp:0,gatal:0,n:0}}
 jalan(tx,tz,sp,dt){const D=this.D,g=guide({kind:'semut',stage:1,x:D.x,y:0,z:D.z},[tx,0,tz]);let dx=g[0]-D.x,dz=g[2]-D.z;const d=H(dx,dz)||1;if(d<.25){D.mv=0;return 1}dx/=d;dz/=d;if(D.side>0){D.side-=dt;const a=dx;dx=-dz*D.ss;dz=a*D.ss}const ox=D.x,oz=D.z;D.x+=dx*sp*dt;D.z+=dz*sp*dt;this.keluar(D,1.35);const m=H(D.x-ox,D.z-oz);D.mv=m/dt;if(m<sp*dt*.35&&D.side<=0){D.macet=(D.macet||0)+dt;if(D.macet>.35){D.macet=0;D.side=.9;D.ss=this.S.r()<.5?1:-1}}else D.macet=0;return 0}
 keluar(D,R){for(const s of SOLIDS){if(s.id=='atap'||s.y0>12||s.y1<.6||s.id=='sari'||s.id=='kakisari')continue;if(D.x>s.x0-R&&D.x<s.x1+R&&D.z>s.z0-R&&D.z<s.z1+R){const a=D.x-(s.x0-R),b=s.x1+R-D.x,c=D.z-(s.z0-R),d=s.z1+R-D.z,m=Math.min(a,b,c,d);if(m==a)D.x=s.x0-R;else if(m==b)D.x=s.x1+R;else if(m==c)D.z=s.z0-R;else D.z=s.z1+R}}D.z=Math.min(D.z,16.6);if(this.sc==5){const a=D.x-EMBER[0],b=D.z-EMBER[2],d=H(a,b)||1;if(d<2.9){D.x=EMBER[0]+a/d*2.9;D.z=EMBER[2]+b/d*2.9}}}
 lihat(dt){const D=this.D,p=this.p,dx=p.x-D.x,dz=p.z-D.z,d=H(dx,p.y-14.6,dz),a=Math.abs(wrap(Math.atan2(dx,dz)-D.yaw));const ok=a<1.15&&d<34&&!this.nempel&&D.st!='capek'&&D.st!='pusing'&&!halang([D.x,14.6,D.z],[p.x,p.y,p.z]);D.ok=ok;if(ok){D.lx=p.x;D.lz=p.z;D.see=Math.min(1.25,D.see+dt*1.9*(1.15-d/40)*(p.skillT>0?.2:1)*(p.moving>1?1:.6)*(this.disko>0?.3:1)*(p.branch=='senyap'?.75:1))}else D.see=Math.max(0,D.see-dt*.4);return ok}
 hadap(x,z,dt,v=3){const D=this.D,a=wrap(Math.atan2(x-D.x,z-D.z)-D.yaw);D.yaw+=cl(a,-v*dt,v*dt)}
 denging(){const D=this.D,p=this.p;if(!D||D.st=='capek'||D.st=='pusing'||D.st=='tidur')return;D.see=Math.max(D.see,1.1);D.lx=p.x;D.lz=p.z;this.emit('denging')}
 // menempel dan mengisap; kalau dilepas tepat waktu dia menampar dirinya sendiri
 isap(dt,i,pt,laju,naik){const D=this.D,p=this.p;const near=pt&&dist(p,pt)<(this.nempel?.5:.85);
  if(D.slap){const s=D.slap;s.t-=dt;s.at=pt||s.at;if(s.t<=0){const kena=dist(p,s.at)<.75;D.slap=null;p.aware=0;this.nempel=null;if(kena)this.hurt('tepuk');else{this.darah=Math.min(100,this.darah+7);this.S.p.coins+=3;this.emit('plak',s.at);return 2}return 1}}
  if(near&&i.act&&!(D.slap&&D.slap.t<.32&&!this.nempel)){this.nempel=pt;p.hold=1.99*this.darah/100;this.darah=Math.min(100,this.darah+laju*dt);p.aware+=dt*naik*(p.skillT>0?.45:1)*(p.branch=='senyap'?.75:1);if(p.aware>=.7&&!D.slap){D.slap={t:.95,T:.95,at:pt};this.emit('gatal')}if(p.aware>1)p.aware=1;return 3}
  this.nempel=null;p.hold=0;p.aware=Math.max(0,p.aware-dt*.3);return 0}
 pukul(dt,lv){const D=this.D,p=this.p,a=this.aim;if(!a)return;a.t-=dt;if(a.t>a.T*.5){a.x+=(p.x+p.vx*a.lead-a.x)*Math.min(1,dt*9);a.y+=(p.y+p.vy*a.lead-a.y)*Math.min(1,dt*9);a.z+=(p.z+p.vz*a.lead-a.z)*Math.min(1,dt*9)}
  if(a.t<=0){this.aim=null;D.ayun=.35;D.cool=.95;this.emit('tebas',a);const kena=dist(p,[a.x,a.y,a.z])<a.r;this.pukulan&&this.pukulan(a);if(this.lock>0)return;if(kena&&p.safe<=0){D.miss=0;this.hurt('raket');if(this.lock>0)return;D.cool=1.8}else{D.miss++;if(D.miss>=3){D.miss=0;D.st='capek';D.t=0;this.emit('capek')}}if(D.st=='serang')D.st='kejar'}}
 // otak saat berdiri
 otak(dt,i,bx,jaga){const D=this.D,p=this.p;D.t+=dt;D.cool-=dt;D.ayun=Math.max(0,(D.ayun||0)-dt);D.mv=0;const ok=this.lihat(dt);
  if(D.st=='capek'){if(D.t>3.6){D.st='cari';D.t=0}return}if(D.st=='pusing'){if(D.t>2.1){D.st='kejar';D.t=0;D.see=1.2;D.lx=p.x;D.lz=p.z;D.cool=.5}return}if(D.st=='gatal')return;
  if(D.st=='serang'){if(this.aim)this.hadap(this.aim.x,this.aim.z,dt,4);this.pukul(dt);return}
  if(D.see>=1&&D.st=='cari'){D.st='kejar';D.t=0;this.emit('ketahuan')}
  if(D.st=='kejar'){const d=H(D.lx-D.x,D.lz-D.z);this.hadap(D.lx,D.lz,dt,2.7);if(d>3.6)this.jalan(D.lx,D.lz,this.cepat||4.6,dt);const r=H(p.x-D.x,Math.max(0,Math.abs(p.y-12)-5),p.z-D.z);
   if(ok&&r<8.5&&D.cool<=0){D.st='serang';const T=this.disko>0?1.25:this.T||1;this.aim={x:p.x,y:p.y,z:p.z,t:T,T,r:1.15,lead:.25+this.S.r()*.3};this.emit('angkat',this.aim)}
   if(D.see<=0){D.st='cari';D.t=0;this.emit('hilang')}return}
  // cari: mondar-mandir sambil menengok
  const w=jaga[D.wp%jaga.length];this.hadap(D.see>.25?D.lx:w[0],D.see>.25?D.lz:w[1],dt,1.8);if(D.see<.25&&(this.jalan(w[0],w[1],2.6,dt)||D.t>7)){D.wp++;D.t=0}}
 badan(){const D=this.D,p=this.p;if(!D||D.st=='tidur'||this.nempel||p.y>16.6)return;const dx=p.x-D.x,dz=p.z-D.z,d=H(dx,dz)||.01,R=p.y<7?1.55:1.25;if(d<R){p.x=D.x+dx/d*R;p.z=D.z+dz/d*R}}
 // ===== 2. Perang Malam =====
 a2(){const p=this.p;p.stage=1;this.K={};this.emit('ganti');this.darah=0;this.lampu=0;this.kacau=0;this.rusak={};this.cepat=4.4;this.T=1.05;this.darto(-28.9,-25.4,0,'tidur');this.taruh(-21,13,-8,-2.6);this.ng={x:-20.5,y:13,z:-7.4,yaw:0,st:0};this.gelas=0}
 pulih(c){this.darah=c.darah;this.gelas=c.gelas;if(c.bangun){this.lampu=1;this.darto(-16,-10,-2,'cari');this.taruh(-36,17,-10,1.6);this.ng={x:-36,y:17,z:-10,yaw:0,st:0}}if(c.gelas==1)this.kurung()}
 simpan(){const D=this.D;this.cekp={darah:Math.min(this.darah,96),gelas:this.gelas,bangun:D&&D.st!='tidur'}}
 kurung(){this.gelas=1;this.ng={x:GELAS[0],y:GELAS[1]+.45,z:GELAS[2],yaw:0,st:1}}
 s2(dt,i){const p=this.p,D=this.D;let m=1;this.gerak(dt,i,m);
  if(D.st=='tidur'){const pt=BITE[D.hot%3],e=this.isap(dt,i,pt,11,.36);this.batas(KAMAR);this.ikut(dt);if(this.t>.5)this.kata('a','Nging','Itu dia. Tidur seperti kulkas mati lampu.','There he is. Out like a fridge in a blackout.');if(e==2){D.hot++;D.n++;if(D.n==1)this.say('Pak Darto','Mmh... PLAK! ...zzz','Mmh... SMACK! ...zzz');this.simpan()}
   if(D.n>=2||this.darah>=36){D.slap=null;this.nempel=null;D.st='bangun';D.t=0;this.emit('bangun');this.say('Pak Darto','NYAMUK! Nona, nyalakan lampu!','MOSQUITO! Nona, lights on!')}return}
  if(D.st=='bangun'){D.t+=dt;if(!this.K.ber){this.K.ber=1;D.x=-27.5;D.z=-18.3;D.yaw=0;p.safe=Math.max(p.safe,2.5)}this.batas(KAMAR);this.ikut(dt);if(D.t>1.6&&!this.K.dis){this.K.dis=1;this.disko=8;this.emit('disko');this.say('Nona','Baik. Memutar lagu: Lampu Disko.','Okay. Playing: Disco Lights.')}if(D.t>3){D.st='cari';D.t=0;this.lampu=1;this.simpan()}return}
  if(this.disko<=0&&this.K.dis)this.kata('b','Pak Darto','LAMPU, bukan lagu! ...Awas kau, nyamuk.','LIGHTS, not songs! ...You are dead, bug.');
  const akhir=this.ph=='keluar',e=this.isap(dt,i,akhir||D.st=='pusing'?null:titik(D,D.hot),10.5,.5);
  if(this.nempel){if(D.st!='gatal'){this.aim=null;D.st='gatal'}}else if(D.st=='gatal'&&!D.slap){D.st='cari';D.t=0}
  if(e==2){D.st='pusing';D.t=0;D.see=0;D.miss=0;this.cepat=Math.min(5.3,this.cepat+.15);this.T=Math.max(.78,this.T-.045);let h=D.hot;while(h==D.hot)h=this.S.r()*5|0;D.hot=h;D.n++;const K=[['PLAK! Aduh, tengkukku sendiri!','SMACK! Ow, my own neck!'],['Kenapa aku menampar diriku terus?','Why do I keep hitting myself?'],['Nona, panggil... siapa saja.','Nona, call... anyone.'],['Ini bukan nyamuk. Ini kutukan.','This is no mosquito. This is a curse.']][(D.n-3)&3]||['PLAK!','SMACK!'];this.say('Pak Darto',...K);this.simpan()}
  if(this.lock>0)return;this.otak(dt,i,KAMAR,[[-24,-10],[-15,-14],[-29,-2],[-15,6],[-34,-12]]);if(this.lock>0)return;this.badan();
  if(i.tap&&!this.nempel&&D.st!='pusing')this.denging();
  if(this.gelas==0&&this.darah>=50){this.kurung();this.simpan();this.emit('tebas',{x:GELAS[0],y:9,z:GELAS[2]});this.say('Nging','NGUNG! Aku terkurung gelas di meja! Tolong!','NGUNG! I am trapped under a glass on the desk! Help!')}
  if(this.gelas!=1)this.ikut(dt);else{this.ng.y=GELAS[1]+.4+Math.abs(Math.sin(this.t*9))*.25}
  this.pukulan=a=>{for(const b of BARANG)if(!this.rusak[b.id]&&dist({x:a.x,y:a.y,z:a.z},b.p)<2.3){this.rusak[b.id]=1;this.kacau++;p.coins+=6;this.emit('pecah',b);this.say('Pencerita',...b.x);break}
   if(this.gelas==1&&dist({x:a.x,y:a.y,z:a.z},GELAS)<2.5){this.gelas=2;this.simpan();this.emit('pecah',{id:'gelas',p:GELAS});this.darah=Math.min(100,this.darah+10);this.say('Nging','PRANG! Kamu kembali untukku. Nyamuk lain pasti pergi.','CRASH! You came back for me. Any other mosquito would have left.')}};
  if(this.darah>=100&&this.gelas==2&&!akhir){this.ph='keluar';this.pintu=1;this.tp=0;this.emit('pintu',1);this.say('Pak Darto','Nona, KUNCI PINTU!','Nona, LOCK THE DOOR!');this.K.pi=0}
  if(akhir){this.tp+=dt;if(this.tp>1.4)this.kata('pi2','Nona','Baik. Membuka pintu.','Okay. Opening the door.');this.pintu=this.tp<1.4?0:this.tp<12?1:0;if(this.tp>12)this.kata('pi3','Nging','Pintunya menutup! Lewat celah bawah!','The door is closing! Squeeze under it!');const lw=(this.pintu||p.y<1.1)&&p.z>-5.8&&p.z<1.8;this.batas(lw&&this.tp>1.4?[-39.7,-6,.05,23,p.x>-11?-5.7:-33.6,p.x>-11?1.7:9.8]:KAMAR);if(p.x>-10.2){p.stage=2;this.emit('ganti');this.lolos(130);return this.mulai(3)}}else this.batas(KAMAR)}
 // ===== 3. Sari =====
 a3(){this.K={};this.taruh(-6.5,8.5,-4.6,.98);this.p.stage=2;this.emit('ganti');this.lampu=.25;this.ng={x:-6.9,y:8.4,z:-4.9,yaw:1,st:0};this.pilih=null}
 s3(dt,i){const p=this.p,n=this.ng;this.gerak(dt,i);this.batas(DAPUR);if(this.t>.8)this.kata('a','Nging','Aku... tidak kebagian darah tadi. Sayapku gemetar.','I... got no blood back there. My wings are shaking.');
  if(this.t>1){const f=Math.min(1,dt*1.3);n.x+=(MEJA[0]-n.x)*f;n.y+=(MEJA[1]+.05-n.y)*f;n.z+=(MEJA[2]-n.z)*f;n.st=this.t>4?2:0}else this.ikut(dt);
  if(!this.ph&&this.t>2&&dist(p,[SARI[0],7,-3.6])<2.6){this.ph='tanya';p.vx=p.vy=p.vz=0;this.emit('pilihan')}
  if(this.ph=='tanya')return;
  if(this.ph=='gigit'){if(dist(p,LENGAN)<(this.nempel?.6:.9)&&i.act){this.nempel=LENGAN;p.hold+=dt*.75;if(p.hold>.8)this.kata('s','Sari','Aduh... Ayah?','Ow... Dad?');if(p.hold>=2){p.hold=0;this.nempel=null;this.gigit=1;this.emit('bite');this.lolos(90);this.mulai(4)}}else{this.nempel=null;p.hold=Math.max(0,p.hold-dt)}}}
 jawab(b){this.p.safe=2;if(b){this.ph='gigit';this.say('Nging','Di lengannya, selagi dia menggambar. Maaf, Sari.','On her arm, while she draws. Sorry, Sari.')}else{this.gigit=0;this.say('Nging','Kalau begitu... nektar bunga. Di teras ada tiga.','Then... flower nectar. There are three on the terrace.');this.lolos(90);this.mulai(4)}}
 // ===== 4. Akibat =====
 a4(){this.K={};this.p.stage=2;if(this.gigit){this.ph='fog';this.lampu=1;return}this.lampu=1;this.taruh(-9.5,6,16,PI);this.bunga=[0,0,0];this.C={x:-9,y:20,yaw:0,st:'jalan',t:0,cool:2,mv:0};this.ng={x:-9,y:6,z:16.4,yaw:0,st:0}}
 s4(dt,i){const p=this.p;if(this.ph=='fog'){if(!this.fogOn){this.fogOn=1;this.S.startFog();this.emit('fogCer')}else if(!this.S.q){this.fogOn=0;this.emit('fogBeres')}return}
  const C=this.C;this.gerak(dt,i,.9);this.batas([-21.5,1.9,.2,19,11.12,17.6]);this.ikut(dt);if(this.t>.5)this.kata('a','Nging','Sst. Di dinding itu ada cicak. Lidahnya lebih cepat dari sayap kita.','Shh. There is a gecko on that wall. Its tongue is faster than our wings.');
  const k=this.bunga.findIndex((b,j)=>!b&&dist(p,BUNGA[j])<(this.nempel?.5:.8));if(k>=0&&i.act&&!(this.aim&&this.aim.t<.2&&!this.nempel)){this.nempel=BUNGA[k];p.hold+=dt*.85;if(p.hold>=2){p.hold=0;this.bunga[k]=1;this.nempel=null;this.emit('eat','serbuk');this.emit('bite');const n=this.bunga.filter(Boolean).length;if(n==1)this.say('Nging','Manis... Sayapku mulai terasa lagi.','Sweet... I can feel my wings again.')}}else{this.nempel=null;p.hold=Math.max(0,p.hold-dt*.4)}
  const n=this.bunga.filter(Boolean).length,dx=p.x-C.x,dy=p.y-C.y,d=H(dx,dy),dekat=p.z<13.4;C.t+=dt;C.cool-=dt;C.mv=0;
  if(C.st=='bidik'){const a=this.aim;if(a){a.t-=dt;if(a.t<=0){this.emit('lidah',a);C.st='jalan';C.t=0;C.cool=2.1-n*.3;this.aim=null;if(dist(p,[a.x,a.y,a.z])<a.r)this.hurt('cicak')}}}
  else{const tx=dekat?p.x:-9+Math.sin(this.t*.35)*9,ty=dekat?p.y:13+Math.cos(this.t*.5)*5,e=H(tx-C.x,ty-C.y)||1,sp=dekat?2.5+n*.55:1.5,jeda=Math.sin(this.t*2.1)>-.35;C.yaw+=cl(wrap(Math.atan2(tx-C.x,ty-C.y)-C.yaw),-dt*5,dt*5);if(e>1.9&&jeda){C.x=cl(C.x+(tx-C.x)/e*sp*dt,-21,1.5);C.y=cl(C.y+(ty-C.y)/e*sp*dt,2,22);C.mv=sp}
   if(dekat&&d<3.1&&C.cool<=0){C.st='bidik';this.aim={x:p.x,y:p.y,z:p.z,t:.85,T:.85,r:.5,lidah:1};this.emit('warn',{})}}
  if(this.lock>0)return;if(n==3){this.lolos(110);this.mulai(5)}}
 // ===== 5. Menebus =====
 a5(){this.K={};this.p.stage=2;this.emit('ganti');this.lampu=1;this.cepat=5;this.T=1;this.taruh(7,11,6,-2.2);this.darto(-4,2.5,1.2,'cari');this.ng={x:7.4,y:11,z:6.5,yaw:0,st:0};this.ember=3;this.sisa=150;this.D.cool=2;this.rusak={}}
 s5(dt,i){const p=this.p,D=this.D;this.gerak(dt,i);this.batas(p.z>10?[-30,30,.1,22,9,18]:[-9.35,23.8,.05,23,-15.3,18]);this.ikut(dt);this.sisa-=dt;
  if(this.t>.4)this.kata('a','Nging',this.gigit?'Ember di teras penuh jentik. Kalau menetas, bukan cuma Sari yang sakit.':'Ember di teras penuh jentik. Kalau menetas, mereka akan menggigit Sari.',this.gigit?'The bucket on the terrace is full of larvae. If they hatch, Sari will not be the only one sick.':'The bucket on the terrace is full of larvae. If they hatch, they will bite Sari.');if(this.t>6)this.kata('b','Nging','Manusia tidak bisa mendengar kita. Tapi raketnya bisa diarahkan...','Humans cannot hear us. But that racket can be aimed...');if(this.sisa<45)this.kata('c','Nging','Jentiknya mulai jadi kepompong. Cepat!','The larvae are turning into pupae. Hurry!');
  this.pukulan=a=>{if(H(a.x-EMBER[0],a.z-EMBER[2])<2.7&&a.y<6){this.ember--;this.emit('ember',this.ember);if(this.ember==2)this.say('Pak Darto','Ember siapa ini?','Whose bucket is this?');if(this.ember==1)this.say('Pak Darto','Tunggu... airnya bergerak?','Wait... is the water moving?')}};
  this.otak(dt,i,null,[[7,4],[3,-1],[8,8],[12,13.4]]);if(this.lock>0)return;this.badan();if(i.tap)this.denging();
  if(this.ember<=0){this.emit('tumpah');this.lolos(160);this.selesai();return}
  if(this.sisa<=0)this.gagal('menetas')}
 selesai(){const p=this.p,S=this.S;p.step=5;p.prog=0;p.hp=3;p.tele=null;p.hold=p.aware=0;p.gigitSari=this.gigit;S.st=null;this.emit('tamat',{gigit:this.gigit})}
 // ===== penunjuk & teks =====
 target(){const p=this.p,D=this.D;switch(this.sc){
  case 1:{if(this.ph=='naik')return[p.x+(p.x-18)*.2,this.top,p.z+(p.z+29.4)*.2];let b=null,m=1e9;for(const s of this.plk)if(s.on){const d=H(s.x-p.x,s.y-p.y,s.z-p.z)-s.w*.8;if(d<m){m=d;b=s}}return b&&[b.x,b.y,b.z]}
  case 2:if(this.ph=='keluar')return[-10.01,this.pintu||this.tp<1.4?8:.4,-2];if(D.st=='tidur')return BITE[D.hot%3];if(D.st=='bangun')return null;if(this.gelas==1)return[GELAS[0],GELAS[1]+1.3,GELAS[2]];return D.st=='pusing'?null:titik(D,D.hot);
  case 3:return this.ph=='gigit'?LENGAN:[SARI[0],7,-3.6];
  case 4:{if(!this.bunga)return null;let b=null,m=1e9;this.bunga.forEach((v,j)=>{if(!v){const d=dist(p,BUNGA[j]);if(d<m){m=d;b=BUNGA[j]}}});return b}
  case 5:return[EMBER[0],3.4,EMBER[2]]}return null}
 hud(){const D=this.D,p=this.p;switch(this.sc){
  case 1:return this.ph=='naik'?[['Tahan AKSI di permukaan!','Hold ACT at the surface!'],['Jauhi pusaran, tekan ▲','Away from the whirlpool, press ▲'],p.hold/2]:[['Makan sebelum air habis','Eat before the water is gone'],['Yang hijau terang bernilai dua, tapi dekat pusaran','Bright ones count double, but sit near the whirlpool'],this.dapat/14];
  case 2:if(D.st=='tidur')return[['Isap di titik emas','Sip at the golden spot'],D.slap?['Tangannya datang! LEPAS!','Here comes the hand! LET GO!']:['Tahan AKSI, lepas saat dia mengangkat tangan','Hold ACT, let go when he raises his hand'],this.darah/100];if(D.st=='bangun')return[['Dia bangun!','He is awake!'],['','' ],this.darah/100];if(this.ph=='keluar')return[['KELUAR!','GET OUT!'],this.tp<12?['Pintu ke dapur terbuka','The kitchen door is open']:['Terbang rendah, lewat celah bawah pintu','Fly low, through the gap under the door'],1];if(this.gelas==1)return[['Bebaskan Nging','Free Nging'],['Diam dekat gelas, biar raketnya memukul gelas. AKSI: memancing','Hover by the glass so his racket smashes it. ACT: taunt'],this.darah/100];
   return[D.st=='pusing'?['Menjauh, dia marah!','Back off, he is furious!']:D.st=='capek'?['Dia kehabisan napas. SERBU!','He is out of breath. NOW!']:['Isap sampai penuh','Drink your fill'],D.slap?['LEPAS! Biar dia menampar dirinya sendiri','LET GO! Let him slap himself']:D.st=='serang'?['Raketnya datang, MENGHINDAR!','Racket coming, DODGE!']:['Ke titik emas di punggungnya. AKSI: memancing','Reach the golden spot behind him. ACT: taunt'],this.darah/100];
  case 3:return this.ph=='gigit'?[['Gigit lengan Sari','Bite Sari\'s arm'],['Tahan AKSI','Hold ACT'],p.hold/2]:[['Nging sekarat','Nging is dying'],['Dekati gadis kecil itu','Go near the little girl'],0];
  case 4:if(this.gigit)return[['Malam Fogging','Fogging Night'],['Karena satu gigitan','Because of one bite'],0];{const n=(this.bunga||[]).filter(Boolean).length;return[['Ambil nektar '+n+'/3','Take nectar '+n+'/3'],this.aim?['LIDAH! Menjauh dari dinding!','TONGUE! Off the wall!']:['Tahan AKSI di bunga. Cicak merayap saat kamu dekat dinding','Hold ACT at a flower. The gecko creeps up when you are near the wall'],n/3]}
  case 5:return[['Pancing raketnya ke ember '+(3-this.ember)+'/3','Lure his racket to the bucket '+(3-this.ember)+'/3'],[this.D.st=='serang'?'MENGHINDAR!':'Dekati, tekan AKSI supaya dia mengejar · '+Math.ceil(this.sisa)+' dtk',this.D.st=='serang'?'DODGE!':'Get close, press ACT so he chases · '+Math.ceil(this.sisa)+' s'],(3-this.ember)/3]}}
}

// 1000 permainan penuh oleh pemain buatan dengan kemampuan acak. node tests/uji1000.mjs [n]
import {Sim,rng,dist,modeOf,BITE} from '../js/sim.js';import {FOG,KINDS,CHAIN,TRADERS,SPEC} from '../js/data.js';
const q0=q=>q.phase+' teman '+q.friend;const N=+process.argv[2]||1000,res=[],stuck={};const dt=1/20;
for(let g=0;g<N;g++){const kind=KINDS[g%4],r=rng(g*7+5),sk=.35+r()*.65,S=new Sim(g+1,kind,kind=='nyamuk'?{cer:5,step:5,stage:2,level:5}:{}),p=S.p;let t=0,steps=[],last=0,ls=0,ev=null,dodge=null;let won=null,err=null,idle=0;
 try{while(t<1500&&!won){t+=dt;const i={sp:.6+.4*sk,stop:.4};let tg=S.target();
  // pemain manusia kadang berhenti berpikir
  if(idle>0){idle-=dt}else if(r()<dt*.05*(1.3-sk))idle=.5+r()*2;
  if(p.tele&&dodge===null)dodge=r()<sk*.95?[(r()-.5)*2,(r()-.5)*2]:0;if(!p.tele)dodge=null;
  if(p.ride)dodge=null;if(dodge){const n=Math.hypot(...dodge)||1;i.mx=dodge[0]/n;i.mz=dodge[1]/n}else if(idle<=0&&tg)i.pilot=tg;
  if(p.kind=='ikan'&&S.lele.ch&&r()<sk*.3)i.skill=1;
  const m=S.mission();if(m&&!S.q){if(m.t=='bite'){i.act=p.aware<.55+(1-sk)*.5&&!p.back;if(p.aware>.55+(1-sk)*.5)p.back=1;if(p.aware<.08)p.back=0;if(p.cd<=0&&p.hold>.1&&r()<sk*.2)i.skill=1}if(m.t=='hunt'&&tg&&dist(p,tg)<2)i.skill=1;
   if(m.t=='trade'&&S.nearMarket()){const k=TRADERS.findIndex(o=>(p.inv[o.want]||0)>=o.wn);if(k<0)throw'tak punya barang barter';S.trade(k)}}
  if(S.canQuest())S.startQuest();if(S.canRide()&&!S.q&&kind=='semut')S.ride(S.target());if(S.q){i.act=1;if(S.q.phase==2&&S.q.pulse>.68-.3*(1-sk)*r()&&r()<.25)i.tap=1}
  if(g%4==0&&p.level>=4&&!p.branch)p.branch='senyap';if(g%3==1&&p.level>=4)p.branch='cepat';if(g%3==2&&p.level>=4)p.branch='pemandu';
  S.step(dt,i);if([p.x,p.y,p.z].some(v=>!Number.isFinite(v)))throw'NaN';
  for(const e of S.ev){if(e.t=='mission'){steps.push(t-last);last=t}if(e.t=='win')won=e.d}S.ev.length=0}}catch(e){err=String(e)}
 // lanjut ke Malam Fogging, dua malam
 const fg=[];if(won&&!err)try{for(let n=0;n<2;n++){S.startFog();S.ev.length=0;let w=null,u=0,f0=p.faints,br=0;idle=0;while(u<600&&!w){u+=dt;const i={sp:.6+.4*sk,stop:.4};const q=S.q,tg=S.target();if(idle>0)idle-=dt;else if(r()<dt*.06*(1.3-sk))idle=.5+r()*2.2;const lalai=(q.warn>0||q.sweep)&&((q.waves*7919+g)%100)/100>.35+sk*.65;let t=tg;if(lalai){const k=q.kids.find(k=>k.st==0);t=k?[k.x,k.y,k.z]:FOG[kind].home}if(idle<=0&&t)i.pilot=t;if(q.phase==1)i.act=1;else{if(q.heat>.82+.25*(1-sk)*r())br=1;if(q.heat<.15)br=0;i.act=!br}S.step(dt,i);for(const e of S.ev)if(e.t=='winFog')w=e.d;S.ev.length=0;if(!Number.isFinite(p.x+p.y+p.z))throw'NaN'}if(!w)throw'fogging macet fase '+q0(S.q)+' anak '+S.q.kids.map(k=>k.st+':'+k.i).join()+' di '+[p.x,p.y,p.z].map(v=>v.toFixed(1));fg.push({...w,h:0,f:p.faints-f0})}}catch(e){err=String(e);won=null}
 if(!won){const k=kind+' langkah '+p.step+(S.q?' quest'+S.q.phase+JSON.stringify(S.q.done):'')+(err?' '+err:'');stuck[k]=(stuck[k]||0)+1;if(stuck[k]==1)console.log('GAGAL',k,'g',g,[p.x,p.y,p.z].map(v=>v.toFixed(1)),S.bots.map(b=>b.kind+b.x.toFixed(0)+','+b.y.toFixed(0)+','+b.z.toFixed(0)).join(' '))}
 res.push({kind,won,t,steps,f:p.faints,sk,fg,q:won?.time,st:won?.stars,c:p.coins,l:p.level})}
const md=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);return a.length?[a[a.length*.1|0],a[a.length>>1],a[a.length*.9|0]].map(v=>+v.toFixed(0)).join('/'):'-'};
console.log('hewan  | tamat | waktu dtk p10/50/90 | pingsan rata | quest | bintang | koin | level');
for(const k of KINDS){const R=res.filter(r=>r.kind==k);console.log(k.padEnd(7),R.filter(r=>r.won).length+'/'+R.length,md(R.map(r=>r.t)),(R.reduce((a,r)=>a+r.f,0)/R.length).toFixed(2),md(R.map(r=>r.q)),(R.reduce((a,r)=>a+(r.st||0),0)/R.length).toFixed(2),md(R.map(r=>r.c)),md(R.map(r=>r.l)),'| per misi',[0,1,2,3,4].map(i=>md(R.map(r=>r.steps[i]))).join('  '))}
for(const k of KINDS)for(const n of[0,1]){const F=res.filter(r=>r.kind==k&&r.fg[n]).map(r=>r.fg[n]);console.log('fogging malam',n+1,k.padEnd(7),F.length,'waktu',md(F.map(f=>f.time)),'selamat',(F.reduce((a,f)=>a+f.saved,0)/F.length).toFixed(2)+'/6','bintang',(F.reduce((a,f)=>a+f.stars,0)/F.length).toFixed(2),'pingsan',(F.reduce((a,f)=>a+f.f,0)/F.length).toFixed(2))}
const weak=res.filter(r=>r.sk<.5),strong=res.filter(r=>r.sk>.85);console.log('pemula: pingsan',(weak.reduce((a,r)=>a+r.f,0)/weak.length).toFixed(2),'mahir:',(strong.reduce((a,r)=>a+r.f,0)/strong.length).toFixed(2));console.log('gagal',JSON.stringify(stuck));

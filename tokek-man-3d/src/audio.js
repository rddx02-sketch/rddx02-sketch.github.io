// All sound is synthesised: rain, thunder, blows, plasma, engine, and a score that follows the action (dark strings, drums, gamelan bells)
const R=Math.random,mid=n=>440*Math.pow(2,(n-69)/12);
export class Snd{constructor(o={}){this.vs=o.v??.9;this.vm=o.m??.65;this.log=null;this.st='none';this.ctx=null;this.last={}}
init(ctx){if(this.ctx)return this.ctx.resume&&this.ctx.state=='suspended'&&this.ctx.resume();const A=window.AudioContext||window.webkitAudioContext;if(!ctx&&!A)return;const c=this.ctx=ctx||new A({latencyHint:'interactive'}),sr=c.sampleRate;const mk=(n,s,f)=>{const b=c.createBuffer(n,sr*s|0,sr);for(let k=0;k<n;k++)f(b.getChannelData(k),k);return b};
this.nb=mk(2,2.5,d=>{for(let i=0;i<d.length;i++)d[i]=R()*2-1});this.bb=mk(2,4,d=>{let v=0;for(let i=0;i<d.length;i++){v=(v+(R()*2-1)*.04)*.996;d[i]=v*3.2}const n=sr*.05|0;for(let i=0;i<n;i++){const k=i/n;d[i]=d[i]*k+d[d.length-n+i]*(1-k)}});
this.ir=mk(2,2.6,d=>{let l=0;for(let i=0;i<d.length;i++){const t=i/sr,k=.5*Math.exp(-t*12)+.5;l+=((R()*2-1)-l)*(.25+.6*Math.exp(-t*3.2));d[i]=l*Math.exp(-t*2.5)*k*(t<.012?t/.012:1)}});
this.out=c.createGain();const cp=c.createDynamicsCompressor();cp.threshold.value=-15;cp.knee.value=14;cp.ratio.value=5;cp.attack.value=.004;cp.release.value=.20;this.out.connect(cp);this.lim=c.createGain();this.lim.gain.value=1.0;cp.connect(this.lim);const l2=c.createDynamicsCompressor(),sh=c.createWaveShaper(),sc=new Float32Array(1025);l2.threshold.value=-5;l2.knee.value=2;l2.ratio.value=20;l2.attack.value=.001;l2.release.value=.09;for(let i=0;i<1025;i++){const x=(i/512-1)*2,a=Math.abs(x);sc[i]=Math.sign(x)*(a<.75?a:.75+.23*Math.tanh((a-.75)/.23))}sh.curve=sc;const sg=c.createGain();sg.gain.value=.5;this.lim.connect(l2);l2.connect(sg);sg.connect(sh);sh.connect(c.destination);this.sfx=c.createGain();this.mus=c.createGain();this.amb=c.createGain();this.sfx.gain.value=this.vs;this.amb.gain.value=this.vs;this.mus.gain.value=this.vm;for(const g of[this.sfx,this.mus,this.amb])g.connect(this.out);this.rv=c.createConvolver();this.rv.buffer=this.ir;this.rs=c.createGain();this.rs.gain.value=.55;this.rv.connect(this.rs);this.rs.connect(this.out);this.sr=c.createGain();this.sr.gain.value=.30;this.sfx.connect(this.sr);this.sr.connect(this.rv);this.mr=c.createGain();this.mr.gain.value=.42;this.mus.connect(this.mr);this.mr.connect(this.rv);this.rainBed(sr,mk);this.nt=c.currentTime+.1;this.step=0;this.lay={};if(this.ra)this.rain(...this.ra,2);return this}
vol(v,m){this.vs=v;this.vm=m;if(!this.ctx)return;const t=this.ctx.currentTime;this.sfx.gain.setTargetAtTime(v,t,.05);this.amb.gain.setTargetAtTime(v,t,.05);this.mus.gain.setTargetAtTime(m,t,.05)}
// steady rain: hiss, a low roar and thousands of drops, as a seamless loop
rainBed(sr,mk){const c=this.ctx,b=mk(2,6,d=>{let a=0,l=0;for(let i=0;i<d.length;i++){const w=R()*2-1;a+=(w-a)*.55;l+=(w-l)*.05;d[i]=(w-a)*.055+(a-l)*.075+l*.10}const n=sr*6;for(let k=0;k<1500;k++){const p=R()*n|0,f=900+R()*R()*5200,g=.02+.11*R()*R()*R(),q=70+R()*160,L=sr*.05|0;for(let i=0;i<L;i++){const t=i/sr;d[(p+i)%d.length]+=Math.sin(6.2832*f*(1+t*2)*t)*g*Math.exp(-t*q)}}const m=sr*.08|0;for(let i=0;i<m;i++){const k=i/m;d[i]=d[i]*k+d[d.length-m+i]*(1-k)}});const s=c.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=6-.08;this.rf=c.createBiquadFilter();this.rf.type='lowpass';this.rf.frequency.value=9000;this.rg=c.createGain();this.rg.gain.value=0;s.connect(this.rf);this.rf.connect(this.rg);this.rg.connect(this.amb);s.start();const w=c.createBufferSource();w.buffer=this.bb;w.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=150;this.cg=c.createGain();this.cg.gain.value=0;w.connect(f);f.connect(this.cg);this.cg.connect(this.amb);w.start()}
rain(v,inside=0,T=1){this.ra=[v,inside];if(!this.ctx)return;const t=this.ctx.currentTime;this.rg.gain.setTargetAtTime(v*(inside?.06:.21),t,T/3);this.rf.frequency.setTargetAtTime(inside?900:9000,t,T/3);this.cg.gain.setTargetAtTime(v*.055,t,T/3)}
// ---- building blocks
env(g,t,a,d,v){const p=g.gain;p.setValueAtTime(0.0001,t);p.linearRampToValueAtTime(v,t+a);p.exponentialRampToValueAtTime(.0001,t+a+d)}
N(t,o){const c=this.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),d=o.d||.2,a=o.a??.003;s.buffer=o.brown?this.bb:this.nb;s.loop=true;f.type=o.t||'bandpass';f.Q.value=o.q??1;f.frequency.setValueAtTime(o.f||1000,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+a+d);if(o.fm)f.frequency.exponentialRampToValueAtTime(o.fm,t+(a+d)*.4);this.env(g,t,a,d,o.g??.3);s.connect(f);f.connect(g);this.to(g,o);s.start(t,R()*2);s.stop(t+a+d+.05);return g}
O(t,o){const c=this.ctx,s=c.createOscillator(),g=c.createGain(),d=o.d||.2,a=o.a??.002;s.type=o.t||'sine';s.frequency.setValueAtTime(o.f,t);if(o.f2)s.frequency.exponentialRampToValueAtTime(o.f2,t+(o.fd||a+d));this.env(g,t,a,d,o.g??.3);let n=s;if(o.lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.lp,t);if(o.lp2)f.frequency.exponentialRampToValueAtTime(o.lp2,t+a+d);f.Q.value=o.q??.7;s.connect(f);n=f}if(o.am){const m=c.createOscillator(),k=c.createGain(),h=c.createGain();m.frequency.value=o.am;k.gain.value=.5;h.gain.value=.5;m.connect(k);k.connect(h.gain);n.connect(h);n=h;m.start(t);m.stop(t+a+d+.05)}n.connect(g);this.to(g,o);s.start(t);s.stop(t+a+d+.05);return g}
to(g,o){let n=g;if(o.p){const p=this.ctx.createStereoPanner?this.ctx.createStereoPanner():null;if(p){p.pan.value=o.p;g.connect(p);n=p}}n.connect(o.out||this.sfx)}
metal(t,f,g,d,o={}){const P=o.r||[1,1.593,2.136,2.653,3.598];P.forEach((r,i)=>this.O(t,{f:f*r*(1+(R()-.5)*.01),g:g/(1+i*.7),d:d/(1+i*.45),t:i>2?'triangle':'sine',...o}))}
play(n,o={}){if(this.log)this.log.push([n,o]);if(!this.ctx||this.mute)return;this.at(n,o,this.ctx.currentTime)}
at(n,o,t){const l=this.last[n]||-9;if(t-l<(n=='step'?.10:.03))return;this.last[n]=t;const v=o.v??1,N=x=>this.N(t+(x.w||0),{...x,g:x.g*v,p:x.p??o.p}),O=x=>this.O(t+(x.w||0),{...x,g:x.g*v,p:x.p??o.p}),M=(f,g,d,x={})=>this.metal(t+(x.w||0),f,g*v,d,x);
switch(n){
case'step':N({t:'lowpass',f:700+R()*300,f2:220,d:.07,g:.5});N({t:'highpass',f:3200+R()*1500,d:.10,g:.07,w:.012});break;
case'jump':N({f:380,f2:1000,d:.22,g:.22,a:.03});break;
case'leap':O({f:120,f2:36,d:.42,g:.65});O({t:'sawtooth',f:260,f2:62,d:.35,g:.22,lp:1600,lp2:200});N({f:2200,f2:380,d:.42,g:.30});O({f:1700,f2:420,d:.28,g:.05});break;
case'land':O({f:95,f2:42,d:.16,g:.5});N({t:'lowpass',f:900,f2:200,d:.13,g:.40});N({t:'highpass',f:2800,d:.18,g:.09,w:.01});break;
case'landH':O({f:88,f2:30,d:.42,g:.95});N({t:'lowpass',f:1200,f2:120,d:.34,g:.65});N({t:'highpass',f:2400,d:.30,g:.14,w:.015});N({brown:1,t:'lowpass',f:300,d:.6,g:.5});break;
case'cape':for(let i=0;i<5;i++)N({f:280+R()*260,q:1.3,d:.08,g:.34*(1-i*.14),w:i*.062,a:.012});break;
case'whoosh':N({f:420*(o.r||1),fm:1500*(o.r||1),d:.26,g:.34,a:.05,q:1.4});break;
case'swing':N({f:700,fm:1900,d:.15,g:.20,a:.03,q:1.6});break;case'swingE':N({f:320,fm:1000,d:.24,g:.32,a:.04,q:1.3});break;
case'hit':O({f:150+R()*30,f2:48,d:.13,g:.85});N({f:1500+R()*500,q:.8,d:.055,g:.60});N({t:'lowpass',f:520,d:.11,g:.5});M(430+R()*120,.07,.20);break;
case'hitB':O({f:120,f2:30,d:.42,g:1.1});N({f:1300,q:.7,d:.09,g:.8});N({t:'lowpass',f:700,f2:110,d:.30,g:.8});M(310+R()*60,.12,.45);N({t:'highpass',f:3800,d:.28,g:.10,w:.02});break;
case'clang':M(640+R()*90,.16,.42);N({f:2600,q:1,d:.05,g:.35});O({f:170,f2:80,d:.09,g:.35});break;
case'parry':M(1180,.15,.75,{r:[1,1.51,2.07,2.74,3.9]});N({t:'highpass',f:3000,d:.16,g:.28});O({f:210,f2:70,d:.16,g:.55});break;
case'hurt':O({f:110,f2:38,d:.25,g:.95});N({t:'lowpass',f:1400,f2:200,d:.18,g:.65});O({t:'sawtooth',f:190,f2:90,d:.20,g:.16,lp:800});break;
case'warn':O({t:'square',f:980,f2:1480,d:.10,g:.07,lp:3600});O({f:1960,d:.14,g:.08,w:.05});break;
case'warnH':O({t:'sawtooth',f:150,f2:84,d:.55,g:.26,lp:900,am:24});O({f:520,f2:260,d:.34,g:.11});break;
case'alert':O({t:'square',f:420,d:.12,g:.06,lp:2200});O({t:'square',f:630,d:.18,g:.06,lp:2200,w:.13});break;
case'down':O({t:'sawtooth',f:340,f2:34,d:1.0,g:.20,lp:1400,lp2:160,am:31});O({f:76,f2:30,d:.38,g:.7,w:.18});N({t:'highpass',f:3200,d:.5,g:.06,w:.1});break;
case'break':N({t:'highpass',f:2200,f2:5200,d:.55,g:.34});M(900,.12,.7);O({f:140,f2:32,d:.5,g:.9});break;
case'charge':O({t:'sawtooth',f:70,f2:420,d:.18,a:.62,g:.20,lp:420,lp2:2600});O({f:240,f2:1250,d:.12,a:.66,g:.10});N({f:500,f2:3600,d:.10,a:.64,g:.14,q:2});break;
case'sonar':O({f:72,f2:24,d:1.3,g:1.2});N({t:'lowpass',f:2600,f2:110,d:.9,g:.75});this.tokek(t+.05,v);this.tokek(t+.56,v*.62);break;case'tokek':this.tokek(t,v*.9);this.tokek(t+.52,v*.8);break;
case'thunder':{const d=3.4+R()*1.6,c=this.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.bb;s.loop=true;f.type='lowpass';f.frequency.setValueAtTime(420+500*v*v,t);f.frequency.exponentialRampToValueAtTime(58,t+d);const p=g.gain;p.setValueAtTime(.0001,t);p.linearRampToValueAtTime(.60*v,t+.04);let q=t+.1;while(q<t+d*.7){p.linearRampToValueAtTime((.12+R()*.54)*v*(1-(q-t)/d),q);q+=.08+R()*.28}p.linearRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(this.amb);g.connect(this.sr);s.start(t,R()*2);s.stop(t+d+.1);if(v>.7)N({t:'highpass',f:1300,f2:500,d:.30,g:.14});break}
case'shot':O({t:'sawtooth',f:1500,f2:170,d:.15,g:.20,lp:4200,lp2:600});N({f:1900,f2:500,d:.11,g:.24});O({f:190,f2:60,d:.10,g:.42});break;
case'shotE':O({t:'square',f:820,f2:110,d:.22,g:.12,lp:2600});N({f:900,f2:300,d:.16,g:.20});break;
case'boost':N({f:260,f2:2600,d:.7,a:.10,g:.45,q:.8});O({t:'sawtooth',f:90,f2:330,d:.55,a:.08,g:.20,lp:900});O({f:80,f2:36,d:.5,g:.7});break;
case'pass':N({f:900,f2:300,d:.34,a:.07,g:.50,q:.9});O({t:'sawtooth',f:190,f2:120,d:.32,a:.06,g:.07,lp:700});break;
case'crash':N({t:'lowpass',f:4200,f2:200,d:.55,g:1.0});O({f:105,f2:28,d:.45,g:1.1});M(270,.16,.6);N({t:'highpass',f:3600,d:.42,g:.22,w:.04});break;
case'horn':for(const f of[392,494])O({t:'sawtooth',f,d:.34,a:.02,g:.085,lp:1900});for(const f of[392,494])O({t:'sawtooth',f,d:.5,a:.02,g:.085,lp:1900,w:.44});break;
case'scrape':N({f:3100,f2:2300,q:2.5,d:.20,g:.20});break;
case'lock':for(const w of[0,.13,.26])O({f:1560,d:.06,g:.07,w});break;
case'beamUp':O({t:'sawtooth',f:64,f2:520,a:1.0,d:.14,g:.17,lp:300,lp2:3200});O({f:1040,f2:2080,a:1.0,d:.1,g:.035});break;
case'beam':O({t:'sawtooth',f:420,f2:40,d:.6,g:.34,lp:3000,lp2:200});N({t:'lowpass',f:3400,f2:120,d:.55,g:.8});O({f:70,f2:26,d:.7,g:1.0});break;
case'boom':N({t:'lowpass',f:2400,f2:70,d:1.3,g:1.1});N({brown:1,t:'lowpass',f:500,f2:60,d:1.7,g:1.0});O({f:84,f2:22,d:.9,g:1.25});N({t:'highpass',f:2600,d:.5,g:.15,w:.05});break;
case'slam':O({f:98,f2:24,d:.75,g:1.25});N({t:'lowpass',f:1700,f2:90,d:.6,g:.9});M(180,.14,.7);break;
case'radio':N({f:2100,q:1.6,d:.05,g:.13});O({f:1180,d:.05,g:.05,w:.05});break;case'radioE':N({f:1700,q:1.4,d:.07,g:.10});break;
case'pad':O({f:520,f2:190,d:.06,g:.12});N({f:1200,q:2,d:.045,g:.12});break;
case'deny':O({t:'square',f:150,f2:118,d:.18,g:.09,lp:800});break;
case'ui':O({f:640,f2:900,d:.05,g:.07});break;case'ok':O({f:520,d:.10,g:.09});O({f:780,d:.16,g:.09,w:.07});break;
case'rvoice':for(let i=0;i<6;i++)this.croak(t+i*.15+R()*.05,78+R()*46,.10,.20*v,60+R()*30,[420+R()*500,1300+R()*900],28);O({t:'square',f:1240,d:.05,g:.03,lp:3000});break;
case'sus':O({t:'triangle',f:620,f2:930,d:.16,a:.01,g:.10});O({f:1240,d:.10,g:.05,w:.10});break;
case'scan':O({f:880,f2:1760,d:.5,a:.25,g:.07});O({t:'triangle',f:440,f2:880,d:.5,a:.25,g:.07});break;
case'door':N({t:'lowpass',f:600,f2:140,d:1.1,g:.6});M(120,.20,1.2);break;
case'rev0':O({t:'sawtooth',f:48,f2:190,d:.62,a:.05,g:.20,lp:1100});O({t:'square',f:24,f2:95,d:.62,a:.05,g:.13,lp:700});O({t:'sawtooth',f:182,f2:96,d:.7,a:.03,g:.15,lp:900,w:.55});O({t:'sine',f:70,f2:38,d:.35,a:.005,g:.5});N({f:420,f2:900,q:.8,d:.7,a:.05,g:.16});break;
case'tk':{const n=o.n||1;this.croak?this.croak(t,150+n*26,.07,.34*v,70,[700+n*90,1900+n*120],26):0;O({t:'triangle',f:[0,392,440,494,587,659,784,988][n],d:.16,g:.16,lp:3200});O({t:'sine',f:[0,392,440,494,587,659,784,988][n]/2,d:.20,g:.14});break}
case'rtalk':O({t:'sine',f:988,d:.30,a:.004,g:.060});O({t:'sine',f:784,d:.42,a:.004,g:.060,w:.17});for(let i=0;i<4;i++)O({t:'square',f:300+R()*260,d:.05,g:.018,lp:1500,w:.36+i*.085});break;
case'beat':O({t:'sine',f:62,f2:40,d:.16,a:.006,g:.9});O({t:'sine',f:54,f2:36,d:.18,a:.006,g:.6,w:.19});break;
case'drip':O({t:'sine',f:1250,f2:640,d:.10,a:.002,g:.20});break;
case'tick':this.croak?this.croak(t,210,.045,.22*v,80,[900,2300],20):O({t:'square',f:900,d:.03,g:.06});break;
case'slip':N({f:1750,f2:1250,q:5,d:1.15,a:.06,g:.15});N({f:2600,f2:1900,q:6,d:1.0,a:.06,g:.07});break;
case'skid':N({f:1500,f2:850,q:3.2,d:1.9,a:.1,g:.38});N({f:2300,f2:1300,q:4,d:1.7,a:.1,g:.20});break;
case'braam':for(const d of[0,.07,-.09,12.04])O({t:'sawtooth',f:mid(38+d),d:2.6,a:.09,g:.17,lp:300,lp2:1500});O({f:mid(26),d:2.8,g:.8,a:.05});break;
case'riser':N({f:200,f2:5200,d:.2,a:o.d||2,g:.26,q:1.2});O({t:'sawtooth',f:55,f2:220,d:.2,a:o.d||2,g:.09,lp:900});break;
case'laugh':for(let i=0;i<6;i++)this.croak(t+i*.19,116-i*5,.12,.22*v);break}}
// the call of a gecko: to - kek
tokek(t,v=1){this.croak(t,330,.11,.34*v,560,[820,1900]);this.croak(t+.17,420,.22,.40*v,290,[1450,2700],62)}
croak(t,f,d,g,f2=f*.85,F=[620,1500],am=44){const c=this.ctx,o=c.createOscillator(),e=c.createGain(),m=c.createOscillator(),k=c.createGain(),h=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);m.type='sine';m.frequency.value=am;k.gain.value=.45;h.gain.value=.55;m.connect(k);k.connect(h.gain);o.connect(h);e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(g,t+.018);e.gain.setValueAtTime(g,t+d*.6);e.gain.exponentialRampToValueAtTime(.0001,t+d+.05);for(const q of F){const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=q;b.Q.value=4.5;h.connect(b);b.connect(e)}e.connect(this.sfx);for(const x of[o,m]){x.start(t);x.stop(t+d+.1)}}
// ---- motorbike
engine(on){if(!this.ctx)return;const c=this.ctx;if(!on){if(this.en){const e=this.en;e.g.gain.setTargetAtTime(0,c.currentTime,.25);setTimeout(()=>e.s.forEach(x=>{try{x.stop()}catch(_){}}),1500);this.en=null}return}if(this.en)return;const g=c.createGain(),lp=c.createBiquadFilter(),ws=c.createWaveShaper(),C=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;C[i]=Math.tanh(x*2.6)}ws.curve=C;lp.type='lowpass';lp.Q.value=1.6;g.gain.value=0;const s=[],mk=(t,r,v,d)=>{const o=c.createOscillator(),k=c.createGain();o.type=t;k.gain.value=v;o.connect(k);k.connect(d);o.start();s.push(o);o.r=r;return o};mk('sawtooth',1,.42,ws);mk('sawtooth',.5,.38,ws);mk('square',.252,.20,ws);mk('sawtooth',1.506,.13,ws);ws.connect(lp);lp.connect(g);const wg=c.createGain();wg.gain.value=0;mk('sine',5.98,1,wg);wg.connect(g);const w=c.createBufferSource(),wf=c.createBiquadFilter(),wv=c.createGain();w.buffer=this.nb;w.loop=true;wf.type='bandpass';wf.Q.value=.5;wv.gain.value=0;w.connect(wf);wf.connect(wv);wv.connect(g);w.start();s.push(w);g.connect(this.sfx);this.en={g,lp,s,wg,wf,wv,gear:1}}
rev(v,load,boost,inT){const e=this.en;if(!e)return;const t=this.ctx.currentTime,G=[0,9,17,25,33,41,60];let k=e.gear;if(v>G[k]+1.5&&k<6)k=++e.gear;else if(v<G[k-1]-2&&k>1)k=--e.gear;const u=Math.min(1,Math.max(0,(v-G[k-1]*.55)/(G[k]*1.03-G[k-1]*.55))),f=54+u*128+boost*26;e.s.forEach(o=>o.r&&o.frequency.setTargetAtTime(f*o.r,t,.05));e.lp.frequency.setTargetAtTime(340+u*1300+load*700+boost*1200,t,.08);e.g.gain.setTargetAtTime(.072+.030*load+.034*boost,t,.1);e.wg.gain.setTargetAtTime(.012+.05*boost,t,.1);e.wf.frequency.setTargetAtTime(380+v*26,t,.15);e.wv.gain.setTargetAtTime(Math.min(.9,v*v/1900),t,.2)}
// ---- score
music(s){this.st=s}
L(n){return this.lay[n]||0}
tick(ahead=.18,f=0){if(!this.ctx)return;const c=this.ctx;if(c.state=='suspended'&&!f)return;if(this.nt<c.currentTime-.5)this.nt=c.currentTime+.05;while(this.nt<c.currentTime+ahead){this.note(this.step,this.nt);this.nt+=this.S;this.step++}}
get S(){return 15/({title:66,calm:74,tense:84,fight:112,chase:132,boss:118,end:66}[this.ms]||80)}
note(i,t){const q=i%16,b=(i/16|0);if(q==0)this.ms=this.st;const m=this.ms||'none';const tg={title:{pad:.9,bell:.5,sub:.5},calm:{pad:.75,bell:.45,sub:.45,pulse:.25},tense:{pad:.7,sub:.7,pulse:.8,bell:.3,tick:.5},fight:{pad:.45,sub:.9,str:1,drum:1,tick:.8,brass:.7,bell:.35},chase:{pad:.4,sub:1,str:1,drum:1,tick:1,brass:.55,bell:.4,drv:1},boss:{pad:.5,sub:1,str:1,drum:1.1,tick:.7,brass:1,bell:.5},end:{pad:1,bell:.7,sub:.5}}[m]||{};for(const k of['pad','bell','sub','pulse','str','drum','tick','brass','drv']){const cb=Math.min(1,(this.cb||0)/24),x=(tg[k]||0)*(m!='fight'&&m!='boss'?1:k=='drum'?.55+.70*cb:k=='tick'?.35+.9*cb:k=='brass'?.4+.75*cb:1);this.lay[k]=(this.lay[k]||0)+(x-(this.lay[k]||0))*(x>(this.lay[k]||0)?.16:.07);if(!x&&this.lay[k]<.02)this.lay[k]=0}
// D minor with the flat second of a pelog scale; four chords of two bars each
const CH=[[38,[50,57,62,65]],[34,[50,53,58,65]],[39,[51,55,58,63]],[33,[49,52,57,61]]],cb=(b>>1)%4,[root,ch]=CH[cb],l=this.lay,S=this.S,out=this.mus;
if(q==0&&b%2==0&&l.pad>.02)for(const n of ch)for(const d of[-.06,.05]){this.O(t,{t:'sawtooth',f:mid(n+d),a:S*6,d:S*30,g:.034*l.pad,lp:480,lp2:1050+300*l.str,out})}
if(l.sub>.02&&(m=='title'||m=='calm'||m=='end'?q==0&&b%2==0:q%8==0))this.O(t,{f:mid(root),d:S*(m=='calm'||m=='title'||m=='end'?26:7),a:.02,g:.30*l.sub,out});
if(l.pulse>.02&&q%4==0)this.O(t,{t:'triangle',f:mid(root+12),d:S*2.4,g:.12*l.pulse*(q%8?.6:1),lp:420,out});
if(l.str>.02){const P=[0,0,12,0,7,0,12,1,0,0,12,0,7,8,7,3],n=root+12+P[q];this.O(t,{t:'sawtooth',f:mid(n),d:S*.85,a:.006,g:(q%4==0?.105:.070)*l.str,lp:1700+(q%4==0?1700:500),lp2:420,out});this.O(t,{t:'sawtooth',f:mid(n+.09),d:S*.8,a:.006,g:.05*l.str,lp:2200,lp2:420,out})}
if(l.drv>.02&&q%2==0)this.O(t,{t:'square',f:mid(root),d:S*1.5,g:.085*l.drv,lp:360,lp2:120,out});
if(l.drum>.02){const K=m=='chase'?[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0]:[1,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0],k=K[q];if(k){this.O(t,{f:118,f2:42,d:.34,g:.62*l.drum,out});this.N(t,{t:'lowpass',f:900,f2:160,d:.10,g:.26*l.drum,out})}if(q==4||q==12){this.N(t,{f:1500,q:.6,d:.14,g:.22*l.drum,out});this.O(t,{f:196,f2:120,d:.14,g:.26*l.drum,out})}if(b%4==3&&q>11){this.O(t,{f:150-q*3,f2:58,d:.26,g:.40*l.drum,out})}}
if(l.tick>.02&&(q%2==0||l.tick>.75&&q%4==3))this.N(t,{t:'highpass',f:6500,d:q%4==2?.07:.03,g:(q%4==2?.050:.028)*l.tick,out});
if(l.brass>.02&&q==0&&b%4==0){for(const n of[root,root+12,root+12.07,root+19])this.O(t,{t:'sawtooth',f:mid(n),a:.06,d:S*13,g:.080*l.brass,lp:420,lp2:2300,out})}
if(l.brass>.3&&b%4==2&&(q==0||q==3||q==6))for(const n of[root+12,root+15,root+24])this.O(t,{t:'sawtooth',f:mid(n),a:.02,d:S*2.2,g:.05*l.brass,lp:1500,lp2:420,out});
// gamelan: bronze bars on D Eb F A Bb
if(l.bell>.02){const G=[62,63,65,69,70,74],MO=[[0,0],[4,1],[6,3],[8,2],[12,0]],MB=[[0,3],[4,4],[6,3],[10,1],[12,0]];const mo=(b%4==0?MO:b%4==2?MB:[]).find(x=>x[0]==q);if(mo)this.bar(t,mid(G[mo[1]]),.120*l.bell,out);if((m=='fight'||m=='chase'||m=='boss')&&q%4==2&&b%2)this.bar(t,mid(G[(q/2+b)%6]+12),.050*l.bell,out)}}
bar(t,f,g,out){for(const[r,a,d]of[[1,1,1.9],[2.76,.42,.9],[5.4,.20,.35],[2.01,.15,1.2]])this.O(t,{f:f*r,g:g*a,d,a:.002,out})}
// ---- Kai-02 speaks with the voice of the device, if it has an Indonesian one
say(t,on=true,o={}){try{const S=window.speechSynthesis;if(!S||!on||!this.vs||o.soft&&S.speaking)return;const V=S.getVoices().find(v=>/^id/i.test(v.lang));if(!V)return;S.cancel();const u=new SpeechSynthesisUtterance(t.replace(/[—…]/g,', '));u.voice=V;u.lang=V.lang;u.pitch=o.pitch??.62;u.rate=o.rate??1.06;u.volume=Math.min(1,this.vs*(o.v??1));S.speak(u)}catch(_){}}
// total silence for a moment; and the music steps back while the heart is beating
duck(T=1){if(!this.ctx)return;const t=this.ctx.currentTime,g=this.lim.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+.03);g.setValueAtTime(0,t+T);g.linearRampToValueAtTime(1,t+T+.12)}
low(v){this.lw=v;if(!this.ctx)return;this.mus.gain.setTargetAtTime(this.vm*(v?.10:1),this.ctx.currentTime,v?.12:.5)}
hush(){try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(_){}}}


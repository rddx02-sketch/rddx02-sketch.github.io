// The guard of the pier throws him down once, however well he fought. Lying there he sees a hand from long ago;
// then the song of the film begins and he stands up. The song itself is the clock of this scene.
import * as THREE from 'three';import {smooth,clamp} from './player.js';import {faceL,keyL} from './heromat.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),a=V(),b=V(),X=1.2,Z0=5.4,Z1=8.3;
export const MEM='tex/kakek.webp';
export async function bangkit(m,B){const g=m.g,P=g.p,C=g.combat,S=m.snd,ui=m.ui,h=P.h,E=document.querySelector('#ing'),full=!m.km,F0=faceL.value.w,K0=keyL.value.clone(),tall=innerHeight>innerWidth;m.km=1;let done=0;E.querySelector('img').src=MEM;
C.on=false;C.tok.length=C.tells.length=0;P.iv=9;const oth=C.alive.filter(q=>q!==B);for(const q of oth){q.held=60;q.root.visible=false}
let t0=0;const now=()=>S.so?Math.max(0,S.sgT):g.T-t0,at=s=>g.until(()=>now()>=s),song=s=>{if(!S.sing(s))t0=g.T-s};
const bone=(n,o=V())=>o.setFromMatrixPosition(h.bones[n].matrixWorld);
await m.cut(async()=>{
// ---- the blow: his chain is longer than it looked
B.go('wait');B.stun=0;B.spd=0;B.kb.set(0,0,0);B.pos.set(X,0,Z0-2.45);B.yaw=B.A.yaw=0;const hit=B.pack.clips.swing.hit,T=.60;B.play('swing',{fade:0,from:Math.max(0,hit-T)});P.place(X,0,Z0,Math.PI);P.st='free';P.A.set('guard',{fade:0});h.look.ty=h.look.tp=0;ui.tip('');S.music('none');g.storm=false;
g.cam.play(tall?t=>({p:V(X+1.05+.1*t,1.28,Z0+3.3),l:V(X-.10,1.32,Z0-1.2),f:54,r:-.03}):t=>({p:V(X+4.7-.2*t,.66,6.3),l:V(X,1.30,5.0+.7*smooth(t/1.2)),f:46,r:-.03}),0);S.from('swingE',B.pos,{v:1.4});await g.wait(T*.7);g.slowmo(.40,.95);await g.wait(T*.3);
S.play('hitB');S.play('clang');S.duck(.5);g.cam.shake(1.1);g.hitstop(.14);g.painT=3;g.post.fin.uniforms.hit.value=.7;h.look.tp=0;bone('Spine01',a);a.z-=.25;g.fx.p.sparks(a,70,{v:10,s:.013});g.fx.pop(a,30,0xc070ff,.25);g.spray(a,26,5,b.set(0,0,1));
P.A.set('fall',{fade:.05,from:.06,speed:1.15});const t1=g.T;g.until(()=>{const u=clamp((g.T-t1)/.80,0,1),e=1-Math.pow(1-u,2);P.pos.z=Z0+(Z1-Z0)*e;P.pos.y=1.5*u*(1-u);if(u>=1){P.pos.y=0;g.splash(P.pos,26,1.1);S.play('landH',{v:1});g.cam.shake(.6);return true}return false}).catch(()=>{});await g.wait(1.02);
// ---- flat on his back in the rain: the light on his chest goes out
g.plasmaUp=-.44;g.pup=1;faceL.value.w=1.0;keyL.value.set(.9,1.3,1.1);
g.cam.play(t=>{bone('Head',a);return{p:V(a.x+.10,a.y+(tall?1.75:1.28)+.10*t,a.z-.34),l:V(a.x+.02,a.y,a.z-.06),f:tall?40:34,r:.10}},0);await g.wait(.35);S.play('beat');ui.text('Kai-02','Jawab aku. Tokek Man!','w');S.play('radio');await g.wait(1.05);S.play('beat',{v:.7});await g.wait(.45);ui.text('','');
if(full){// ---- the same angle, many years ago
song(0);E.className='on';await at(1.7);ui.text('Kakek','Bangun, Le.');await at(4.5);ui.text('','');E.className='on w';await at(5.35);E.className=''}else song(5.3);
// ---- the light comes back
g.plasmaUp=-.44;P.A.set('getupF',{fade:.25,speed:1.24,end:2.95});g.until(()=>{const u=clamp((now()-5.4)/2.3,0,1);g.plasmaUp=-.44+1.9*u*u*u;g.heat=Math.max(g.heat||0,u);if(P.A.name=='getupF')P.yaw=P.A.yaw=Math.PI+1.06*smooth((P.A.t-.9)/1.5);if(Math.random()<.5*u){bone('Spine01',a);g.fx.p.puff(a,1,{c:[.42,.44,.48],s:.28,v:.5,up:1.6,a:.22*u,life:.9,r:.3})}return u>=1}).catch(()=>{});
S.play('beat');g.pup=.05;
// ---- from behind the guard: he rises between his legs and the lamps
faceL.value.w=1.5;keyL.value.set(1.6,2.0,1.1);{const o=V(X-1.95,.46,Z0-4.2),l=V();let n=1;g.cam.play(t=>{bone('Spine01',a);a.y=Math.max(.80,a.y)+.12;if(n){n=0;l.copy(a)}else l.lerp(a,.14);return{p:V(o.x+.06*t,o.y+.05*t,o.z+.30*t),l,f:(tall?38:27)-3.2*t}},0)}
await at(7.68);g.storm=true;g.lightning(1);S.play('charge');P.yaw=P.A.yaw=Math.PI;P.A.set('sonar',{fade:.30,from:.48,speed:1.0,end:2.5});{const H=h.bones,B_=g.fx.ball;g.until(()=>{const k=clamp((now()-7.9)/.55,0,1);B_.visible=k>0&&now()<8.5;bone('LeftHand',a);bone('RightHand',b);a.add(b).multiplyScalar(.5);a.z-=.16;B_.position.copy(a);B_.scale.setScalar(.05+.24*k);B_.material.uniforms.k.value=1.8;g.chargeGlow=k;if(now()>=8.5){B_.visible=false;g.chargeGlow=0;return true}return false}).catch(()=>{B_.visible=false;g.chargeGlow=0})}await at(8.5);
{a.set(P.pos.x,.06,P.pos.z);const F=g.fx;P.flare=1.7;g.plasmaUp=.7;F.ring(a.clone(),{r0:.4,r1:6.5,T:.60,k:1.3,w:.34});F.ring(a.clone().setY(.9),{r0:.3,r1:4.4,T:.42,k:.9,w:.24});b.copy(a).setY(1.1);g.shock(b,10,.6);F.pop(b,80,0xff8a30,.6);F.p.glow(b,2.2,[2.2,.85,.22],.3,0);F.p.sparks(b,120,{v:13,g:6,s:.014,life:.8});F.p.puff(a,14,{c:[.30,.31,.34],s:.6,v:4.2,a:.3});g.splash(P.pos,40,1.4);g.cam.shake(.8);g.lightning(1.2);S.play('tokek',{v:.9});S.play('sonar',{v:.5});B.hu.value=.8;B.yaw=B.A.yaw=0}
await at(8.95);g.pup=.05;faceL.value.w=1.8;g.cam.play(t=>({p:V(P.pos.x-(tall?.42:.62)+.05*t,1.16,P.pos.z-1.95+.10*t),l:V(P.pos.x+(tall?0:.34),1.50,P.pos.z),f:(tall?42:34)-1.4*t}),0);await g.wait(.1);P.A.set('guard',{fade:.55});
ui.title('Lagu','Takkan Padam');await at(11.0);done=1},async()=>{ui.title('','');ui.text('','');E.className='';g.plasmaUp=0;g.pup=null;g.storm=true;faceL.value.w=F0;keyL.value.copy(K0);h.look.ty=h.look.tp=0;if(!(S.sgT>=7.6))song(7.72);g.slowmo(1,0);g.fx.ball.visible=false;g.chargeGlow=0;if(done){P.st='ground';P.v.set(0,0,0);P.A.set(P.loco,{fade:.35,name:'loco'})}else P.place(X,0,Z1,Math.PI);P.hp=P.max;P.en=100;P.iv=1.2;g.heat=1;B.pos.set(X,0,Z0-2.6);B.back(.25);B.cool=.9;for(const q of oth){q.held=.8;q.root.visible=true}g.cam.snap(P.pos,Math.PI,.12);C.on=true})}

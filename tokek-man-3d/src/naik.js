// Three choices at three points of the night, so that two players end up with two different geckos
import {tr} from './lang.js';
export const UPG=[
[['kulit','Kulit tebal','Darahmu bertambah sepertiga.'],['cengkeram','Cengkeram','Merayap lebih cepat, terkaman lebih keras.'],['denyut','Denyut hemat','Sonar memakai lebih sedikit plasma.']],
[['lapis','Lapis baja','Cicak lebih tahan tabrakan.'],['pacu','Pacu panjang','Dorongan hanya memakai separuh plasma.'],['kembar','Peluru kembar','Tembakan motor dua kali lebih kuat.']],
[['bara','Ekor membara','Sabetan ekor lebih lebar dan lebih keras.'],['jantung','Jantung tokek','Tangkisan tepat memulihkan darah.'],['retak','Kepalan berat','Zirah musuh lebih cepat retak.']]];
const I={kulit:'<path d="M24 5 8 11v13c0 10 7 16 16 19 9-3 16-9 16-19V11Z"/><path d="M24 14v18M15 23h18"/>',
cengkeram:'<path d="M24 30V8M22 30 11 13M26 30l11-17M20 32 6 25M28 32l14-7"/><circle cx="24" cy="35" r="7"/>',
denyut:'<circle cx="24" cy="24" r="4"/><path d="M14 14a14 14 0 0 0 0 20M34 14a14 14 0 0 1 0 20M8 8a22 22 0 0 0 0 32M40 8a22 22 0 0 1 0 32"/>',
lapis:'<circle cx="11" cy="33" r="7"/><circle cx="37" cy="33" r="7"/><path d="M11 33l8-15h11l7 15M19 18l-4-5h-5M30 18l6-5"/>',
pacu:'<path d="M27 4 11 27h11l-3 17 18-24H25Z"/>',
kembar:'<path d="M6 17h26l8 4-8 4H6ZM10 31h20l7 3.500-7 3.500H10Z"/>',
bara:'<path d="M7 39c14 2 27-4 27-15 0-7-9-9-12-4-2 4 2 8 6 6M34 24c5-4 6-10 3-18"/>',
jantung:'<path d="M24 41 8.500 25.500a9.800 9.800 0 0 1 14-13.800L24 13.200l1.500-1.500a9.800 9.800 0 0 1 14 13.800Z"/><path d="M12 25h7l3-6 4 11 3-5h7"/>',
retak:'<path d="M10 23v-7a4 4 0 0 1 8 0v-4a4 4 0 0 1 8 0v2a4 4 0 0 1 8 0v4a4 4 0 0 1 6 3.500V29c0 8-6 13-14 13s-16-4-16-13v-6"/><path d="M29 22l-5 6 6 3-4 6"/>'};
export const icon=k=>`<svg viewBox="0 0 48 48">${I[k]}</svg>`;
const KEY='tm3d_up';
// what this player has chosen so far
export function load(g,cp){g.ug={};if(cp==0){try{localStorage.removeItem(KEY)}catch(_){}return}try{for(const k of(localStorage.getItem(KEY)||'').split(','))if(k)g.ug[k]=1}catch(_){}}
export const names=g=>UPG.flat().filter(u=>g.ug&&g.ug[u[0]]).map(u=>u[1]);
// shows the three cards and waits; the world stands still
export async function choose(g,i){const S=UPG[i];g.ug=g.ug||{};if(S.some(u=>g.ug[u[0]]))return null;const E=document.querySelector('#up'),B=E.querySelector('div'),P=g.p,I2=g.I;let got=null;E.querySelector('h2').textContent=tr('Pilih satu');B.innerHTML='';S.forEach((u,n)=>{const b=document.createElement('button');b.innerHTML=icon(u[0]);const t=document.createElement('b'),s=document.createElement('span');t.textContent=tr(u[1]);s.textContent=tr(u[2]);b.append(t,s);b.addEventListener('click',()=>{if(!got)got=u});B.append(b)});
const key=e=>{const n={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2}[e.code];if(n!=null&&!got)got=S[n];const a=[...B.children],j=a.indexOf(document.activeElement);if(/^Arrow(Left|Up)$|^KeyA$/.test(e.code))a[(j+2)%3].focus();if(/^Arrow(Right|Down)$|^KeyD$/.test(e.code))a[(j+1)%3].focus()};addEventListener('keydown',key);const lk=P.lock;P.lock=true;P.v.set(0,0,0);document.body.classList.add('pick');E.classList.add('on');document.exitPointerLock&&I2.mode=='kb'&&document.exitPointerLock();I2.clear();g.snd.play('scan',{v:.4});if(matchMedia('(hover:hover)').matches)B.children[0].focus({preventScroll:true});g.slowmo(.02,1e6);const t0=performance.now();
try{await g.until(()=>{if(I2.mode=='pad'&&!got){if(I2.hit('atk'))got=S[0];else if(I2.hit('cnt'))got=S[1];else if(I2.hit('dodge'))got=S[2]}return!!got&&performance.now()-t0>250});g.ug[got[0]]=1;try{localStorage.setItem(KEY,Object.keys(g.ug).join(','))}catch(_){}g.snd.play('ok');[...B.children].forEach((b,n)=>b.classList.add(S[n]===got?'y':'n'));const t1=performance.now();await g.until(()=>performance.now()-t1>420)}finally{removeEventListener('keydown',key);E.classList.remove('on');document.body.classList.remove('pick');g.slowmo(1,0);P.lock=lk;I2.clear()}
if(got[0]=='kulit'){P.max=133;P.hp=Math.min(P.max,P.hp+33)}g.ui.note(got[1]);return got[0]}

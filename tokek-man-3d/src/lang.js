// Words on the screen in Indonesian or English. Spoken lines stay as they are written; only the text is changed
import {EN} from './en.js';
// a phone set to English in Indonesia still starts in Indonesian
const home=()=>{try{return/^Asia\/(Jakarta|Pontianak|Makassar|Jayapura|Ujung_Pandang)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)}catch(_){return false}};
let L='id';export const lang=()=>L;
export function setLang(v){L=v=='en'||v=='id'?v:/^(id|ms|jv|su)/i.test(navigator.language||'id')||home()?'id':'en';document.documentElement.lang=L;for(const e of document.querySelectorAll('[data-t]'))e.textContent=tr(e.dataset.t);for(const e of document.querySelectorAll('[data-tl]'))e.setAttribute('aria-label',tr(e.dataset.tl))}
// a key may hold buttons: <kbd ...>X</kbd> becomes # in the word list and is put back afterwards
export function tr(s){if(L=='id'||!s||typeof s!='string'||/^Night \d+$/.test(s))return s;const K=[],k=s.replace(/<kbd[^>]*>.*?<\/kbd>/g,m=>{K.push(m.replace(/>(.*?)</,(_,w)=>'>'+(EN[w]??w)+'<'));return'#'});let t=EN[k];if(t==null){if(!tr.miss)tr.miss={};tr.miss[k]=1;t=k}let i=0;return K.length?t.replace(/#/g,()=>K[i++]??''):t}

// People of the city as photographs on cards, two states each: they breathe, turn to the lens, and move their lips when they speak
import * as THREE from 'three';import {card,loadCard} from './jalan.js';
export class Warga{
// n: picture, h: height of one picture in metres, r: its width by its height, k: brightness
constructor(g,n,h,r,k=.9){this.g=g;this.root=new THREE.Group;this.c=card(h*r,h,{two:1,bb:1,k});this.c.frustumCulled=false;this.root.add(this.c);loadCard(g,this.c,n);this.h=h;this.sc=.6;this.T=Math.random()*9;this.s=this.to=this.talkT=0}
say(w){this.talkT=w}
// for a speech bubble above the head
head(o){return o.copy(this.root.position).setY(this.root.position.y+this.h*.86)}
step(dt){this.T+=dt;const t=this.T;if(this.talkT>0){this.talkT-=dt;const o=.16+.50*Math.sin(t*15.3)*Math.sin(t*4.1+.7)+.42*Math.sin(t*24.1+1.3)*(.5+.5*Math.sin(t*6.7));this.s+=((o>.12?1:0)-this.s)*Math.min(1,dt*28)}else this.s+=(this.to-this.s)*Math.min(1,dt*12);this.c.material.uniforms.s.value=this.s}}

// Cape as real cloth: position based dynamics in world space (wind, air drag, body collision, long-range attachment),
// drawn through a float texture with cubic interpolation on the GPU.
import * as THREE from 'three';
const v=new THREE.Vector3(),w_=new THREE.Vector3();
export class Cape{
constructor(o){const{nx,ny,rx,ry,anchors,tex,len=1.1,bottom=1.5,sub=5}=o;this.nx=nx;this.ny=ny;this.len=len;this.sub=sub;this.N=nx*ny;const N=this.N;
this.x=new Float32Array(N*3);this.p=new Float32Array(N*3);this.nr=new Float32Array(N*3);this.im=new Float32Array(N).fill(1);this.an=new Float32Array(nx*3);this.pa=new Float32Array(nx*3);
// anchors: [{p:Vector3 (bind), j:[..], w:[..]}] sampled around the hem of the mantle
this.anch=[];for(let i=0;i<nx;i++){const f=i/(nx-1)*(anchors.length-1),a=Math.min(f|0,anchors.length-2),t=f-a,A=anchors[a],B=anchors[a+1],m={};A.j.forEach((j,k)=>m[j]=(m[j]||0)+A.w[k]*(1-t));B.j.forEach((j,k)=>m[j]=(m[j]||0)+B.w[k]*t);this.anch.push({p:[0,1,2].map(k=>A.p[k]*(1-t)+B.p[k]*t),b:Object.entries(m).map(([j,w])=>[+j,w])})}
let top=0;for(let i=1;i<nx;i++)top+=Math.hypot(...[0,1,2].map(k=>this.anch[i].p[k]-this.anch[i-1].p[k]));this.top=top;
// flat pattern: sector of a ring -> folds appear because the lower edge is wider than the body
const th=Math.max(.05,(bottom-top)/len),r0=top/th,F=new Float32Array(N*2);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=(i/(nx-1)-.5)*th,r=r0+j/(ny-1)*len;F[(j*nx+i)*2]=r*Math.sin(a);F[(j*nx+i)*2+1]=r*Math.cos(a)}
const sc=this.sc=nx/2-1,js=this.js=Math.ceil((o.slit??.44)*(ny-1)),s0=js/(ny-1),vt=t=>t<s0?t*.453/s0:.453+(t-s0)*.547/(1-s0);const cross=(a,b)=>{const A=a%nx,B=b%nx,lo=Math.min(A,B),hi=Math.max(A,B);return lo<=sc&&hi>sc&&Math.max(a/nx|0,b/nx|0)>=js};
const C=[],add=(a,b,k)=>cross(a,b)||C.push([a,b,Math.hypot(F[a*2]-F[b*2],F[a*2+1]-F[b*2+1]),k]);
for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const q=j*nx+i;if(j+1<ny)add(q,q+nx,1);if(i+1<nx&&j)add(q,q+1,1);if(i+1<nx&&j+1<ny){add(q,q+nx+1,.55);add(q+1,q+nx,.55)}if(j+2<ny)add(q,q+2*nx,.10);if(i+2<nx&&j)add(q,q+2,.07)}
this.ca=new Uint16Array(C.map(c=>c[0]));this.cb=new Uint16Array(C.map(c=>c[1]));this.cl=new Float32Array(C.map(c=>c[2]));this.ck=new Float32Array(C.map(c=>c[3]));
this.hw=.5*(top+bottom)/2/(nx-1);this.side=new THREE.Vector3(1,0,0);this.tail=null;this.rows=new Float32Array(ny).map((_,j)=>j/(ny-1)*len);this.wind=new THREE.Vector3;this.t=0;this.fresh=true;this.spread=0;this.caps=[];this.floor=-1e9;
for(let i=0;i<nx;i++)this.im[i]=0;
this.data=new Float32Array((nx+6)*(ny+2)*4);this.tx=new THREE.DataTexture(this.data,nx+6,ny+2,THREE.RGBAFormat,THREE.FloatType);this.tx.minFilter=this.tx.magFilter=THREE.NearestFilter;
const g=new THREE.BufferGeometry(),P=[],U=[],I=[],hx=rx>>1;for(const sd of[0,1]){const q=P.length/3;for(let j=0;j<=ry;j++)for(let i=0;i<=hx;i++){const u=(sd+i/hx)*.5;P.push(u,j/ry,sd);U.push(u,1-vt(j/ry)*.965)}for(let j=0;j<ry;j++)for(let i=0;i<hx;i++){const a=q+j*(hx+1)+i;I.push(a,a+1,a+hx+1,a+1,a+hx+2,a+hx+1)}}
g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((_,i)=>i%3==2?1:0),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);
const un={uC:{value:this.tx},uG:{value:new THREE.Vector2(nx,ny)}};const H=`uniform sampler2D uC;uniform vec2 uG;
void cloth(vec3 q,out vec3 P,out vec3 N){vec2 g=q.xy*(uG-1.);vec2 b=min(floor(g),uG-2.);vec2 f=g-b;ivec2 o=ivec2(b);if(q.z>.5)o.x+=4;
vec4 wx=vec4((1.-f.x)*(1.-f.x)*(1.-f.x),3.*f.x*f.x*f.x-6.*f.x*f.x+4.,-3.*f.x*f.x*f.x+3.*f.x*f.x+3.*f.x+1.,f.x*f.x*f.x)/6.;vec4 wy=vec4((1.-f.y)*(1.-f.y)*(1.-f.y),3.*f.y*f.y*f.y-6.*f.y*f.y+4.,-3.*f.y*f.y*f.y+3.*f.y*f.y+3.*f.y+1.,f.y*f.y*f.y)/6.;
vec4 dx=vec4(-(1.-f.x)*(1.-f.x),3.*f.x*f.x-4.*f.x,-3.*f.x*f.x+2.*f.x+1.,f.x*f.x)*.5;vec4 dy=vec4(-(1.-f.y)*(1.-f.y),3.*f.y*f.y-4.*f.y,-3.*f.y*f.y+2.*f.y+1.,f.y*f.y)*.5;
vec3 A=vec3(0.),B=vec3(0.);P=vec3(0.);for(int j=0;j<4;j++){vec3 r=vec3(0.),d=vec3(0.);for(int i=0;i<4;i++){vec3 s=texelFetch(uC,o+ivec2(i,j),0).xyz;r+=s*wx[i];d+=s*dx[i];}P+=r*wy[j];A+=d*wy[j];B+=r*dy[j];}N=normalize(cross(A,B)+1e-9);}
`;this.un=un;
const patch=(m,light)=>{const old=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{old&&old.call(m,s,r);Object.assign(s.uniforms,un);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+H);
s.vertexShader=light?s.vertexShader.replace('#include <beginnormal_vertex>','vec3 cP,cN;cloth(position,cP,cN);vec3 objectNormal=cN;').replace('#include <begin_vertex>','vec3 transformed=cP;'):s.vertexShader.replace('#include <begin_vertex>','vec3 cP,cN;cloth(position,cP,cN);vec3 transformed=cP;')}};
const m=o.mat;patch(m,true);this.mesh=new THREE.Mesh(g,m);this.mesh.frustumCulled=false;this.mesh.castShadow=true;this.mesh.receiveShadow=true;
const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.map,alphaTest:.5,side:THREE.DoubleSide});patch(d,false);this.mesh.customDepthMaterial=d}
anchors(mats){const a=this.an;for(let i=0;i<this.nx;i++){const A=this.anch[i];let x=0,y=0,z=0;for(const[j,w]of A.b){const e=mats[j].elements,p=A.p;x+=w*(e[0]*p[0]+e[4]*p[1]+e[8]*p[2]+e[12]);y+=w*(e[1]*p[0]+e[5]*p[1]+e[9]*p[2]+e[13]);z+=w*(e[2]*p[0]+e[6]*p[1]+e[10]*p[2]+e[14])}a[i*3]=x;a[i*3+1]=y;a[i*3+2]=z}}
reset(back){const{nx,ny,x,p,an}=this;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const q=(j*nx+i)*3,s=j/(ny-1);x[q]=an[i*3]+back.x*s*.18;x[q+1]=an[i*3+1]-this.rows[j]*.985;x[q+2]=an[i*3+2]+back.z*s*.18}p.set(x);this.pa.set(an);this.fresh=false}
// shift everything with the hero (fast travel must not tear the cloth)
carry(dx,dy,dz){const{x,p,N}=this;for(let i=0;i<N*3;i+=3){x[i]+=dx;x[i+1]+=dy;x[i+2]+=dz;p[i]+=dx;p[i+1]+=dy;p[i+2]+=dz}}
// take the cloth along when his chest turns fast (somersaults): q already scaled by k, 0..1
swing(q,k){const{x,p,pa,an,N,nx}=this,e=q.w,f=q.x,g=q.y,h=q.z;let cx=0,cy=0,cz=0,ax=0,ay=0,az=0;for(let i=0;i<nx*3;i+=3){cx+=pa[i]/nx;cy+=pa[i+1]/nx;cz+=pa[i+2]/nx;ax+=an[i]/nx;ay+=an[i+1]/nx;az+=an[i+2]/nx}ax=cx+(ax-cx)*k;ay=cy+(ay-cy)*k;az=cz+(az-cz)*k;
const rot=(A,n)=>{for(let i=0;i<n;i+=3){const X=A[i]-cx,Y=A[i+1]-cy,Z=A[i+2]-cz,a=2*(g*Z-h*Y),b=2*(h*X-f*Z),d=2*(f*Y-g*X);A[i]=ax+X+e*a+g*d-h*b;A[i+1]=ay+Y+e*b+h*a-f*d;A[i+2]=az+Z+e*d+f*b-g*a}};rot(x,N*3);rot(p,N*3);rot(pa,nx*3)}
normals(){const{nx,ny,x,nr}=this;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const q=j*nx+i,cut=j>=this.js,l=(i&&!(cut&&i==this.sc+1)?q-1:q)*3,r=(i<nx-1&&!(cut&&i==this.sc)?q+1:q)*3,u=(j?q-nx:q)*3,d=(j<ny-1?q+nx:q)*3,ax=x[r]-x[l],ay=x[r+1]-x[l+1],az=x[r+2]-x[l+2],bx=x[d]-x[u],by=x[d+1]-x[u+1],bz=x[d+2]-x[u+2];let X=ay*bz-az*by,Y=az*bx-ax*bz,Z=ax*by-ay*bx;const k=1/(Math.hypot(X,Y,Z)+1e-9);nr[q*3]=X*k;nr[q*3+1]=Y*k;nr[q*3+2]=Z*k}}
step(dt,back){if(this.fresh)this.reset(back);dt=Math.min(dt,1/24);const{nx,ny,N,x,p,nr,im,an,pa,ca,cb,cl,ck,caps,rows}=this,S=Math.max(2,Math.round(this.sub*dt*60)),h=dt/S,g=-9.8*h*h,M=ca.length;this.t+=dt;const T=this.t,W=this.wind;
// a fall lifts the cape behind the shoulders, but never over his head
const up=Math.max(0,-(this.vy||0))*.58+W.y;if(this.stand>.01&&up>3.4)W.y-=(up-3.4)*this.stand;let ym=0;for(let i=0;i<nx;i++)ym+=an[i*3+1]/nx;
for(let s=1;s<=S;s++){const u=s/S;if((s&1))this.normals();
for(let i=0;i<nx*3;i++){x[i]=pa[i]+(an[i]-pa[i])*u;p[i]=x[i]}
const damp=Math.exp(-1.1*h);
for(let q=nx;q<N;q++){const i=q*3,X=x[i],Y=x[i+1],Z=x[i+2];let vx=(X-p[i])*damp,vy=(Y-p[i+1])*damp,vz=(Z-p[i+2])*damp;
const gu=.55+.45*Math.sin(T*2.3+X*1.1+Z*.9)*Math.sin(T*1.1+Y*1.7+X*.4),tx=Math.sin(T*5.1+Y*3.1+X*2.3)*.35,rx=W.x*gu+W.z*tx-vx/h,ry=W.y-vy/h,rz=W.z*gu-W.x*tx-vz/h,n=rx*nr[i]+ry*nr[i+1]+rz*nr[i+2],f=n*Math.min(2.2,.42*(1+Math.abs(n)*.10))*h*h*4.2;
vx+=nr[i]*f+rx*.16*h*h;vy+=nr[i+1]*f+g+ry*.10*h*h;vz+=nr[i+2]*f+rz*.16*h*h;p[i]=X;p[i+1]=Y;p[i+2]=Z;x[i]=X+vx;x[i+1]=Y+vy;x[i+2]=Z+vz}
if(this.pull)this.pull(h);
for(let c=0;c<M;c++){const a=ca[c],b=cb[c],A=a*3,B=b*3,dx=x[B]-x[A],dy=x[B+1]-x[A+1],dz=x[B+2]-x[A+2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)+1e-9,wa=im[a],wb=im[b],ws=wa+wb;if(!ws)continue;let k=ck[c];if(k<.2&&l>cl[c])continue;const e=(l-cl[c])/l*k/ws;x[A]+=dx*e*wa;x[A+1]+=dy*e*wa;x[A+2]+=dz*e*wa;x[B]-=dx*e*wb;x[B+1]-=dy*e*wb;x[B+2]-=dz*e*wb}
for(let j=1;j<ny;j++){const L=rows[j]*1.015;for(let i=0;i<nx;i++){const q=(j*nx+i)*3,a=i*3,dx=x[q]-x[a],dy=x[q+1]-x[a+1],dz=x[q+2]-x[a+2],d2=dx*dx+dy*dy+dz*dz;if(d2>L*L){const k=L/Math.sqrt(d2);x[q]=x[a]+dx*k;x[q+1]=x[a+1]+dy*k;x[q+2]=x[a+2]+dz*k}}}
for(const c of caps){const ax=c.ax+(c.bx0-c.ax0)*0,abx=c.bx-c.ax,aby=c.by-c.ay,abz=c.bz-c.az,L=abx*abx+aby*aby+abz*abz+1e-9,R=c.r,R2=R*R;for(let q=nx;q<N;q++){const i=q*3,px=x[i]-c.ax,py=x[i+1]-c.ay,pz=x[i+2]-c.az;let t=(px*abx+py*aby+pz*abz)/L;t=t<0?0:t>1?1:t;const dx=px-abx*t,dy=py-aby*t,dz=pz-abz*t,d=dx*dx+dy*dy+dz*dz;if(d<R2){const l=Math.sqrt(d)+1e-6,k=(R-l)/l;x[i]+=dx*k;x[i+1]+=dy*k;x[i+2]+=dz*k;p[i]+=(x[i]-p[i])*.12;p[i+1]+=(x[i+1]-p[i+1])*.12;p[i+2]+=(x[i+2]-p[i+2])*.12}}}
const TL=this.tail;if(TL){const lx=this.side.x,ly=this.side.y,lz=this.side.z,sc=this.sc,js=this.js,n=TL.length,hw=this.hw;for(let k=1;k<n-1;k++){const A=TL[k],B=TL[k+1],u1=1-u,ax=A.x*u+A.lx*u1,ay=A.y*u+A.ly*u1,az=A.z*u+A.lz*u1,bx=B.x*u+B.lx*u1-ax,by=B.y*u+B.ly*u1-ay,bz=B.z*u+B.lz*u1-az,LL=bx*bx+by*by+bz*bz+1e-9,ra=A.r,dr=B.r-ra,vm=Math.min(.055,Math.hypot(B.x-B.lx,B.y-B.ly,B.z-B.lz)*.45),R0=ra+.022+hw+vm,far=R0+.10;for(let q=nx;q<N;q++){const i=q*3,px=x[i]-ax,py=x[i+1]-ay,pz=x[i+2]-az;if(px>far||px<-far||py>far||py<-far||pz>far||pz<-far)continue;let t=(px*bx+py*by+pz*bz)/LL;if(t<0){if(k>1)continue;t=0}else if(t>1){if(k<n-2)continue;t=1}const dx=px-bx*t,dy=py-by*t,dz=pz-bz*t,col=q%nx,row=q/nx|0,edge=col==sc||col==sc+1,R=ra+dr*t+.020+vm+(edge&&row>=js?hw:0),d=dx*dx+dy*dy+dz*dz;if(d>=far*far)continue;if(row>=js){const s=col<=sc?1:-1,la=(dx*lx+dy*ly+dz*lz)*s;if(d>=R*R&&la>0)continue;const pe=Math.max(0,d-la*la);if(pe>=R*R)continue;const nd=Math.sqrt(R*R-pe)-la;if(nd>0){const m=Math.min(nd,.12)*s;x[i]+=lx*m;x[i+1]+=ly*m;x[i+2]+=lz*m;p[i]+=(x[i]-p[i])*.25;p[i+1]+=(x[i+1]-p[i+1])*.25;p[i+2]+=(x[i+2]-p[i+2])*.25}}else{if(d>=R*R)continue;const l=Math.sqrt(d)+1e-6,m=(R-l)/l;x[i]+=dx*m;x[i+1]+=dy*m;x[i+2]+=dz*m;p[i]+=(x[i]-p[i])*.25;p[i+1]+=(x[i+1]-p[i+1])*.25;p[i+2]+=(x[i+2]-p[i+2])*.25}}}}
if(this.stand>.01)for(let j=2;j<ny;j++){const lim=ym+.04+.42*j/(ny-1);for(let i=0;i<nx;i++){const q=(j*nx+i)*3+1,e=x[q]-lim;if(e>0){x[q]-=e*.16*this.stand;p[q]-=e*.07*this.stand}}}
const fl=this.floor+.012;for(let q=nx;q<N;q++){const i=q*3;if(x[i+1]<fl){x[i+1]=fl;p[i]+=(x[i]-p[i])*.4;p[i+2]+=(x[i+2]-p[i+2])*.4}}}
pa.set(an);if(this.tail)for(const q of this.tail){q.lx=q.x;q.ly=q.y;q.lz=q.z}this.watch(dt,back);this.upload()}
// a cape that got caught in front of him after a wild move finds its way back
watch(dt,back){const{nx,ny,x,an}=this;if(this.calm===false){this.wt=0;return}const r=ny>>1,q=(r*nx+(nx>>1))*3,a=(nx>>1)*3,d=(x[q]-an[a])*back.x+(x[q+2]-an[a+2])*back.z,up=x[q+1]-an[a+1];if(d<-.16||up>.05)this.wt=(this.wt||0)+dt;else this.wt=Math.max(0,(this.wt||0)-dt*2);if(this.wt>.9){const k=Math.min(1,dt*5);for(let j=1;j<ny;j++)for(let i=0;i<nx;i++){const p=(j*nx+i)*3,b=i*3,s=j/(ny-1);x[p]+=(an[b]+back.x*(.10+s*.22)-x[p])*k;x[p+1]+=(an[b+1]-this.rows[j]*.97-x[p+1])*k;x[p+2]+=(an[b+2]+back.z*(.10+s*.22)-x[p+2])*k}if(this.wt>1.5)this.wt=0}}
upload(){const{nx,ny,x,data,sc,js}=this,w=nx+6,N3=(j,i,k)=>x[(j*nx+i)*3+k];
for(let j=-1;j<=ny;j++){const cj=Math.min(Math.max(j,0),ny-1),mj=Math.min(Math.max(2*cj-j,0),ny-1),cut=cj>=js,row=(j+1)*w;const pt=(i,k)=>cj==j?N3(cj,i,k):2*N3(cj,i,k)-N3(mj,i,k);
for(let k=0;k<3;k++){let c=row*4+k;data[c]=2*pt(0,k)-pt(1,k);c+=4;for(let i=0;i<=sc;i++,c+=4)data[c]=pt(i,k);if(cut){const a=pt(sc,k),d=a-pt(sc-1,k);data[c]=a+d;data[c+4]=a+2*d;c+=8;const b=pt(sc+1,k),e=b-pt(sc+2,k);data[c]=b+2*e;data[c+4]=b+e;c+=8}else{data[c]=pt(sc+1,k);data[c+4]=pt(sc+2,k);data[c+8]=pt(sc-1,k);data[c+12]=pt(sc,k);c+=16}for(let i=sc+1;i<nx;i++,c+=4)data[c]=pt(i,k);data[c]=2*pt(nx-1,k)-pt(nx-2,k)}}this.tx.needsUpdate=true}}

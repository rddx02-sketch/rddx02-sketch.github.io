// Pemain buatan untuk cerita nyamuk. k = kemampuan 0..1
export function bot(S,r,k=.8,M={}){const st=S.st,p=S.p,i={sp:.55+.45*k,stop:.25};if(!st)return i;if(S.fleeT>0)S.fleeT-=.05;const go=t=>{if(t)i.pilot=t};const D=st.D,a=st.aim;
 const lari=(x,y,z)=>{let dx=p.x-x,dy=p.y-y,dz=p.z-z;const n=Math.hypot(dx,dz)||1;if(n<.3){const g=S.t*3;dx=Math.cos(g);dz=Math.sin(g)}else{dx/=n;dz/=n}const s=M.s||(M.s=r()<.5?1:-1);i.pilot=null;i.mx=dx*.5-dz*s*.85;i.mz=dz*.5+dx*s*.85;i.my=p.y<4?.8:dy>0?.5:-.5};
 if(st.sc==1){go(st.target());i.act=st.ph=='naik';if(st.ph=='naik')i.my=1;if(p.tele&&p.tele.t<1.3*k+.3)lari(p.tele.x,p.tele.y,p.tele.z);return i}
 if(a&&a.t<a.T*(.35+.5*k)){if(M.a!==a){M.a=a;M.ok=r()<.35+.62*k;M.s=r()<.5?1:-1}if(M.ok){lari(a.x,a.y,a.z);return i}}else if(D&&D.slap){if(M.b!==D.slap){M.b=D.slap;M.rt=D.slap.T*(1-.25-.6*(1-k)*r())}if(D.slap.t<M.rt){lari(...D.slap.at);return i}i.act=1;go(st.target());return i}
 if(st.sc==2){const t=st.target();if(D.st=='pusing'){lari(D.x,10,D.z);return i}if(D.st=='tidur'||st.ph=='keluar'||!t){go(t);i.act=1;return i}if(st.gelas==1){go([t[0]+.4,t[1]+.4,t[2]]);if(Math.hypot(t[0]-p.x,t[2]-p.z)<2&&D.st!='serang'&&r()<.02)i.tap=1;return i}
  // memutar ke belakang punggung
  const dx=p.x-D.x,dz=p.z-D.z,an=Math.atan2(dx,dz)-D.yaw,w=Math.atan2(Math.sin(an),Math.cos(an)),d=Math.hypot(dx,dz);if(Math.abs(w)<1.7&&D.st!='capek'&&D.st!='pusing'){const g=D.yaw+(w>0?1:-1)*2.5,R=4.5;i.mx=0;go([D.x+Math.sin(D.yaw+w+(w>0?.7:-.7))*Math.max(R,d*.8),Math.max(t[1],9),D.z+Math.cos(D.yaw+w+(w>0?.7:-.7))*Math.max(R,d*.8)]);return i}go(t);i.act=1;if(p.cd<=0&&r()<.02*k)i.skill=1;return i}
 if(st.sc==3){if(st.ph=='tanya')return i;go(st.target());i.act=1;return i}
 if(st.sc==4){const t=st.target();const C=st.C;if(C&&Math.hypot(C.x-p.x,C.y-p.y)<2.8&&C.cool<.5&&k>.6&&!a&&p.z<14){i.mz=1;i.mx=p.x>C.x?.8:-.8;return i}go(t);i.act=1;return i}
 if(st.sc==5){const d=Math.hypot(D.x-p.x,D.z-p.z);const t=[-12.7,2.6,13.2];if(D.st=='capek'||D.st=='pusing'){if(d<7)lari(D.x,10,D.z);return i}if(d>12&&D.st!='kejar'&&D.st!='serang'){go([D.x+2,11,D.z+2]);return i}if(D.st=='cari'){if(r()<.05)i.tap=1;return i}if(d>15)return i;go(t);if(r()<.02)i.tap=1;return i}
 return i}

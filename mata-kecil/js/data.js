// SKALA: 1 satuan = 10 cm. Pak Darto 1,62 m. Semua hewan memakai ukuran aslinya.
// sp laju, R jari-jari badan, pick jarak ambil, go jarak sampai, cam jarak kamera, haz jari-jari bahaya
export const PHY={nyamuk0:{sp:1.7,R:.04,pick:.2,go:.5,cam:.34},nyamuk1:{sp:5.5,R:.05,pick:.5,go:2,cam:.5},semut0:{sp:1.3,R:.05,pick:.22,go:.55,cam:.46},semut1:{sp:1.4,R:.05,pick:.22,go:.55,cam:.48},
 ikan0:{sp:4.4,R:.12,pick:.5,go:2.4,cam:1.3},ikan1:{sp:5.5,R:.15,pick:.55,go:2.4,cam:1.5},capung0:{sp:2.4,R:.12,pick:.42,go:1,cam:1.1},capung1:{sp:13,R:.25,pick:.95,go:2.6,cam:2.1}};
export const phy=a=>PHY[a.kind+(a.stage?1:0)];
// Data dunia & isi cerita. Teks selalu [Indonesia, English].
export const KINDS=['nyamuk','semut','ikan','capung'];
export const WORLD={x0:-60,x1:60,z0:-34,z1:82,roof:24};
const w=(x0,x1,z0,z1,y0=0,y1=24)=>({x0,x1,y0,y1,z0,z1,wall:1});
const s=(id,x0,x1,z0,z1,h,y0=0,o)=>({id,x0,x1,y0,y1:h,z0,z1,...o});
const c=(id,x,z,r,h,y0=0,o)=>({id,x0:x-r,x1:x+r,z0:z-r,z1:z+r,y0,y1:h,cx:x,cz:z,r,...o}),NC={nc:1};
export const SOLIDS=[
 w(-41,-40,-35,11),w(24,25,-35,11),w(-41,25,-35,-34),
 w(-41,-32,10,11),w(-32,-20,10,11,0,9),w(-32,-20,10,11,18,24),w(-20,2,10,11),w(2,12,10,11,18,24),w(12,25,10,11),
 w(-10.5,-9.5,-34,-6),w(-10.5,-9.5,-6,2,18,24),w(-10.5,-9.5,2,10),
 w(-10,2,-16.5,-15.5),w(2,10,-16.5,-15.5,18,24),w(10,24,-16.5,-15.5),
 s('atap',-44,28,-36,12,70,24,NC),s('kasur',-38,-20,-32,-20,4.5),s('lemari',-18,-11.2,-33.5,-28,17),s('meja',-39.5,-33,2,9.5,8),
 s('kompor',11.7,23.9,-15.5,-8.9,9),s('tungku',17.1,20.5,-15.5,-12,11.2,9,NC),c('kaleng',12.9,-14.2,.95,11.4,9,NC),c('toples',22.9,-9.9,.8,10.8,9),s('kulkas',17,23.8,3,9.6,17),s('rak',-9.2,-4,-15.2,-11,10),s('bangku',-4,1,-9,-4,5),
 s('kloset',-8,-3,-32,-27,5),
 s('bakS',11.6,23.8,-25,-24.4,9),s('bakW',11.6,12.2,-33.8,-24.4,9),
 c('pohon',-30,45,2.6,60,0,NC),s('gerobak',-50,-36,62,72,12,2.5,NC),s('roda',-48.6,-44.4,61.2,62,4.3,0,NC),s('roda',-41.6,-37.4,61.2,62,4.3,0,NC),s('roda',-48.6,-44.4,72,72.8,4.3,0,NC),s('roda',-41.6,-37.4,72,72.8,4.3,0,NC),c('sari',8,54,1.5,6.8,0,NC),s('kakisari',5.6,10.4,51.4,54,1.9,0,NC),c('pakrt',50,12.2,1.35,17.2,0,NC),
 c('batu1',-11.5,60,2.6,2.4,0,NC),c('batu2',48.5,38.5,2.6,3,0,NC),c('pot1',-22,14,1.95,3.6,0,NC),c('pot2',17,14,1.95,3.6,0,NC),c('tong',33,13.5,1.75,3.4,0,NC)];
// wilayah renang
export const SWIM=[{id:'bak',x0:12.6,x1:23.4,y0:.8,y1:7.8,z0:-33.4,z1:-25.4,top:8.2},
 {id:'got',x0:-58,x1:55.5,y0:-5.4,y1:-1.3,z0:18.7,z1:25.3,top:-1},
 {id:'terusan',x0:22.5,x1:27.5,y0:-5.4,y1:-1.3,z0:25.2,z1:42.2,top:-1},
 {id:'kolam',x0:14.5,x1:43.5,y0:-5.4,y1:-1.3,z0:42.1,z1:63.5,top:-1}];
export const isPit=(x,z)=>(x>-59&&x<56.2&&z>18&&z<26)||(x>22&&x<28&&z>=26&&z<42)||(x>14&&x<44&&z>=42&&z<64);
export const onBridge=(x,z)=>x>-6&&x<6&&z>17&&z<27;
export const ZONES={kamar:[-40,-10,-34,10.5],dapur:[-10,24,-16,10.5],mandi:[-10,24,-34,-16],teras:[-60,60,10.5,22],taman:[-60,60,22,82],
 got:[-59,56,18,25.25],terusan:[22,28,25.25,42.15],kolam:[14,44,42.15,64],bak:[12,24,-34,-25]};
// a,b, x,z,y, sumbu lintas, setengah lebar, mode
export const LINKS=[['kamar','dapur',-10,-2,11,'x',3.2,'wf'],['mandi','dapur',6,-16,11,'z',3.2,'wf'],['dapur','teras',7,10.5,11,'z',4,'wf'],
 ['kamar','teras',-26,10.5,13.5,'z',5,'f'],['teras','taman',0,22,9,'z',4.5,'w'],['teras','taman',null,22,9,'z',99,'f'],
 ['got','terusan',25,25.25,-3.3,'z',1.8,'s'],['terusan','kolam',25,42.15,-3.3,'z',1.8,'s']];
export const P={market:[9,0,27.9],grate:[50,-3,22],nest:[14.8,9,-15.25],bin:[50.3,0,15.1]};
export const ITEMS={gula:['Gula','Sugar','#fff3d6'],embun:['Embun','Dew','#9fe3ff'],serbuk:['Serbuk sari','Pollen','#ffc93c'],lumut:['Lumut','Moss','#7cc36a'],logam:['Kepingan logam','Metal bit','#c9d2d9'],madu:['Madu','Honey','#f29f05']};
export const SPEC={
 nyamuk:{name:['Nyamuk','Mosquito'],hero:['Nyi Ngung','Nyi Ngung'],role:['Penyusup senyap','Silent infiltrator'],sense:['Melihat panas tubuh','Sees body heat'],skill:['Senyap','Hush'],
  item:'embun',start:[18,4.6,-28],stages:[['Jentik','Larva'],['Nyamuk muda','Young mosquito'],['Nyamuk dewasa','Adult'],['Sesepuh Malam','Night Elder']],
  intro:['Kamu lahir di bathtub yang airnya lupa dibuang. Dunia ini berdinding keramik, dan langitnya lampu LED.','You hatch in a bathtub nobody drained. Your world has ceramic walls, and its sky is an LED lamp.'],
  fact:['Hanya nyamuk betina yang menggigit: ia butuh protein darah untuk telurnya. Menguras dan menutup bak air memutus siklus DBD.','Only female mosquitoes bite: they need blood protein for eggs. Draining and covering water tubs breaks the dengue cycle.']},
 semut:{name:['Semut','Ant'],hero:['Mandor Rang','Foreman Rang'],role:['Pengangkut perkasa','Mighty hauler'],sense:['Mencium jejak','Smells trails'],skill:['Jejak Bau','Scent Trail'],
  item:'gula',start:[15.2,9,-11.6],stages:[['Pekerja','Worker'],['Pengangkut','Hauler'],['Prajurit','Soldier'],['Mandor Koloni','Colony Foreman']],
  intro:['Ratu lapar, lumbung kosong. Di atas tebing kompor, butiran gula berkilau seperti salju.','The queen is hungry and the larder is empty. On the stove cliff, sugar glitters like snow.'],
  fact:['Semut meninggalkan feromon di jalan pulang. Makin banyak yang lewat, makin kuat jejaknya, tanpa ada pemimpin yang menyuruh.','Ants lay pheromones on the way home. The more that pass, the stronger the trail, with no leader giving orders.']},
 ikan:{name:['Ikan cere','Mosquitofish'],hero:['Si Cere','Cere'],role:['Penjelajah got','Gutter explorer'],sense:['Merasakan getaran','Feels vibrations'],skill:['Semburan','Burst'],
  item:'lumut',start:[-50,-3,22],stages:[['Burayak','Fry'],['Cere muda','Young fish'],['Cere dewasa','Adult'],['Pemimpin Kawanan','School Leader']],
  intro:['Orang menyebutnya got. Kamu menyebutnya rumah. Tapi belakangan, arusnya berhenti.','People call it a gutter. You call it home. But lately, the current has stopped.'],
  fact:['Ikan cere memakan jentik nyamuk dan tahan di air miskin oksigen. Tapi ia ikan pendatang, jadi jangan dilepas ke danau alami.','Mosquitofish eat larvae and survive low-oxygen water. But they are an introduced species, so never release them into natural lakes.']},
 capung:{name:['Capung','Dragonfly'],hero:['Jenderal Sayap','General Sayap'],role:['Pemburu langit','Sky hunter'],sense:['Pandangan hampir 360°','Near-360° vision'],skill:['Sambar','Strike'],
  item:'serbuk',start:[29,-3.6,52],stages:[['Nimfa','Nymph'],['Capung muda','Young dragonfly'],['Pemburu','Hunter'],['Jenderal Langit','Sky General']],
  intro:['Bertahun-tahun kamu merangkak di dasar kolam, mendengar cerita tentang langit. Hari ini, batang teratai memanggil.','For ages you crawled the pond floor, hearing stories of the sky. Today, the lotus stem is calling.'],
  fact:['Capung adalah salah satu pemburu terbaik di alam: sebagian besar sergapannya berhasil. Kehadirannya sering menandakan air yang cukup bersih.','Dragonflies are among nature\'s best hunters: most of their ambushes succeed. They often signal reasonably clean water.']}};
// t: collect | hunt | goto | bite | deliver | rings | trade
export const CHAIN={
 nyamuk:[{t:'collect',k:'mikroba',n:12,evo:1,x:['Makan plankton di bak','Eat plankton in the tub'],h:['Awas bayangan spons!','Watch for the sponge\'s shadow!']},
  {t:'goto',to:[-26,10,-6],x:['Terbang ke kamar Pak Darto','Fly to Pak Darto\'s bedroom'],h:['Tombol ▲▼ untuk naik turun','Use ▲▼ to rise and sink']},
  {t:'bite',n:5,evo:2,x:['Hinggap dan isap di titik panas','Land and sip at the hot spots'],h:['Tahan AKSI. Lepas sebelum dia sadar!','Hold ACT. Let go before he notices!']},
  {t:'collect',k:'embun',n:7,x:['Kumpulkan embun di taman','Gather dew in the garden'],h:['Keluar lewat jendela kamar','Leave through the bedroom window']},
  {t:'trade',n:1,x:['Barter di Pasar Bawah Jembatan','Barter at the Under-Bridge Market'],h:['Bukan semua musuh, kok','Not everyone is an enemy']}],
 semut:[{t:'deliver',k:'gula',n:5,to:P.nest,evo:1,x:['Angkut gula ke sarang','Haul sugar to the nest'],h:['Butiran besar di meja dapur. Awas jari!','Big grains on the counter. Mind the fingers!']},
  {t:'goto',to:[22.9,10.8,-9.9],x:['Panjat toples gula','Climb the sugar jar'],h:['Jalan ke arah kaca, kamu akan memanjat','Walk into the glass and you will climb']},
  {t:'deliver',k:'remah',n:4,to:[-33.5,0,59],evo:2,x:['Selamatkan remah roti dari taman','Rescue bread crumbs from the garden'],h:['Jauh? Panggil Kak Pipit!','Too far? Call Kak Pipit!']},
  {t:'collect',k:'logam',n:6,x:['Cari kepingan logam','Find metal bits'],h:['Kilaunya di sekitar kedai kopi','They glint around the coffee trailer']},
  {t:'trade',n:1,x:['Barter di Pasar Bawah Jembatan','Barter at the Under-Bridge Market'],h:['Gulamu laris di sana','Your sugar sells well there']}],
 ikan:[{t:'collect',k:'jentik',n:12,evo:1,x:['Makan jentik di got','Eat larvae in the gutter'],h:['Lele tua berpatroli. Jaga jarak!','An old catfish patrols. Keep away!']},
  {t:'goto',to:[30,-3,52],x:['Cari terusan menuju kolam','Find the channel to the pond'],h:['Air lebih jernih di sana','The water is clearer there']},
  {t:'collect',k:'lumut',n:8,evo:2,x:['Kumpulkan lumut di dasar kolam','Gather moss from the pond floor'],h:['Tombol ▼ untuk menyelam','Use ▼ to dive']},
  {t:'rings',n:8,pts:[[25,-3,34],[20,-2,22],[5,-4,22],[-12,-2,20.5],[-28,-4,23.5],[-44,-2.5,22],[-30,-4.6,20.5],[2,-2.4,23.5]],x:['Uji arus: lewati 8 gelembung','Test the current: pass 8 bubbles'],h:['Pakai Semburan!','Use Burst!']},
  {t:'trade',n:1,x:['Barter di Pasar Bawah Jembatan','Barter at the Under-Bridge Market'],h:['Lapaknya sampai ke tepi air','The stalls reach the water\'s edge']}],
 capung:[{t:'collect',k:'jentik2',n:10,evo:1,x:['Buru jentik di dasar kolam','Hunt larvae on the pond floor'],h:['Awas lidah katak!','Watch out for the frog\'s tongue!']},
  {t:'rings',n:8,pts:[[30,6,55],[10,10,66],[-14,12,60],[-36,9,54],[-22,9,38],[-44,13,30],[-10,16,26],[8,7,40]],evo:2,x:['Penerbangan pertama: lewati 8 cincin','First flight: pass 8 rings'],h:['Lihat ke bawah. Itu rumahmu dulu.','Look down. That was your home.']},
  {t:'hunt',k:'agas',n:10,x:['Buru kawanan agas','Hunt the gnat swarm'],h:['Dekati lalu SAMBAR','Get close, then STRIKE']},
  {t:'collect',k:'serbuk',n:7,x:['Kumpulkan serbuk sari','Gather pollen'],h:['Bunga bersinar di taman','Flowers glow in the garden']},
  {t:'trade',n:1,x:['Barter di Pasar Bawah Jembatan','Barter at the Under-Bridge Market'],h:['Semua hewan damai di sana','All animals keep the peace there']}]};
const cl=(cx,cy,cz,rx,ry,rz,n,sd)=>Array.from({length:n},(_,i)=>{const f=k=>{const v=Math.sin(sd*91.7+i*12.9+k*78.2)*43758.5;return (v-Math.floor(v))*2-1};return[cx+f(1)*rx,cy+f(2)*ry,cz+f(3)*rz]});
export const FOOD={mikroba:cl(18,4.6,-28.6,2.1,1,1.6,14,1),embun:[[-18,3,34],[-24,3.4,40],[-10,3,46],[2,3.2,62],[-38,3,54],[-6,3,70],[12,3,74],[-20,3,68],[-46,3,40]],
 gula:[[15.8,9,-10.2],[13.3,9,-10.6],[16.3,9,-13.4],[18.6,9,-10.4],[14.5,9,-9.5],[20.7,9,-10.6]],remah:[[-32.6,0,57.3],[-34.9,0,56.9],[-31.4,0,60],[-35.5,0,59.9],[-33,0,61.6]],
 logam:[[-37,0,60.3],[-38.5,0,59.5],[-35.8,0,62.9],[-37.4,0,63.8],[-36.2,0,61],[-39.2,0,64.8],[-35.1,0,60.6]],
 jentik:cl(-34,-3.2,22,17,1.5,2.6,14,4),lumut:cl(29,-5,53,12,.3,9,10,5),jentik2:cl(29,-4.3,52,5,.8,4,12,6),agas:cl(-8,9,54,22,4,15,9,7),
 serbuk:[[-16,4.6,36],[-22,5,48],[-4,4.8,64],[4,4.6,72],[-36,4.8,50],[-12,4.8,74],[-48,5,48],[14,4.6,70]]};
export const SECRETS=[{id:'koin',x:['Jadi yang terkaya: pungut 3 koin liar','Be the richest: grab 3 stray coins'],n:3},{id:'mulus',x:['Tidak terluka sama sekali','Take no damage at all'],n:0},{id:'jahil',x:['Pakai kemampuan 5 kali','Use your skill 5 times'],n:5}];
export const QT={ // titik tugas quest Got Mampet
 semut:[[48.5,0,16.1],[49.5,0,16.9],[51.8,0,16.4],[52.3,0,15.3]],ikan:[[52,-4,20],[54,-2.4,22],[53,-4.5,24],[50,-2.5,24.6]],
 capung:[[45,6,21],[49,8,24],[53,7,19.5],[55,9,23]],nyamuk:[[48.3,15.7,12.3],[50,15.9,13.9],[51.7,15.7,12.3],[50,17.6,12.3]]};
export const QX={semut:['Angkut serpihan ke daun pengangkut','Haul scraps to the carrying leaf'],ikan:['Lepas simpul plastik di bawah air','Untie plastic knots underwater'],capung:['Putuskan benang layangan','Snap the kite strings'],nyamuk:['Alihkan Pak RT dengan dengungan','Distract Pak RT by buzzing']};
export const TRADERS=[{n:'Melati',c:'ID',a:'lebah',give:'madu',gn:1,want:'gula',wn:2},{n:'Bang Capit',c:'ID',a:'kepiting',give:'lumut',gn:2,want:'embun',wn:2},{n:'Kak Pipit',c:'ID',a:'burung',give:'serbuk',gn:2,want:'lumut',wn:2},{n:'Pak Lurah Rang',c:'ID',a:'semut',give:'embun',gn:2,want:'serbuk',wn:2}];
export const HATS=[{id:'helm',x:['Helm ojol','Ojol helmet'],c:40},{id:'caping',x:['Caping','Farmer hat'],c:30},{id:'peci',x:['Peci','Peci cap'],c:25},{id:'mahkota',x:['Mahkota tutup botol','Bottle-cap crown'],c:80}];
export const BRANCH=[{id:'senyap',x:['Senyap','Stealth'],d:['Bahaya lebih jarang mengincarmu','Dangers target you less often']},{id:'cepat',x:['Cepat','Swift'],d:['Bergerak 20% lebih cepat','Move 20% faster']},{id:'pemandu',x:['Pemandu','Guide'],d:['Teman bekerja 40% lebih cepat','Teammates work 40% faster']}];
export const CHAT=[['Ikut aku!','Follow me!','ついてきて！','¡Sígueme!'],['Tolong!','Help!','助けて！','¡Ayuda!'],['Mau tukar?','Want to trade?','交換する？','¿Cambiamos?'],['Mantap!','Nice one!','いいね！','¡Genial!'],['Hati-hati!','Be careful!','気をつけて！','¡Cuidado!'],['Terima kasih','Thank you','ありがとう','Gracias']];
// Quest 2: Malam Fogging. home = tempat aman utama, safe = tempat berlindung, kids = anak yang tersesat
const AIR={home:[-26.5,9,49.5],safe:[[-43,14,67],[-26,13.5,11],[3,2.6,31.5],[20,7,39]],kids:[[-16,4.6,36],[-37,5,54],[4,4.8,72],[14,4.8,69],[-12,5,74],[-48,5,46],[34,5,70]]};
const AIRK={home:[-26.3,9,49.6],safe:[[-30.5,5,60],[-18,4,38],[-37,7,40]],kids:[[-16,4.9,36.4],[-22,5.3,48.4],[-36,5.1,50.4],[-14,3.6,54],[-24,3.4,60],[-40,4,45],[-12,3.6,46]],r:2.5};
AIR.r=3.3;
export const FOG={nyamuk:AIRK,capung:AIR,semut:{r:.9,home:[-33.5,0,59],safe:[[-31,0,55.6],[-36.6,0,60.6],[-30.2,0,60.2]],kids:[[-32.4,0,56.2],[-35.4,0,56],[-37.4,0,58.4],[-29.5,0,57.6],[-32,0,61.4],[-35,0,62.4],[-29.2,0,54.4]]},
 ikan:{r:2.6,home:[25,-4,34],safe:[[0,-4.4,22],[44,-4.6,20],[33,-4.8,56]],kids:[[37,-3,50],[40,-4,61],[18,-3,46],[13,-4,20],[7,-2.5,24],[-8,-3,22],[40,-3.4,23]]}};

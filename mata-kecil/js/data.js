// Data dunia & isi cerita. Teks selalu [Indonesia, English].
export const KINDS=['nyamuk','semut','ikan','capung'];
export const WORLD={x0:-60,x1:60,z0:-34,z1:82,roof:24};
const w=(x0,x1,z0,z1,y0=0,y1=24)=>({x0,x1,y0,y1,z0,z1,wall:1});
const s=(id,x0,x1,z0,z1,h)=>({id,x0,x1,y0:0,y1:h,z0,z1});
export const SOLIDS=[
 w(-41,-40,-35,11),w(24,25,-35,11),w(-41,25,-35,-34),
 w(-41,-32,10,11),w(-32,-20,10,11,0,9),w(-32,-20,10,11,18,24),w(-20,2,10,11),w(2,12,10,11,18,24),w(12,25,10,11),
 w(-10.5,-9.5,-34,-6),w(-10.5,-9.5,-6,2,18,24),w(-10.5,-9.5,2,10),
 w(-10,2,-16.5,-15.5),w(2,10,-16.5,-15.5,18,24),w(10,24,-16.5,-15.5),
 s('kasur',-38,-20,-32,-20,4.5),{id:'perut',x0:-32.6,x1:-27.6,y0:4.5,y1:7.2,z0:-26.3,z1:-23.7},s('lemari',-18,-11.2,-33.5,-28,17),s('meja',-39.5,-33,2,9.5,8),
 s('kompor',12,23.8,-15,-9,9),s('kulkas',17,23.8,3,9.6,17),s('rak',-9.2,-4,-15.2,-11,10),s('bangku',-4,1,-9,-4,5),
 s('kloset',-8,-3,-32,-27,5),
 s('bakS',11.6,23.8,-25,-24.4,9),s('bakW',11.6,12.2,-33.8,-24.4,9),
 s('pohon',-32,-28,43,47,40),s('gerobak',-50,-36,62,72,12),s('sari',5,11,51,57,9),s('pakrt',48.5,51.5,10.8,13.6,17),
 s('batu1',-14,-9,58,62,2.5),s('batu2',46,51,36,41,3),s('pot1',-24,-20,12,16,4),s('pot2',15,19,12,16,4)];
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
export const P={market:[5,0,31],grate:[50,-3,22],nest:[-7,0,7.5],bin:[33,0,13.5]};
export const ITEMS={gula:['Gula','Sugar','#fff3d6'],embun:['Embun','Dew','#9fe3ff'],serbuk:['Serbuk sari','Pollen','#ffc93c'],lumut:['Lumut','Moss','#7cc36a'],logam:['Kepingan logam','Metal bit','#c9d2d9'],madu:['Madu','Honey','#f29f05']};
export const SPEC={
 nyamuk:{name:['Nyamuk','Mosquito'],hero:['Nyi Ngung','Nyi Ngung'],role:['Penyusup senyap','Silent infiltrator'],sense:['Melihat panas tubuh','Sees body heat'],skill:['Senyap','Hush'],
  item:'embun',sp:[7,10],start:[18,4,-29],stages:[['Jentik','Larva'],['Nyamuk muda','Young mosquito'],['Nyamuk dewasa','Adult'],['Sesepuh Malam','Night Elder']],
  intro:['Kamu lahir di bak mandi yang lupa dikuras. Dunia ini berdinding keramik, dan langitnya sebuah gayung.','You hatch in a bathtub nobody drained. Your world has ceramic walls, and its sky is a water scoop.'],
  fact:['Hanya nyamuk betina yang menggigit: ia butuh protein darah untuk telurnya. Menguras dan menutup bak air memutus siklus DBD.','Only female mosquitoes bite: they need blood protein for eggs. Draining and covering water tubs breaks the dengue cycle.']},
 semut:{name:['Semut','Ant'],hero:['Mandor Rang','Foreman Rang'],role:['Pengangkut perkasa','Mighty hauler'],sense:['Mencium jejak','Smells trails'],skill:['Jejak Bau','Scent Trail'],
  item:'gula',sp:[8.5,8.5],start:[-6,0,3],stages:[['Pekerja','Worker'],['Pengangkut','Hauler'],['Prajurit','Soldier'],['Mandor Koloni','Colony Foreman']],
  intro:['Ratu lapar, lumbung kosong. Di atas tebing kompor, butiran gula berkilau seperti salju.','The queen is hungry and the larder is empty. On the stove cliff, sugar glitters like snow.'],
  fact:['Semut meninggalkan feromon di jalan pulang. Makin banyak yang lewat, makin kuat jejaknya, tanpa ada pemimpin yang menyuruh.','Ants lay pheromones on the way home. The more that pass, the stronger the trail, with no leader giving orders.']},
 ikan:{name:['Ikan cere','Mosquitofish'],hero:['Si Cere','Cere'],role:['Penjelajah got','Gutter explorer'],sense:['Merasakan getaran','Feels vibrations'],skill:['Semburan','Burst'],
  item:'lumut',sp:[9,9],start:[-50,-3,22],stages:[['Burayak','Fry'],['Cere muda','Young fish'],['Cere dewasa','Adult'],['Pemimpin Kawanan','School Leader']],
  intro:['Orang menyebutnya got. Kamu menyebutnya rumah. Tapi belakangan, arusnya berhenti.','People call it a gutter. You call it home. But lately, the current has stopped.'],
  fact:['Ikan cere memakan jentik nyamuk dan tahan di air miskin oksigen. Tapi ia ikan pendatang, jadi jangan dilepas ke danau alami.','Mosquitofish eat larvae and survive low-oxygen water. But they are an introduced species, so never release them into natural lakes.']},
 capung:{name:['Capung','Dragonfly'],hero:['Jenderal Sayap','General Sayap'],role:['Pemburu langit','Sky hunter'],sense:['Pandangan hampir 360°','Near-360° vision'],skill:['Sambar','Strike'],
  item:'serbuk',sp:[7.5,14],start:[30,-3,55],stages:[['Nimfa','Nymph'],['Capung muda','Young dragonfly'],['Pemburu','Hunter'],['Jenderal Langit','Sky General']],
  intro:['Bertahun-tahun kamu merangkak di dasar kolam, mendengar cerita tentang langit. Hari ini, batang teratai memanggil.','For ages you crawled the pond floor, hearing stories of the sky. Today, the lotus stem is calling.'],
  fact:['Capung adalah salah satu pemburu terbaik di alam: sebagian besar sergapannya berhasil. Kehadirannya sering menandakan air yang cukup bersih.','Dragonflies are among nature\'s best hunters: most of their ambushes succeed. They often signal reasonably clean water.']}};
// t: collect | hunt | goto | bite | deliver | rings | trade
export const CHAIN={
 nyamuk:[{t:'collect',k:'mikroba',n:12,evo:1,x:['Makan plankton di bak','Eat plankton in the tub'],h:['Awas bayangan gayung!','Watch for the scoop\'s shadow!']},
  {t:'goto',to:[-26,12,4],x:['Terbang ke kamar Pak Darto','Fly to Pak Darto\'s bedroom'],h:['Tombol ▲▼ untuk naik turun','Use ▲▼ to rise and sink']},
  {t:'bite',n:5,evo:2,x:['Hinggap dan isap di titik panas','Land and sip at the hot spots'],h:['Tahan AKSI. Lepas sebelum dia sadar!','Hold ACT. Let go before he notices!']},
  {t:'collect',k:'embun',n:7,x:['Kumpulkan embun di taman','Gather dew in the garden'],h:['Keluar lewat jendela kamar','Leave through the bedroom window']},
  {t:'trade',n:1,x:['Barter di Pasar Bawah Jembatan','Barter at the Under-Bridge Market'],h:['Bukan semua musuh, kok','Not everyone is an enemy']}],
 semut:[{t:'deliver',k:'gula',n:5,to:P.nest,evo:1,x:['Angkut gula ke sarang','Haul sugar to the nest'],h:['Panjat lemari kompor. Awas sandal!','Climb the stove cabinet. Mind the sandal!']},
  {t:'goto',to:[-12,0,14],x:['Jelajahi teras luar','Scout the front terrace'],h:['Ikuti panah emas','Follow the golden arrow']},
  {t:'deliver',k:'remah',n:4,to:[0,0,14],evo:2,x:['Selamatkan remah roti dari taman','Rescue bread crumbs from the garden'],h:['Jembatan satu-satunya jalan','The bridge is the only way']},
  {t:'collect',k:'logam',n:6,x:['Cari kepingan logam','Find metal bits'],h:['Kilaunya di sekitar gerobak','They glint around the food cart']},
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
export const FOOD={mikroba:cl(18,4.3,-29.4,4.8,2.9,3.4,12,1),embun:[[-18,3,34],[-24,3.4,40],[-10,3,46],[2,3.2,62],[-38,3,54],[-6,3,70],[12,3,74],[-20,3,68],[-46,3,40]],
 gula:[[14,9,-12],[16.5,9,-10.4],[19,9,-13.4],[21.5,9,-11],[15,9,-14],[22.5,9,-13.6]],remah:[[-6,0,40],[-14,0,50],[2,0,46],[-20,0,60],[-2,0,58]],
 logam:[[-34,0,60],[-33,0,70],[-44,0,58],[-52,0,66],[-38,0,76],[-28,0,66],[-46,0,76]],
 jentik:cl(-30,-3.2,22,24,1.7,2.8,12,4),lumut:cl(29,-5,53,12,.3,9,10,5),jentik2:cl(29,-4.2,53,12,1,9,10,6),agas:cl(-8,9,54,22,4,15,9,7),
 serbuk:[[-16,4.6,36],[-22,5,48],[-4,4.8,64],[4,4.6,72],[-36,4.8,50],[-12,4.8,74],[-48,5,48],[14,4.6,70]]};
export const SECRETS=[{id:'koin',x:['Jadi yang terkaya: pungut 3 koin liar','Be the richest: grab 3 stray coins'],n:3},{id:'mulus',x:['Tidak terluka sama sekali','Take no damage at all'],n:0},{id:'jahil',x:['Pakai kemampuan 5 kali','Use your skill 5 times'],n:5}];
export const QT={ // titik tugas quest Got Mampet
 semut:[[43,0,16],[46,0,16.6],[54,0,15.6],[57,0,16.4]],ikan:[[52,-4,20],[54,-2.4,22],[53,-4.5,24],[50,-2.5,24.6]],
 capung:[[45,6,21],[49,8,24],[53,7,19.5],[55,9,23]],nyamuk:[[47.2,15.4,12.2],[50,16,15.6],[52.8,15.4,12.2],[50,18.6,12.2]]};
export const QX={semut:['Angkut sampah ke tong','Haul litter to the bin'],ikan:['Lepas simpul plastik di bawah air','Untie plastic knots underwater'],capung:['Putuskan benang layangan','Snap the kite strings'],nyamuk:['Alihkan Pak RT dengan dengungan','Distract Pak RT by buzzing']};
export const TRADERS=[{n:'Melati',c:'ID',a:'lebah',give:'madu',gn:1,want:'gula',wn:2},{n:'Bang Capit',c:'ID',a:'kepiting',give:'lumut',gn:2,want:'embun',wn:2},{n:'Kak Pipit',c:'ID',a:'burung',give:'serbuk',gn:2,want:'lumut',wn:2},{n:'Pak Lurah Rang',c:'ID',a:'semut',give:'embun',gn:2,want:'serbuk',wn:2}];
export const HATS=[{id:'helm',x:['Helm ojol','Ojol helmet'],c:40},{id:'caping',x:['Caping','Farmer hat'],c:30},{id:'peci',x:['Peci','Peci cap'],c:25},{id:'mahkota',x:['Mahkota tutup botol','Bottle-cap crown'],c:80}];
export const BRANCH=[{id:'senyap',x:['Senyap','Stealth'],d:['Bahaya lebih jarang mengincarmu','Dangers target you less often']},{id:'cepat',x:['Cepat','Swift'],d:['Bergerak 20% lebih cepat','Move 20% faster']},{id:'pemandu',x:['Pemandu','Guide'],d:['Teman bekerja 40% lebih cepat','Teammates work 40% faster']}];
export const CHAT=[['Ikut aku!','Follow me!','ついてきて！','¡Sígueme!'],['Tolong!','Help!','助けて！','¡Ayuda!'],['Mau tukar?','Want to trade?','交換する？','¿Cambiamos?'],['Mantap!','Nice one!','いいね！','¡Genial!'],['Hati-hati!','Be careful!','気をつけて！','¡Cuidado!'],['Terima kasih','Thank you','ありがとう','Gracias']];

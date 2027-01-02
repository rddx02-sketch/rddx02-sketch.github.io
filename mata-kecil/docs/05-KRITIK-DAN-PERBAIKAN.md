# Kritik dan perbaikan

Yang dilakukan: **1000 permainan penuh otomatis** oleh pemain buatan dengan kemampuan acak, ditambah pemeriksaan gambar layar dan uji sentuh. Ini bukan 1000 kritik tertulis, dan bukan pengganti pemain manusia.

## Hasil 1000 permainan
```
hewan  | tamat | waktu dtk p10/50/90 | pingsan rata | quest | bintang | koin | level
nyamuk  250/250 139/151/165 0.14 45/58/60 2.77 206/231/256 11/11/11 | per misi 11/13/16  10/12/14  21/22/25  30/35/43  10/12/15
semut   250/250 129/141/154 0.02 37/47/49 3.00 222/244/268 11/11/11 | per misi 35/41/47  11/13/18  20/23/28  10/13/18  4/4/5
ikan    250/250 113/125/140 0.02 50/62/65 3.00 198/224/258 11/11/11 | per misi 11/12/15  13/15/19  8/9/10  24/29/35  0/1/1
capung  250/250 112/123/133 0.05 45/58/61 3.00 206/226/256 11/12/12 | per misi 12/14/16  15/17/20  16/16/18  12/14/17  4/5/6
fogging malam 1 nyamuk  250 waktu 43/62/86 selamat 6.00/6 bintang 2.96 pingsan 0.00
fogging malam 2 nyamuk  250 waktu 54/59/76 selamat 5.79/6 bintang 2.79 pingsan 0.00
fogging malam 1 semut   250 waktu 44/62/86 selamat 5.99/6 bintang 2.96 pingsan 0.00
fogging malam 2 semut   250 waktu 54/59/76 selamat 5.92/6 bintang 2.92 pingsan 0.00
fogging malam 1 ikan    250 waktu 69/91/110 selamat 5.63/6 bintang 2.60 pingsan 0.01
fogging malam 2 ikan    250 waktu 76/76/80 selamat 4.22/6 bintang 1.57 pingsan 0.00
fogging malam 1 capung  250 waktu 44/62/86 selamat 6.00/6 bintang 2.91 pingsan 0.02
fogging malam 2 capung  250 waktu 56/76/78 selamat 5.65/6 bintang 2.65 pingsan 0.03
pemula: pingsan 0.16 mahir: 0.00
gagal {}
```
Waktu di atas adalah pemain buatan yang selalu tahu jalan. Manusia akan jauh lebih lama.

## Ditemukan dan diperbaiki
1. Misi terlalu singkat: jumlah tugas dinaikkan, jalur cincin diperpanjang dari 5 menjadi 8.
2. Quest gabungan selesai terlalu cepat: tempo teman bot diperlambat.
3. Bahaya hampir selalu meleset: bayangan kini menebak arah lari pemain.
4. Warna terlalu merah: cahaya dan warna ditata ulang, tekstur nyata dipasang.
5. Kamera mulai dari depan wajah hewan: kini dari belakang, menghadap tujuan.
6. Panah penunjuk pipih dan sulit dibaca: kini selalu menghadap kamera.
7. Pilar cahaya menutupi layar: ditipiskan dan memudar saat dekat.
8. Rumput menutupi semut: dipendekkan, jumlahnya ditambah.
9. Pak Darto tidak menyala di penglihatan panas: diperbaiki.
10. Hati, teks rahasia, dan tombol pesan saling menimpa: disusun ulang.
11. Partikel kotak: menjadi bulat lembut.
12. Teman bot menutupi kamera: disembunyikan bila terlalu dekat.
13. Hewan dan manusia tampak seperti mainan: 7 tokoh diganti model realistis.
14. Air terlalu oranye: pantulan diredam.
15. Saat menggigit, kamera bisa membelakangi Pak Darto: kini menoleh sendiri.
16. Lebah, kepiting, burung, lele, dan ojol masih seperti mainan: diganti model realistis, dan burung gereja ditambahkan di pagar serta tiang listrik.
17. Pedagang pasar gelap dan kepiting tertutup dagangan: cahaya lapak diperkuat, kepiting dan semut berdiri di atas peti.
18. Game terlalu mudah: Malam Fogging dibuat bertingkat. Rancangan pertamanya selalu menyelamatkan 6 dari 6 anak, jadi jumlah pengikut dikurangi, jeda asap dipendekkan, dan anak bisa hilang.
19. Di Malam Fogging, Sari masih duduk di taman padahal sakit, dan anak-anak menutupi kamera: diperbaiki.
20. **Skala salah**: nyamuk dulu setara 25 cm dibanding manusia. Semua hewan, makanan, koin, lapak, alat bahaya, motor, rumah, dan tiang listrik kini berukuran asli. Kamera, laju, tabrakan, dan jarak ambil disesuaikan.
21. Nyamuk menggigit dari jarak belasan sentimeter dan bisa menembus tubuh: permukaan tubuh Pak Darto kini dipetakan, hewan mendarat tepat di kulit.
22. Semut menembus toples, kaleng, dan tungku: kini benda padat, toples bisa dipanjat.
23. Terbang di atas rumah bisa tersedot menembus atap: ditutup.
24. Pesan evolusi hewan lama muncul setelah ganti hewan: diperbaiki.
25. Joystick, kemampuan, dan gambar bahaya lama terbawa ke permainan baru: direset.
26. Benda tugas di Got Mampet tidak terlihat (hanya titik): kini ada serpihan, tali plastik, benang, dan layangan.
27. Gerakan tersendat di layar 90/120 Hz: langkah waktu dihaluskan.
28. Tombol, pesan, dan bar saling menimpa di layar kecil dan mendatar: ditata ulang.
29. Bercak hitam di sirip ikan dan sayap burung yang aneh: diperbaiki.
30. Tanah dan kulit buram dari dekat: diberi rincian mikro dan pori-pori.

## Audit otomatis
Setiap bingkai diperiksa selama keempat hewan menamatkan kedua quest, ditambah kontrol acak di tiga ukuran layar: badan atau kamera menembus benda, hewan keluar layar, koin tak terjangkau, misi macet, dan tombol bertabrakan.

## Masih terbuka
- Belum dicoba manusia dan belum diukur di HP sungguhan.
- Lima misi awal tiap hewan masih mudah. Tantangan baru terasa di Malam Fogging.
- Jentik dan nimfa belum realistis.
- Peta baru rumah, teras, got, dan taman; kota Jakarta masih latar.

## Kritik pemain: membosankan dan terlalu kampung (2 Januari 2027)
- **Alur kosong:** daftar tugas nyamuk diganti lima adegan dengan ancaman, kejutan, dan pilihan yang berakibat. Perjalanan kosong antarruangan dipotong seperti film.
- **Manusia pasif:** Pak Darto sekarang bangun, melihat, mengejar, mengayun raket, kelelahan, dan merusak rumahnya sendiri.
- **Tampilan kampung:** rumah, perabot, pagar, kedai, tetangga, cakrawala, huruf, dan warna antarmuka diganti menjadi Jakarta modern.
- **Uji:** 200 permainan cerita oleh pemain buatan, semua tamat (`node tests/uji-malam.mjs`). Ini menguji apakah cerita bisa diselesaikan, bukan apakah seru.
- **Belum:** semut, ikan, dan capung masih memakai misi lama.

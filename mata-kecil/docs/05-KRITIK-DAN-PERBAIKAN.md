# Kritik dan perbaikan

Yang dilakukan: **1000 permainan penuh otomatis** oleh pemain buatan dengan kemampuan acak, ditambah pemeriksaan gambar layar dan uji sentuh. Ini bukan 1000 kritik tertulis, dan bukan pengganti pemain manusia.

## Hasil 1000 permainan
```
hewan  | tamat | waktu dtk p10/50/90 | pingsan rata | quest | bintang | koin | level
nyamuk  250/250 122/136/149 0.12 63/79/91 2.77 75/80/100 7/7/7 | per misi 6/7/8  6/6/8  17/17/20  17/20/25  4/5/7
semut   250/250 168/188/218 0.14 46/56/70 3.00 82/86/106 7/7/7 | per misi 48/54/67  4/4/6  35/41/53  15/19/23  7/10/15
ikan    250/250 101/116/130 0.01 62/79/91 3.00 100/116/136 7/7/7 | per misi 7/7/9  6/7/9  4/5/6  14/17/21  0/0/0
capung  250/250 124/139/150 0.00 63/79/89 3.00 80/80/100 7/7/7 | per misi 9/11/15  13/16/18  15/17/18  11/12/15  3/4/5
pemula: pingsan 0.16 mahir: 0.01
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

## Masih terbuka
- Belum dicoba manusia dan belum diukur di HP sungguhan.
- Tingkat kesulitan cenderung mudah: pemain buatan pemula pun jarang pingsan.
- Jentik dan nimfa belum realistis.
- Baru satu quest gabungan. Peta baru rumah, teras, got, dan taman; kota Jakarta masih latar.

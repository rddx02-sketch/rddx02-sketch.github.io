# Tokek Man 3D

Gim aksi 3D Tokek Man yang realistis. Terpisah dari gim lama di `tokek-man/`.

**Main di sini: https://rddx02-sketch.github.io/tokek-man-3d/** (HP, tablet, laptop, dan PC, tanpa pasang aplikasi)

## Misi 1: Hujan di Kota Gulita

Satu kota padam. Satu tokek terjaga. Patroli atap saat distrik pelabuhan padam, kejar truk di jalan tol, lalu bertarung di Dermaga 13. Kemajuan tersimpan di perangkat masing-masing.

**Tujuh Tokek:** tekan Serang tepat saat cincin menutup di tubuh lawan. Tiap ketukan tepat menambah satu bunyi tokek: ganjil untung, genap rugi. Bunyi ketujuh melepas sabetan ekor. Nilai akhir misi juga dihitung dalam tokek, dari 1 sampai 7. Enam bagian misi masing-masing punya satu tantangan; tiap tantangan yang berhasil menambah satu tokek.

**Tiga pilihan kekuatan:** sesudah atap pertama, sesudah menara radio, dan sebelum bos, pemain memilih satu dari tiga peningkatan.

**Takkan Padam:** di babak terakhir melawan Penjaga Dermaga, Tokek Man dijatuhkan, teringat Kakek, lalu bangkit saat bagian akhir lagu tema dinyanyikan.

## Sepuluh jejak dan buku sketsa

Sepuluh tanda kaki jingga tersembunyi di atap, di jalan, dan di dermaga. Mata tokek menyorotnya menembus tembok. Tiap jejak membuka satu halaman buku sketsa di menu: Tokek Man, motornya, Kai-02, keempat mobil, dan kedua robot.

## Patroli malam

Terbuka setelah Misi 1 tamat. Kota yang sama bebas dijelajahi, dengan tiga suar tiap malam: robot di atap, penjaga yang harus dilumpuhkan tanpa suara, cincin terbang, baterai untuk warung tenda, atau kucing oranye yang harus diantar pulang. Setiap malam susunannya berbeda.

| Tombol | HP | Laptop / PC |
| --- | --- | --- |
| Bergerak | Jempol kiri | W A S D |
| Melihat | Geser sisi kanan | Tetikus |
| Serang, tembak di motor | Serang | J atau klik kiri |
| Tangkis saat tanda biru | Tangkis | K atau klik kanan |
| Hindar saat segitiga merah | Hindar | C |
| Lompat, dua kali lompatan plasma, tahan melayang | Lompat | Spasi |
| Ledakan sonar, tahan di dermaga untuk Sonar Penghancur | Sonar | Q |
| Bilah besi: memutus serangan, meretakkan mata penjaga, menjatuhkan lampu | Bilah (mulai dari bioskop) | R |
| Mata tokek: melihat robot menembus tembok dan arah tujuan | Mata | Tab |
| Selip motor: tarik mundur sambil berbelok | Jempol kiri ke bawah | S sambil A atau D |
| Dorongan plasma di motor | Pacu | Shift |

Stik gim juga bisa dipakai. Di Pengaturan ada mutu gambar, bahasa (Indonesia atau Inggris), ukuran teks, kecerahan, dan pengurang kilat serta getaran.

Alamat tambahan: `?l=en` membuka versi bahasa Inggris, `?t=5` menampilkan tantangan "Temanmu dapat 5 tokek".

Petunjuk arah: denyut plasma jingga di kabel berlari ke tempat tujuan. Penanda wajik baru muncul setelah sepuluh detik tanpa kemajuan, atau saat Mata dipakai.

## Isi folder

| Bagian | Isi |
| --- | --- |
| `index.html`, `main.js` | Gim yang tayang |
| `src/` | Kode sumber. Bangun ulang dengan `npm install` lalu `npm run build` |
| `tex/`, `*.glb`, `*.bin`, `*.json`, `font/` | Tekstur, model 3D, gerakan, dan huruf |
| `suara/` | "Tujuh Tokek": suara asli tujuh detik (MP3, M4A) dan video tegaknya (`tujuh-tokek-tegak.mp4`); `padam.mp3`: potongan lagu "Takkan Padam" untuk babak terakhir |
| `buku/` | Halaman buku sketsa, versi ringan dari `character-sheet/` |
| `sampul.jpg`, `ikon.png`, `muat-*.webp` | Gambar saat tautan dibagikan, ikon, dan gambar halaman muat |

Kredit pihak ketiga: three.js (lisensi MIT), huruf Anton dan Barlow Condensed (SIL Open Font License), gerakan tubuh dari CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu, didanai NSF EIA-0196217), bentuk dasar wajah dari ICT-FaceKit (Copyright (c) 2020 USC Institute for Creative Technologies, lisensi MIT, teks lengkap di `lisensi/ICT-FaceKit.txt`).

## Character sheet

| File | Isi |
| --- | --- |
| `character-sheet/1-Tokek-Man.jpg` | Tokek Man: depan, 3/4, samping, belakang, detail |
| `character-sheet/2-Motor-Tokek.jpg` | Motor tempur |
| `character-sheet/3-Mobil-Tokek-Reli.jpg` | Mobil reli: banjir, gang, gunung |
| `character-sheet/4-Robot-Tokek.jpg` | Robot 4,5 meter yang dikendarai dari kokpit dada |
| `character-sheet/5-Mobil-Tokek-Sport-A.jpg` | Mobil sport ramping |
| `character-sheet/6-Mobil-Tokek-Sport-B.jpg` | Mobil sport lapis baja |
| `character-sheet/7-Mobil-Tokek-Mekanik.jpg` | Mobil persegi dengan senjata plasma dan lengan lipat |
| `character-sheet/8-Robot-Tokek-Raksasa.jpg` | Robot raksasa 6,75 meter, 1,5x robot pertama, dua jet plasma serong ke bawah untuk terbang |
| `character-sheet/9-Robot-Penjaga-Markas.jpg` | Kai-02: robot humanoid 1,9 meter, cerdas, penjaga markas |
| `character-sheet/10-Tokek-Man-Kepala.jpg` | Kepala dan topeng Tokek Man dari 4 sisi, mengikuti wajah di character sheet nomor 1 |
| `character-sheet/11-Tokek-Man-Badan-Zirah.jpg` | Badan dan zirah Tokek Man dari 4 sisi, tanpa jubah dan ekor |
| `character-sheet/12-Tokek-Man-Model-3D.jpg` | Model Tokek Man yang dipakai di game, diambil dari mesin game: depan, 3/4, samping, belakang, detail |

Tokek Man di dalam game mengikuti `1-Tokek-Man.jpg`: wajah, helm, setelan kulit, sabuk, dan jubah ungu tua. Sheet 11 tidak dipakai lagi untuk badannya.

Folder `acuan-3d/` berisi potongan tiap sisi yang dipakai untuk membuat model 3D.

Keempat mobil dipakai sebagai pilihan mobil Tokek Man di dalam game.

## Aturan desain

- Emblem telapak tokek selalu 5 jari dan berwarna oranye. Ungu hanya untuk kembaran jahat.
- Mata topeng menyala kuning-oranye, tidak tembus pandang, tanpa kelopak dan tanpa kedipan.
- Ekor mengarah lurus ke belakang dan keluar lewat belahan jubah, tidak menembus kain.
- Jubah ungu gelap dengan tepi bawah sobek, sama dengan character sheet nomor 1.
- Kembaran jahat memakai topeng hitam polos, mantel kulit hitam sobek, garis ungu, dan emblem ungu 5 jari.
- Sirip motor hanya di belakang jok, tepat di garis tengah.

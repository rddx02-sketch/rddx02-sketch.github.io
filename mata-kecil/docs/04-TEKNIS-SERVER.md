# Teknis

- `js/data.js`: dunia, misi, teks dua bahasa, harga. Ubah isi game dari sini.
- `js/sim.js`: aturan murni tanpa grafis. Jalan di browser, Node, dan nanti di server.
- `js/world.js`: dunia 3D. `js/animals.js`: tokoh dan gerakannya. `js/main.js`: kamera, kontrol, tampilan. `js/audio.js`: suara sintetis.
- `tex/`, `model/`: aset buatan Higgsfield yang sudah diperkecil. `vendor/`: three.js r186 (MIT).
- `node tests/uji1000.mjs 1000`: uji 1000 permainan. Jalankan setiap kali aturan berubah.
- Simpanan pemain: localStorage `mata-kecil-v1`. Jangan ganti nama kuncinya.

## Jalan ke online
1. `Sim` saat ini memuat satu pemain dan tiga bot. Ubah menjadi daftar pemain; bot menjadi pengisi.
2. Jalankan di Colyseus: server yang berwenang, 20-30 pemain per ruang, kirim hanya posisi hewan di sekitar.
3. Gerakan tampil langsung di HP, server mengoreksi.
4. Barter: dua pihak menekan setuju, server memindahkan barang sekaligus, semua tercatat.
5. Akun, koin, dan tas di database, tidak pernah dipercaya dari HP.
6. Server Jakarta atau Singapura dulu, wilayah lain setelah ada pemain.

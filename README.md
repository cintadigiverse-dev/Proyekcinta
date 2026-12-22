# Belajar Bahasa Indonesia - PAUD 🐱

Aplikasi media pembelajaran Bahasa Indonesia untuk anak PAUD. Aplikasi ini bersuara,
punya tombol besar, dan memakai banyak gambar emoji supaya mudah dipahami anak
yang belum bisa membaca.

Situs yang sudah jadi: **https://proyekcinta-paud-5xdih4.freebuff.site**

## Fitur

| Menu | Isi |
| --- | --- |
| 🔤 Huruf | 26 huruf A–Z. Ketuk huruf, dengar bunyinya, lihat gambar dan contoh kata. Ada tanda ✓ pada huruf yang sudah dibuka. |
| 🧩 Suku Kata | Tabel ba-bi-bu sampai za-zi-zu, lalu latihan membaca kata. |
| ⭐ Kuis | 6 soal. Anak mendengar kata, lalu memilih gambar yang benar. Rekor disimpan. |
| 📖 Cerita | 10 dongeng Indonesia, masing-masing 5 halaman. Suara membacakan tiap halaman. |

Dongeng yang tersedia: Kancil dan Buaya, Timun Mas, Bawang Merah dan Bawang Putih,
Malin Kundang, Keong Mas, Danau Toba, Sangkuriang, Kancil dan Kura-kura,
Roro Jonggrang, Lutung Kasarung.

## Cara memakai

1. Buka `index.html` di browser, atau buka alamat situs di atas.
2. Ketuk salah satu menu.
3. Nyalakan suara perangkat. Tombol 🔊 Suara bisa dipakai untuk mematikan suara.

Aplikasi ini butuh internet hanya untuk membuka gambar maskot pertama kali.
Tidak perlu memasang apa pun.

## Isi folder

```
index.html          halaman aplikasi
style.css           tampilan
script.js           huruf, suku kata, kuis, cerita, dan suara
maskot-kucing.png   maskot halaman depan
screenshot/         gambar tampilan aplikasi
```

## Cara kerja suara

Suara memakai fitur suara bawaan browser (Web Speech API) dengan bahasa `id-ID`.
Suara Indonesia harus sudah ada di perangkat. Di Android dan Windows biasanya
sudah tersedia. Bila tidak ada, aplikasi tetap bisa dipakai tanpa suara.

## Catatan

- Aplikasi ini statis: tidak ada server, tidak ada data yang dikirim ke mana pun.
- Kemajuan belajar anak disimpan di browser perangkat itu sendiri.
- Maskot dibuat khusus untuk aplikasi ini.

## Tampilan

![Halaman depan](screenshot/tampilan-situs.png)
![Belajar huruf](screenshot/tampilan-huruf.png)
![Daftar cerita](screenshot/tampilan-cerita.png)
![Halaman cerita](screenshot/tampilan-cerita-baca.png)
![Kuis](screenshot/tampilan-kuis.png)

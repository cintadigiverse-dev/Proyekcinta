# Petualangan Kebiasaan Baik 🌟

Aplikasi web edukasi dan gamifikasi kebiasaan baik untuk anak usia 4–8 tahun.
Tombolnya besar, warnanya cerah, dan setiap misi yang selesai diberi hadiah bintang.

Situs yang sudah jadi: **https://proyekcinta-paud-5xdih4.freebuff.site**

![Beranda](screenshot/beranda.png)

## Fitur

| Bagian | Isi |
| --- | --- |
| 🏠 Beranda | Tampilan anak (avatar SVG) yang bisa diubah, nama panggilan, jumlah bintang, level, dan hewan peliharaan virtual. Hewan melompat dan mengeluarkan hati saat diketuk. Ada bar kebahagiaan yang naik setiap kali misi selesai atau hewan diberi makan. |
| ✅ Misi Harian | 9 misi bawaan dibagi 3 waktu: Pagi, Siang & Sore, Malam. Selesai satu misi = +10 bintang, konfeti, dan bunyi ceria. Ada tombol reset misi harian, dan misi otomatis kosong saat hari berganti. |
| 🛍️ Toko Hadiah | Makanan (apel, ikan, kue) untuk menaikkan kebahagiaan hewan, dan 7 aksesori (topi pesulap, topi olahraga, mahkota, kacamata, pita, syal, kalung) yang langsung terpasang di hewan. Satu bagian tubuh hanya memakai satu aksesori. |
| 👨‍👩‍👧 Area Orang Tua | Dikunci soal matematika sederhana. Orang tua bisa mengubah nama anak, mengatur tampilan anak (bentuk, rambut, warna kulit, warna rambut, warna mata, warna baju), memilih hewan, menambah/mengedit/menghapus misi, dan melihat grafik batang 7 hari terakhir. |

![Misi](screenshot/misi.png)
![Toko](screenshot/toko.png)
![Tampilan anak](screenshot/avatar.png)
![Area Orang Tua](screenshot/orangtua.png)

## Cara memakai

1. Buka `index.html` di browser, atau buka alamat situs di atas.
2. Ketuk menu **Misi**, lalu ketuk **Selesai** setiap kali anak melakukan kebiasaan baik.
3. Buka **Toko** untuk menukar bintang dengan makanan atau aksesori.
4. Untuk pengaturan, ketuk **Orang Tua** di kanan atas, lalu jawab soal matematika.

Tidak perlu memasang apa pun. Aplikasi berjalan sendiri di browser.

## Penyimpanan data

Semua progres (bintang, level, misi, makanan, aksesori, dan hewan peliharaan) disimpan
otomatis di LocalStorage browser dengan kunci `petualangan_kebiasaan_v1`.
Data tersimpan di perangkat itu saja. Struktur data sudah disiapkan agar mudah
dipindahkan ke database saat nanti ada fitur login.

## Isi folder

```
index.html      halaman aplikasi
style.css       tampilan warna cerah dan responsif
script.js       misi, bintang, toko, suara, konfeti, dan area orang tua
screenshot/     gambar tampilan aplikasi
```

## Catatan teknis

- Efek suara memakai Web Audio API, jadi tidak butuh file audio.
- Konfeti dibuat dengan elemen DOM dan animasi CSS.
- Tidak ada server dan tidak ada data yang dikirim keluar.

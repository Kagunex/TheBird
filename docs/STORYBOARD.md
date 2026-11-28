# Storyboard — The Birth of a Planet

Format: 1920×1080, 16:9, 30 fps, 2.654 frame / 88,47 detik (1:28,47). Durasi mengikuti file narator yang tersedia. Semua delapan bab, kamera, partikel, shader, grafis, subtitle, dan SFX dipadatkan seragam dari timeline sumber 3:45; gerak tetap deterministik.

| Bab | Timecode | Tujuan cerita | Kamera dan gerak | Anotasi |
|---|---:|---|---|---|
| 01 · Sebelum Dunia | 00:00–00:06 | Membawa penonton dari gelap ke ruang antarbintang | Push-in; debu foreground melintas, awan nebula tipis membuka kedalaman | 4,6 miliar tahun lalu; ilustrasi skematis |
| 02 · Awan Kosmik | 00:06–00:16 | Memperkenalkan bahan dan keruntuhan awan | Wide shot menuju piringan berputar, kamera mendekat | Awan molekuler; gas + debu |
| 03 · Kelahiran Matahari | 00:16–00:28 | Menunjukkan protobintang menjadi pusat sistem | Orbit dekat; fotosfer procedural, corona dan lengkung plasma | Proses fusi dimulai; visual interpretatif |
| 04 · Dunia dari Debu | 00:28–00:43 | Menjelaskan akresi bertahap | Tracking sepanjang piringan; instanced dust dan embrio mengorbit | Debu → planetesimal → embrio planet |
| 05 · Tumbukan Kosmik | 00:43–00:57 | Menunjukkan lingkungan dinamis dan dampak tumbukan | Tracking mendekati dua benda; kilatan singkat dan debris menyebar | Tumbukan dapat menghasilkan berbagai hasil |
| 06 · Bumi Muda | 00:57–01:11 | Memperkenalkan planet berbatu yang memanas dan berdiferensiasi | Orbit rapat lalu dolly menjauh; permukaan bercahaya dan cincin debris | Diferensiasi; atmosfer awal belum pasti |
| 07 · Rumah Kita | 01:11–01:21 | Menghubungkan Bumi muda dengan planet yang lebih berkembang | Orbit perlahan; rim atmosfer dan pencahayaan sisi | Evolusi berlangsung lama; gambar simbolis |
| 08 · Asal-usul Kita | 01:21–01:28 | Menutup perjalanan dan menyisakan Bumi sebagai fokus | Pull-back sinematik, bintang mengisi ruang; judul fade in | Judul dan subtitle film |

## Peta narasi

Teks subtitle mengikuti naskah pengguna. Jendela per baris di `src/subtitles/narration.ts` disusun menurut jumlah kata agar menempati durasi VO yang tersedia. Periksa kembali titik masuk dan keluar dengan mendengarkan master.

## Transisi dan ritme

- Perubahan bab diberi bridge gelap pendek sambil satu kamera berpindah shot. Ini menutupi pergantian geometri; bukan transisi template eksternal.
- Partikel menggunakan seed dari indeks, bukan `Math.random()`, dan posisinya merupakan fungsi frame sumber. Timeline 3:45 dipercepat seragam menjadi 1:28,47 agar cocok dengan VO.
- Penanda waktu pada lower-third menyatakan bahwa ilustrasi bersifat skematis; tidak menyetarakan satu detik film dengan satuan waktu kosmik tertentu.

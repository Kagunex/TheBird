# The Birth of a Planet

Dokumenter sains 3D sinematik tentang asal-usul tata surya dan Bumi. Source code menggunakan Remotion, React, Three.js, React Three Fiber, GLSL, dan postprocessing Bloom. Seluruh gerak visual dihitung dari frame Remotion agar dapat di-scrub dan dirender secara deterministik.

## Spesifikasi

- 1920×1080, 16:9, 30 fps, 2.654 frame (88,47 detik, mengikuti VO yang tersedia)
- Bahasa narasi/subtitle: Bahasa Indonesia
- Output yang dikonfigurasi: MP4 H.264, audio AAC
- Delapan bab tersambung dalam satu komposisi 3D
- VO MP3, musik latar, dan SFX sintetis orisinal tersedia di `public/audio/`; aset visual eksternal tidak disertakan

## Struktur penting

- `src/scenes/`: delapan bab film.
- `src/components/3d/`: nebula, Matahari, planet, kamera, disk partikel, debris dan orbit.
- `src/shaders/`: GLSL procedural untuk nebula, permukaan bintang/planet, dan atmosfer.
- `src/animation/`: durasi adegan, kamera, seed dan gerak partikel deterministik.
- `src/audio/`: daftar track dan integrasi Remotion; VO, score, dan SFX aktif secara default. Timeline audio diskalakan bersama film.
- `src/subtitles/`: naskah dan timecode subtitle.
- `docs/`: referensi ilmiah, storyboard, dan kebutuhan aset eksternal.
- `.agents/skills/remotion-3d-skill/`: skill referensi yang tersedia di workspace.

## Menyiapkan secara lokal nanti

Dependensi dicatat di `package.json`, tetapi belum diinstal dan belum ada lockfile. Saat hendak menyiapkan mesin kerja, tinjau versi tersebut lalu jalankan package manager pilihan dan simpan lockfile untuk build yang dapat direproduksi. Minimum mencakup Remotion 4, React 18, Three.js 0.170, R3F 8, Drei 9, Remotion Three, React Three Postprocessing, postprocessing, TypeScript 5, dan tipe Three/React.

Skrip berikut disediakan sebagai konfigurasi untuk penggunaan nanti; tidak dijalankan dalam pekerjaan ini:

```sh
npm run studio
npm run preflight
npm run render
```

`includeAudio` pada `Root.tsx` bernilai `true`. Timecode subtitle diestimasi dari jumlah kata dan durasi VO; dengarkan hasil akhir untuk koreksi presisi.

## Catatan visual dan sains

Nebula, permukaan planet, flare, debris, partikel dan lintasan kamera adalah visualisasi artistik procedural. Sistem partikel deterministik ini bukan simulasi gravitasi N-body, gas, tumbukan tervalidasi, atau hamburan atmosfer terkalibrasi. Lihat [catatan sains](docs/SCIENTIFIC_REFERENCES.md) untuk batas klaim dan sumber.

## Status deliverable

Source code, VO, musik, SFX, dan konfigurasi sudah tersedia. Belum ada preview atau video, tidak ada dependency yang dipasang, dan kompilasi/render belum dijalankan. Alur GitHub Actions hanya berjalan saat dipicu manual.

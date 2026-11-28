# Kebutuhan Aset

Audio score dan SFX sintetis orisinal sudah dibuat secara lokal di `public/audio/` menggunakan generator proyek. Tidak ada rekaman suara Matahari atau aset audio pihak ketiga yang diklaim sebagai audio asli.

## Audio

- `public/audio/music/original-ambient-score.wav`: musik ambient sintetis orisinal sepanjang film.
- `public/audio/music/orchestral-ending.wav`: lapisan penutup sintetis orisinal.
- `public/audio/sfx/space-rumble.wav`: ambience dengung kosmik sintetis.
- `public/audio/sfx/stellar-ignition.wav`: efek aktivasi bintang sintetis.
- `public/audio/sfx/solar-flare.wav`: aksen flare sintetis.
- `public/audio/sfx/cosmic-impact.wav`: efek tumbukan sintetis nonliteral.
- `public/audio/sfx/cosmic-whoosh.wav`: whoosh transisi sintetis.
- `scripts/generate-audio-assets.py` adalah sumber audio deterministik (Python standard library, mono PCM 16-bit, 22.05 kHz). Jalankan dari root proyek untuk membuat ulang semua WAV.
- `public/audio/narration/narration-master.mp3` adalah salinan narator yang diberikan di `dubbing/`. Durasi MP3 sekitar 88,45 detik.
- Komposisi dipadatkan ke 2.654 frame (88,47 detik, 30 fps), seluruh delapan scene dan SFX ikut diskalakan. Jendela subtitle sekarang mengikuti hitungan kata dan durasi narator; timing masih perlu pemeriksaan dengar sebelum master final.
- `src/audio/audioPlan.ts` berisi timecode dan gain awal. Audio score dan SFX aktif secara default.

## Aset visual opsional

- Tekstur permukaan Bumi/planet resolusi sedang dengan sumber data dan lisensi terdokumentasi; saat ini shader procedural dipakai.
- Peta HDRI ruang tidak disertakan; pencahayaan procedural memakai ambient, directional, dan point lights.
- Tidak ada font eksternal; overlay memakai Arial sebagai fallback sistem.

## Catatan hak

Semua audio yang sudah disertakan dibuat dari sintesis prosedural lokal, bukan sampel pihak ketiga. Efeknya adalah sound design artistik dan tidak menggambarkan suara yang benar-benar merambat di ruang hampa.

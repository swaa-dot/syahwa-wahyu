# Portofolio Next.js

Portofolio bertema laboratorium fisika dengan Next.js (App Router, JavaScript) dan three.js.
Tanpa library UI atau CSS tambahan; semua animasi ditulis sendiri.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Mengisi konten

Semua teks ada di `data/site.js`. Cari tanda `[` untuk menemukan placeholder
(nama perusahaan, kampus, tautan, angka hasil proyek). Ganti juga `site.url`
dan `site.email`.

## Menulis proyek dengan STAR

Tiap proyek di `projects` punya blok `star`:

- `situation`: konteks dan masalah.
- `task`: tanggung jawabmu.
- `action`: daftar langkah yang kamu kerjakan sendiri.
- `result`: dampak. Tulis angka (waktu hemat, jumlah pengguna, error turun) kalau ada.

## Animasi dan komponennya

| Animasi | Komponen |
| --- | --- |
| Loader (osilator teredam + hitungan persen, tirai keluar) | `components/Loader.js` |
| Hero 3D: awan partikel gelombang, orbit elektron, grid holografik; mengikuti mouse dan giroskop ponsel (nuansa AR/VR) | `components/HeroScene.js`, `components/Hero.js` |
| Reveal huruf, teks menyala saat digulir, penghitung angka | `Split.js`, `ScrollWords.js`, `Counter.js` |
| Hover: kartu pratinjau proyek yang mengikuti kursor, teks bergulir, sapuan latar, kursor crosshair, tombol magnet | `ProjectList.js`, `Cursor.js` |
| Microinteraction: tombol menu, tab STAR, form dengan label mengambang, getar saat salah, tombol kirim jadi centang, salin email | `Hud.js`, `StarTabs.js`, `ContactForm.js`, `CopyEmail.js` |
| Neumorphic: sandbox fisika keahlian dengan kenop gravitasi, saklar, dan tombol | `ParticleLab.js` |
| Lintasan pengalaman yang tergambar saat digulir | `Trajectory.js` |

## Musik

Pemutar di pojok kanan bawah (`components/MusicPlayer.js`) memutar lagu generatif yang
disintesis langsung di browser oleh `lib/synth.js` (Web Audio API). Karena tidak memakai rekaman
atau sampel pihak ketiga, lagunya bebas hak cipta dan tidak menambah ukuran situs.

Untuk menambah lagu sendiri, taruh file di `public/music/` lalu tambahkan entri ke `music`
di `data/site.js`, misalnya `{ title: "Judul", artist: "Nama", src: "/music/lagu.mp3", license: "CC0" }`.
Pakai hanya lagu berlisensi CC0/domain publik atau yang izinnya kamu punya, dan cantumkan
atribusinya di `license`.
## Catatan performa

- Scene 3D dan simulasi fisika berhenti saat tidak terlihat di layar atau tab disembunyikan.
- Font memakai `next/font`, di-host sendiri saat build.
- `prefers-reduced-motion` dihormati: animasi dimatikan, konten langsung tampil.
## Deploy

Push ke GitHub lalu import ke Vercel. Tidak perlu konfigurasi tambahan.

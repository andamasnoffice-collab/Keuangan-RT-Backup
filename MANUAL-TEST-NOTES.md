# Status pengujian manual — 9 Desember 2026

Repository ini berisi integrasi terbaru dari branch `integration/emulator-merge-20261208` untuk keperluan uji manual.

## Batasan yang diketahui
- Tes sintaks, akuntansi, koreksi pembayaran, dan Firebase Rules emulator lulus.
- Browser E2E untuk dashboard publik, daftar tunggakan, login emulator, dan navigasi halaman admin lulus.
- Browser finance-flow E2E BELUM lulus: aplikasi melihat daftar rumah kosong (`appHouseholds={}`) saat membuat tagihan, sehingga pembuatan tagihan tidak berjalan pada skenario uji emulator. Masalah ini masih perlu diperbaiki.

## Peringatan Firebase
- `assets/js/firebase.js` menggunakan Firebase project produksi `keuangan-rt-ppp` pada mode normal.
- Mode `?emulator=1` hanya bekerja ketika aplikasi dijalankan bersama Firebase Auth/Realtime Database Emulator lokal (port 9099 dan 9000). GitHub Pages tidak otomatis menyediakan emulator.
- Jangan melakukan uji tambah/edit/hapus, pembayaran, pengeluaran, migrasi, atau pembentukan tagihan pada mode normal karena tindakan tersebut dapat menulis ke Firebase produksi.
- Jangan deploy `firebase.database.rules.json` ke project produksi dari repository ini.
- Untuk uji transaksi manual yang aman, siapkan project Firebase uji terpisah dan konfigurasi khusus uji terlebih dahulu.

## Status
Versi ini disediakan agar pemilik dapat memeriksa tampilan dan navigasi. Ini bukan rilis produksi dan belum dinyatakan lulus seluruh pengujian transaksi.

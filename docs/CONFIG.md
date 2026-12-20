# Dokumentasi Konfigurasi

## Perbedaan antar lingkungan

| Aspek | Development | Testing | Production |
|---|---|---|---|
| File | config/development.js | config/testing.js | config/production.js |
| Nama aplikasi | Tiket App (DEV) | Tiket App (TEST) | Tiket App |
| Debug | true | true | false |
| Maks. tiket per pesanan | 10 | 5 | 4 |
| API URL | http://localhost:3000 | http://localhost:4000 | https://api.contoh-tiket.com |

## Cara memilih lingkungan
Buka index.html?env=development | testing | production.
Tanpa parameter, aplikasi memakai development.

## Informasi sensitif
- Password dan API key tidak disimpan di repository.
- Gunakan file .env lokal (diabaikan oleh .gitignore).
- .env.example hanya berisi templat tanpa nilai asli.

## Riwayat perubahan konfigurasi
- 2026-12-20: Menambah konfigurasi development, testing, production.
- 2026-12-20: Menambah batas maksimal tiket per pesanan sesuai lingkungan.
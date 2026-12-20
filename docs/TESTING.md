# Dokumentasi Pengujian

Pengujian dijalankan dengan `npm test` (node:test bawaan Node.js).
Masalah yang diuji: jumlah tiket yang dipesan tidak boleh melebihi kapasitas acara.

| ID | Fungsi | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|
| TC-01 | kurangiKuota | Acara kapasitas 10, terjual 8. Pesan 2 tiket | Berhasil, sisa 0 | Sesuai harapan | Pass |
| TC-02 | kurangiKuota | Pesan 3 tiket saat sisa 2 | Ditolak, kuota tetap 2 | Sesuai harapan | Pass |
| TC-03 | kurangiKuota | Pesan jumlah 0, -5, dan 1.5 | Semua ditolak | Awal: jumlah 0 lolos tanpa error. Setelah perbaikan: semua ditolak | Fail, lalu Pass |
| TC-04 | pesanTiket | Pesan 51 tiket untuk acara kapasitas 50 | Ditolak, riwayat kosong | Sesuai harapan | Pass |
| TC-05 | pesanTiket | Pesan 2 tiket seharga 25.000 | Total 50.000 | Sesuai harapan | Pass |

## Bug yang ditemukan
- Fungsi kurangiKuota belum memvalidasi jumlah. Jumlah negatif menambah
  sisa tiket sehingga total tiket bisa melebihi kapasitas.
- Perbaikan: validasi bilangan bulat positif (commit "fix(tiket): ...").
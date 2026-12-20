# Keputusan Penyelesaian Konflik kurangiKuota

- Versi A: melempar Error jika jumlah melebihi kuota.
- Versi B: mengembalikan objek { sukses, pesan }.
- Keputusan: memakai throw Error (dari A) karena pesanTiket dan form
  sudah memakai try/catch, ditambah informasi sisa tiket (dari B)
  supaya pesan lebih jelas bagi pengguna.
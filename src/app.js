import { daftarAcara } from './acara.js';
import { sisaKuota } from './tiket.js';

const tbody = document.getElementById('daftar');

daftarAcara.forEach((a) => {
  tbody.innerHTML += `<tr>
    <td>${a.nama}</td>
    <td>${a.tanggal}</td>
    <td>Rp${a.harga.toLocaleString('id-ID')}</td>
    <td>${sisaKuota(a)} / ${a.kapasitas}</td>
  </tr>`;
});
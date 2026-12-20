import { getConfig } from '../config/index.js';
const env = new URLSearchParams(location.search).get('env') || 'development';
const cfg = getConfig(env);

document.title = cfg.namaApp;
document.getElementById('judul').textContent = cfg.namaApp;
document.getElementById('info-env').textContent =
  `Lingkungan: ${cfg.env} | Maks. tiket per pesanan: ${cfg.maxTiketPerPesanan}`;
import { daftarAcara } from './acara.js';
import { sisaKuota } from './tiket.js';
import { pesanTiket } from './pemesanan.js';

const tbody = document.getElementById('daftar');
const pilih = document.getElementById('acara');
const form = document.getElementById('form-pesan');
const pesanEl = document.getElementById('pesan');

function tampilkanDaftar() {
  tbody.innerHTML = '';
  daftarAcara.forEach((a) => {
    tbody.innerHTML += `<tr>
      <td>${a.nama}</td>
      <td>${a.tanggal}</td>
      <td>Rp${a.harga.toLocaleString('id-ID')}</td>
      <td>${sisaKuota(a)} / ${a.kapasitas}</td>
    </tr>`;
  });
}

daftarAcara.forEach((a) => {
  pilih.innerHTML += `<option value="${a.id}">${a.nama}</option>`;
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nama = document.getElementById('nama').value.trim();
  const idAcara = Number(pilih.value);
  const jumlah = Number(document.getElementById('jumlah').value);
  if (jumlah > cfg.maxTiketPerPesanan) {
    pesanEl.textContent = `Gagal: maksimal ${cfg.maxTiketPerPesanan} tiket per pesanan`;
    return;
  }
  try {
    const p = pesanTiket(idAcara, jumlah, nama);
    pesanEl.textContent = `Berhasil! ${p.namaPemesan} memesan ${p.jumlah} tiket, total Rp${p.total.toLocaleString('id-ID')}`;
  } catch (err) {
    pesanEl.textContent = 'Gagal: ' + err.message;
  }
  tampilkanDaftar();
});

tampilkanDaftar();
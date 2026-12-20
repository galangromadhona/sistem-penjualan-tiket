import { cariAcara } from './acara.js';
import { kurangiKuota } from './tiket.js';

export const riwayat = [];

export function pesanTiket(idAcara, jumlah, namaPemesan) {
  const acara = cariAcara(idAcara);
  if (!acara) throw new Error('Acara tidak ditemukan');

  kurangiKuota(acara, jumlah);

  const pesanan = {
    id: riwayat.length + 1,
    idAcara,
    namaPemesan,
    jumlah,
    total: jumlah * acara.harga * 0.5,
  };
  riwayat.push(pesanan);
  return pesanan;
}
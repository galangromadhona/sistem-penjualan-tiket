import { test } from 'node:test';
import assert from 'node:assert/strict';
import { daftarAcara } from '../src/acara.js';
import { pesanTiket, riwayat } from '../src/pemesanan.js';

test('TC-04: pemesanan melebihi kapasitas acara ditolak dan tidak tercatat', () => {
  const acara = daftarAcara.find((a) => a.id === 2); // kapasitas 50
  assert.throws(() => pesanTiket(2, 51, 'Budi'), /Kuota tiket tidak mencukupi/);
  assert.equal(acara.terjual, 0);
  assert.equal(riwayat.length, 0);
});

test('TC-05: total harga pemesanan = jumlah x harga tiket', () => {
  const pesanan = pesanTiket(3, 2, 'Ani'); // harga 25.000
  assert.equal(pesanan.total, 50000);
});
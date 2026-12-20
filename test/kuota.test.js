import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kurangiKuota, sisaKuota } from '../src/tiket.js';

// Acara contoh: kapasitas 10, sudah terjual 8 (sisa 2)
const buatAcara = () => ({ id: 99, kapasitas: 10, terjual: 8 });

test('TC-01: pesan tiket sesuai sisa kuota berhasil', () => {
  const acara = buatAcara();
  const sisa = kurangiKuota(acara, 2);
  assert.equal(sisa, 0);
  assert.equal(acara.terjual, 10);
});

test('TC-02: pesan melebihi sisa kuota harus ditolak', () => {
  const acara = buatAcara();
  assert.throws(() => kurangiKuota(acara, 3), /Kuota tiket tidak mencukupi/);
  assert.equal(sisaKuota(acara), 2); // kuota tidak berubah
});

test('TC-03: jumlah 0, negatif, atau desimal harus ditolak', () => {
  const acara = buatAcara();
  assert.throws(() => kurangiKuota(acara, 0));
  assert.throws(() => kurangiKuota(acara, -5));
  assert.throws(() => kurangiKuota(acara, 1.5));
  assert.equal(acara.terjual, 8); // data tidak berubah
});
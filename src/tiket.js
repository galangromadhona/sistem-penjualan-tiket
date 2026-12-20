export function sisaKuota(acara) {
  return acara.kapasitas - acara.terjual;
}

export function kurangiKuota(acara, jumlah) {
  if (jumlah > sisaKuota(acara)) {
    throw new Error('Kuota tiket tidak mencukupi');
  }
  acara.terjual += jumlah;
  return sisaKuota(acara);
}
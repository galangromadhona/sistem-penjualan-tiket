export function sisaKuota(acara) {
  return acara.kapasitas - acara.terjual;
}

export function kurangiKuota(acara, jumlah) {
  acara.terjual += jumlah;
  return sisaKuota(acara);
}
export function sisaKuota(acara) {
  return acara.kapasitas - acara.terjual;
}

export function kurangiKuota(acara, jumlah) {
  if (!Number.isInteger(jumlah) || jumlah <= 0) {
    throw new Error('Jumlah tiket harus bilangan bulat positif');
  }
  const sisa = sisaKuota(acara);
  if (jumlah > sisa) {
    throw new Error(`Kuota tiket tidak mencukupi, sisa tiket ${sisa}`);
  }
  acara.terjual += jumlah;
  return sisaKuota(acara);
}
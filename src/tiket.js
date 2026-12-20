export function sisaKuota(acara) {
  return acara.kapasitas - acara.terjual;
}

export function kurangiKuota(acara, jumlah) {
  const sisa = sisaKuota(acara);
  if (jumlah > sisa) {
    return { sukses: false, pesan: `Sisa tiket hanya ${sisa}` };
  }
  acara.terjual += jumlah;
  return { sukses: true, sisa: sisaKuota(acara) };
}
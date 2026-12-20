export const daftarAcara = [
  { id: 1, nama: 'Konser Musik Akhir Tahun', tanggal: '2027-01-15', harga: 150000, kapasitas: 100, terjual: 0 },
  { id: 2, nama: 'Seminar Teknologi', tanggal: '2027-02-02', harga: 50000, kapasitas: 50, terjual: 0 },
  { id: 3, nama: 'Festival Kuliner', tanggal: '2027-03-10', harga: 25000, kapasitas: 200, terjual: 0 },
];

export function cariAcara(id) {
  return daftarAcara.find((a) => a.id === id);
}
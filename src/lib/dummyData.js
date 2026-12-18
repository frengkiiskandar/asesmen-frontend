// Data contoh, nama field mengikuti kolom database.
// Nanti ganti dengan data dari API.
export const dataAwal = {
  spektrum: [
    { id: 1, namaSpektrum: "Kecemasan", deskripsi: "Rasa khawatir yang berlebihan.", saran: "Latih teknik pernapasan." },
    { id: 2, namaSpektrum: "Stres", deskripsi: "Tekanan akibat tuntutan.", saran: "Atur jadwal dan istirahat." },
  ],
  gejala: [
    { id: 1, kategori: "Fisik", kuesioner_gejala: "Saya sulit tidur karena banyak pikiran." },
    { id: 2, kategori: "Emosi", kuesioner_gejala: "Saya mudah merasa gelisah." },
  ],
  aturan: [
    { id: 1, spektrum_id: 1, gejala_id: 1, cf_pakar: 0.6 },
    { id: 2, spektrum_id: 1, gejala_id: 2, cf_pakar: 0.8 },
  ],
};

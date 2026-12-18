import React from "react";
import spektrumStyle from '@/lib/spektrumStyle.json'

const HasilAsesmen = ({
  hasil = [],
  mahasiswa = {},
  totalPertanyaan = 0,
  onUlangi,
  tanggalAsesmen,
}) => {
  const tertinggi = hasil[0];
  const warnaTertinggi = spektrumStyle[tertinggi?.spektrum?.toLowerCase()] || {
    huruf: "?",
    warna: "bg-slate-500",
    bg: "bg-slate-100",
    text: "text-slate-700",
  };

  return (
    <div className="space-y-8">
      {/* Informasi mahasiswa */}
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium uppercase tracking-wider text-slate-500">
            Hasil Asesmen
          </p>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
            Rincian hasil perhitungan
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            {mahasiswa.nama}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            NIM: {mahasiswa.nim} · {mahasiswa.jurusan || "-"}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {["Tanggal Asesmen", "Total Pertanyaan", "Metode", "Status"].map(
            (item) => (
              <div key={item} className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">{item}</p>
                <p className="mt-2 font-semibold text-slate-800">
                  {item === "Tanggal Asesmen"
                    ? tanggalAsesmen
                      ? new Date(tanggalAsesmen).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })
                      : "-"
                    : item === "Total Pertanyaan"
                      ? `${totalPertanyaan} Pertanyaan`
                      : item === "Metode"
                        ? "Certainty Factor"
                        : item === "Status"
                          ? "Selesai"
                          : "-"}
                </p>
              </div>
            ),
          )}
        </div>
      </div>

      {/* Hasil spektrum */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Spektrum dominan */}
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            Spektrum Dominan
          </h2>

          {tertinggi ? (
            <>
              <div className="mt-8 flex items-center gap-5">
                <div
                  className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl ${warnaTertinggi.bg}`}
                >
                  <span className={`text-4xl font-bold ${warnaTertinggi.text}`}>
                    {warnaTertinggi.huruf}
                  </span>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Nilai tertinggi</p>
                  <h3 className="mt-1 text-2xl font-bold capitalize text-slate-900">
                    {tertinggi.spektrum}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-teal-700">
                    Certainty Factor · {tertinggi.persentase}%
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-500">Tingkat keyakinan</span>
                  <span className="font-semibold text-slate-800">
                    {tertinggi.persentase}%
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${warnaTertinggi.warna}`}
                    style={{ width: `${tertinggi.persentase}%` }}
                  />
                </div>
              </div>

              <div className="mt-8 rounded-xl bg-slate-50 p-4">
                <p className="text-sm leading-relaxed text-slate-600">
                  {tertinggi.deskripsi ||
                    "Belum ada deskripsi untuk spektrum ini."}
                </p>
              </div>
            </>
          ) : (
            <p className="mt-8 text-sm text-slate-500">
              Belum ada hasil asesmen.
            </p>
          )}
        </div>

        {/* Seluruh profil spektrum */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Profil Spektrum Emosional
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Rincian nilai Certainty Factor setiap spektrum emosional.
            </p>
          </div>

          <div className="mt-6 space-y-5">
            {hasil.map((item, index) => {
              const warna = spektrumStyle[item.spektrum?.toLowerCase()] || {
                warna: "bg-slate-500",
                bg: "bg-slate-100",
                text: "text-slate-700",
              };

              return (
                <div key={item.spektrum}>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${warna.bg} ${warna.text}`}
                      >
                        {index + 1}
                      </span>
                      <span className="font-medium capitalize text-slate-700">
                        {item.spektrum}
                      </span>
                    </div>

                    <span className="text-sm font-semibold text-slate-800">
                      {item.persentase}%
                    </span>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${warna.warna}`}
                      style={{ width: `${item.persentase}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h1>Rekomendasi tindak lanjut</h1>
        <p>{tertinggi?.saran || "Belum ada rekomendasi tindak lanjut."}</p>
      </div>

      {/* Tombol aksi */}
      <div className="flex justify-end">
        <button
          onClick={onUlangi}
          className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-teal-800"
        >
          Ulangi Asesmen
        </button>
      </div>
    </div>
  );
};

export default HasilAsesmen;

import React from "react";
import spektrumStyle from '@/lib/spektrumStyle.json'


const DetailHasilAsesmenCard = ({ data }) => {
  const spektrumTertinggi = data.detail_hasil_asesmens[0];

  console.log("data detail nya guys", data);
  console.log("tertinggi :", spektrumTertinggi);

  return (
    <div className="space-y-8">
      {/* Informasi Mahasiswa */}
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
            {data?.mahasiswa?.nama}
          </h1>
          <p className="mt-1 text-sm text-slate-500">NIM: 123456789</p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Tanggal Asesmen</p>
            <p className="mt-2 font-semibold text-slate-800">Nanti</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Total Pertanyaan</p>
            <p className="mt-2 font-semibold text-slate-800">Nanti</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Metode</p>
            <p className="mt-2 font-semibold text-slate-800">
              Certainty Factor
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Status</p>
            <p className="mt-2 font-semibold text-emerald-600">Selesai</p>
          </div>
        </div>
      </div>

      {/* Hasil Spektrum */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Spektrum Dominan */}
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            Spektrum Dominan
          </h2>

          <div className="mt-8 flex items-center gap-5">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-amber-100">
              <span className="text-2xl font-bold text-amber-700">
                {" "}
                {spektrumTertinggi.persentase}%{" "}
              </span>
            </div>

            <div>
              <p className="text-sm text-slate-500">Nilai tertinggi</p>
              <h3 className="mt-1 text-2xl font-bold capitalize text-slate-900">
                {spektrumTertinggi?.spektrum?.namaSpektrum}
              </h3>
              <p className="mt-2 text-sm font-medium text-teal-700">
                Certainty Factor · {spektrumTertinggi.nilai_cf}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-slate-500">Tingkat keyakinan</span>
              <span className="font-semibold text-slate-800">
                {spektrumTertinggi?.persentase}%
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-100 ">
              <div
                className="h-full rounded-full bg-amber-500"
                style={{ width: `${spektrumTertinggi?.persentase ?? 0}%` }}
              />
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-slate-50 p-4">
            <p className="text-sm leading-relaxed text-slate-600">
              {spektrumTertinggi?.spektrum?.deskripsi}
            </p>
          </div>
        </div>

        {/* Profil Spektrum */}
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
            {/* Kecemasan */}

            {data?.detail_hasil_asesmens?.map((item, index) => {
              const warnaSpektrum = spektrumStyle[item.spektrum.namaSpektrum?.toLowerCase()]
              // console.log('warna spektrum nya cuy', warnaSpektrum);
              return (
                <>
                  <div key={index}>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-xs font-bold text-amber-700">
                          A
                        </span>
                        <span className="font-medium text-slate-700">
                          {item.spektrum.namaSpektrum}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-slate-800">
                        {item.persentase}%
                      </span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div className={`h-full rounded-full ${warnaSpektrum?.warna}`} style={{width:`${item.persentase}%`}} />
                    </div>
                  </div>
                </>
              );
            })}

            {/* end */}
          </div>
        </div>
      </div>

      {/* Rekomendasi */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Rekomendasi Tindak Lanjut
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Disarankan untuk melakukan konsultasi lebih lanjut dengan konselor
          guna memahami faktor-faktor yang memengaruhi kondisi emosional.
          Cobalah menerapkan teknik relaksasi dan mengelola pikiran secara
          bertahap.
        </p>
      </div>
    </div>
  );
};

export default DetailHasilAsesmenCard;

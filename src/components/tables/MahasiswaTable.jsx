import React from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import spektrumStyle from '@/lib/spektrumStyle.json'


const MahasiswaTable = ({ data, search, setSearch }) => {
  return (
    <>
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm pb-5">
        {/* Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
          <p className="text-xs text-slate-500">Menampilkan Data Mahasiswa</p>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:border-teal-600"
            placeholder="Cari Nama atau NIM"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead>
              <tr className="border-y border-slate-100 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="w-[20%] px-5 py-3 font-semibold">Mahasiswa</th>
                <th className="w-[20%] px-5 py-3 font-semibold">Fakultas</th>
                <th className="w-[20%] px-5 py-3 font-semibold">Jurusan</th>
                {/* <th className="px-5 py-3 font-semibold">Spektrum</th> */}
                <th className="w-[30%] px-5 py-3 font-semibold ">Email</th>
                <th className="w-[50%] px-5 py-3 text-center font-semibold ">
                  Aksi
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {data.map((item, index) => {
                const warnaSpektrum = spektrumStyle[item.kategori];

                return (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 flex flex-col">
                      <p className="!font-semibold !text-black/90">
                        {item.nama}
                      </p>
                      <span className="text-gray-500 font-light text-sm">
                        NIM {item.nim}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm font-light leading-relaxed text-slate-500">
                      {item.fakultas}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-light leading-relaxed text-slate-500">
                      {item.jurusan}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-light leading-relaxed text-slate-500">
                      {item.email}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-light leading-relaxed text-slate-500 text-center">
                      <button className="text-teal-700 font-semibold px-4 py-2 rounded-full bg-none hover:bg-teal-100/65 flex justify-center items-center gap-3">
                        Detail
                        <ChevronRight
                          size={20}
                          color="#0f766e"
                          strokeWidth={1}
                        />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default MahasiswaTable;

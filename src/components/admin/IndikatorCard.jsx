import { useState } from "react";
import { ChevronDown, ListChecks, SquarePen, Trash } from "lucide-react";
import spektrumStyle from "@/lib/spektrumStyle.json";
import FormTambahIndikator from "./FormTambahIndikator";
import DeleteIndikator from "./modal/DeleteIndikator";
import EditIndikatorModal from "./modal/EditIndikatorModal";

const IndikatorCard = ({ data, refresh }) => {
  const [tambahDataIndikator, setTambahDataIndikator] = useState(false);
  const [deleteIndikator, setDeleteIndidikator] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [EditIndikator, setEditIndikator] = useState(false);

  // const confirm = ()=>{
  //   setDeleteIndidikator(false)
  //   refresh()
  // }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <button
            className="rounded-lg bg-teal-700 text-white px-4 py-2 shadow-xl shadow-emerald-200"
            onClick={() => setTambahDataIndikator(true)}
          >
            Tambah data
          </button>
        </div>

        <span className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500">
          <ListChecks size={14} />
          {data.length} indikator
        </span>
      </div>

      {/* Table Card */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm pb-5">
        {/* Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
          <p className="text-xs text-slate-500">Menampilkan indikator</p>

          <div className="relative">
            <select
              // value={filter}
              // onChange={(e) => setFilter(e.target.value)}
              className="w-48 appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-9 text-[13px] text-slate-700 shadow-sm outline-none focus:border-teal-600"
            >
              <option value="">Semua spektrum</option>

              {/* {daftarSpektrum.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))} */}
            </select>

            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead>
              <tr className="border-y border-slate-100 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="w-20 px-5 py-3 font-semibold">No</th>
                <th className="w-[20%] px-5 py-3 font-semibold">Indikator</th>
                {/* <th className="px-5 py-3 font-semibold">Spektrum</th> */}
                <th className="w-[50%] px-5 py-3 font-semibold ">
                  Pernyataan asesmen
                </th>
                <th className="w-[50%] px-5 py-3 font-semibold ">Deskripsi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {data.map((item, index) => {
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50 group relative"
                  >
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-slate-100 px-2 py-1 font-mono text-[11px] font-bold text-slate-600">
                        {index + 1}
                      </span>
                    </td>

                    <td className="px-5 py-3.5 text-[13px] font-medium text-slate-800 capitalize">
                      {item.indikator}
                    </td>

                    <td className="px-5 py-3.5 text-sm font-light leading-relaxed text-slate-500">
                      {item.kuesioner_gejala}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-light leading-relaxed text-slate-500">
                      {item.deskripsi}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-light leading-relaxed text-slate-500 flex justify-center items-center gap-4 absolute bg-white right-0 bottom-1/2 transform translate-y-1/2">
                      <button
                        onClick={() => {
                          setSelectedId(item.id);
                          setEditIndikator(true);
                        }}
                      >
                        <SquarePen strokeWidth={0.5} size={24} />
                      </button>
                      <button
                        onClick={() => {
                          setSelectedId(item.id);
                          setDeleteIndidikator(true);
                        }}
                      >
                        <Trash color="#ff1717" strokeWidth={0.5} size={24} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {tambahDataIndikator && (
            <FormTambahIndikator
              onClose={() => {
                setTambahDataIndikator(false);
                refresh();
              }}
            />
          )}

          {/* edit indikator */}
          {EditIndikator && (
            <EditIndikatorModal
              id={selectedId}
              cancel={() => setEditIndikator(false)}
              onSuccess={()=>{
                setEditIndikator(false)
                refresh()
              }}
            />
          )}

          {/* hapus indikator */}
          {deleteIndikator && (
            <DeleteIndikator
              id={selectedId}
              cancel={() => setDeleteIndidikator(false)}
              onSuccess={() => {
                setDeleteIndidikator(false);
                refresh();
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default IndikatorCard;

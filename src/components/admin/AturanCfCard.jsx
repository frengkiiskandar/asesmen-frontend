import { useState } from "react";
import {
  Plus,
  SlidersHorizontal,
  Trash2,
  Pencil,
  X,
  Search,
  Check,
  ChevronDown,
} from "lucide-react";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { Button } from "@/components/ui/button";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import spektrumStyle from "@/lib/spektrumStyle.json";

// const [deleteAturanCf, setDeleteAturanCf] = useState(false);
// const [selectedId, setSelectedId] = useState(null);

const AturanCfCard = ({
  data = [],
  dataSpektrum = [],
  dataGejala = [],
  onSubmit,
  onEdit,
  onDelete,
}) => {
  const [form, setForm] = useState({
    spektrum_id: "",
    gejala_id: "",
    cf_pakar: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");

  // Drawer indikator
  const [openDrawer, setOpenDrawer] = useState(false);
  const [selectedGejala, setSelectedGejala] = useState("");
  const [searchGejala, setSearchGejala] = useState("");

  const [openSpektrum, setOpenSpektrum] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setForm({
      spektrum_id: "",
      gejala_id: "",
      cf_pakar: "",
    });

    setSelectedGejala("");
    setSearchGejala("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      spektrum_id: Number(form.spektrum_id),
      gejala_id: Number(form.gejala_id),
      cf_pakar: Number(form.cf_pakar),
    };

    const success = editingId
      ? await onEdit(editingId, payload)
      : await onSubmit(payload);

    if (success) resetForm();
  };

  const handleEdit = (item) => {
    setEditingId(item.id);

    setForm({
      spektrum_id: String(item.spektrum_id),
      gejala_id: String(item.gejala_id),
      cf_pakar: String(item.cf_pakar),
    });

    setSelectedGejala(String(item.gejala_id));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Membuka drawer
  const handleOpenDrawer = () => {
    setSelectedGejala(form.gejala_id);
    setSearchGejala("");
    setOpenDrawer(true);
  };

  // Menggunakan indikator terpilih
  const handleSelectGejala = () => {
    if (!selectedGejala) return;

    setForm((prev) => ({
      ...prev,
      gejala_id: selectedGejala,
    }));

    setOpenDrawer(false);
  };

  // Indikator terpilih
  const selectedGejalaData = dataGejala.find(
    (item) => String(item.id) === form.gejala_id,
  );

  // Filter indikator di drawer
  const filteredGejala = dataGejala.filter((item) =>
    item.indikator?.toLowerCase().includes(searchGejala.toLowerCase()),
  );

  // Filter tabel
  const filteredData = data.filter((item) => {
    const matchFilter = !filter || String(item.spektrum_id) === filter;

    const matchSearch =
      item.gejala?.indikator?.toLowerCase().includes(search.toLowerCase()) ||
      item.spektrum?.namaSpektrum?.toLowerCase().includes(search.toLowerCase());

    return matchFilter && matchSearch;
  });

  return (
    <div className="space-y-6 ">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Pengaturan Nilai CF Pakar
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Atur hubungan indikator dengan spektrum emosional.
          </p>
        </div>

        <span className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500">
          <SlidersHorizontal size={14} />
          {data.length} Aturan
        </span>
      </div>

      {/* Form */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-slate-800">
              {editingId ? "Edit Aturan CF" : "Tambah Aturan CF"}
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Masukkan nilai CF pakar dari 0 sampai 1.
            </p>
          </div>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-red-500"
            >
              <X size={15} />
              Batal
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-3">
            {/* Spektrum */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600 ">
                Spektrum Emosional
              </label>

              <Collapsible
                open={openSpektrum}
                onOpenChange={setOpenSpektrum}
                className="relative w-full"
              >
                <CollapsibleTrigger asChild>
                  <button
                    type="button"
                    className=" flex min-w-[350px]  items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-left text-sm transition hover:border-teal-600"
                  >
                    <span
                      className={
                        form.spektrum_id ? "text-slate-700" : "text-slate-400"
                      }
                    >
                      {dataSpektrum.find(
                        (item) => String(item.id) === form.spektrum_id,
                      )?.namaSpektrum || "Pilih spektrum"}
                    </span>

                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-slate-400 transition-transform ${
                        openSpektrum ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </CollapsibleTrigger>

                <CollapsibleContent className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                  <div className="max-h-60 overflow-y-auto p-2">
                    {dataSpektrum.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({
                            ...prev,
                            spektrum_id: String(item.id),
                          }));
                          setOpenSpektrum(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm transition ${
                          form.spektrum_id === String(item.id)
                            ? "bg-teal-50 font-semibold text-teal-700"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {item.namaSpektrum}

                        {form.spektrum_id === String(item.id) && (
                          <Check size={16} className="text-teal-700" />
                        )}
                      </button>
                    ))}
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>

            {/* Gejala / Indikator */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Gejala / Indikator
              </label>

              <button
                type="button"
                onClick={handleOpenDrawer}
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-left text-sm outline-none transition hover:border-teal-600 focus:border-teal-600"
              >
                <span
                  className={
                    selectedGejalaData
                      ? "truncate text-slate-700"
                      : "text-slate-400"
                  }
                >
                  {selectedGejalaData?.indikator || "Pilih indikator"}
                </span>

                <ChevronDown size={16} className="shrink-0 text-slate-400" />
              </button>
            </div>

            {/* CF Pakar */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Nilai CF Pakar
              </label>

              <input
                type="number"
                name="cf_pakar"
                value={form.cf_pakar}
                onChange={handleChange}
                min="0"
                max="1"
                step="0.01"
                placeholder="Contoh: 0.85"
                required
                className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-teal-600"
              />
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              disabled={!form.gejala_id || !form.spektrum_id}
              className="flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={16} />
              {editingId ? "Simpan Perubahan" : "Tambah Aturan"}
            </button>
          </div>
        </form>
      </div>

      {/* Tabel */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm gsapanimation">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <h3 className="font-semibold text-slate-800">Daftar Aturan CF</h3>

            <p className="mt-1 text-xs text-slate-500">
              Data nilai CF berdasarkan indikator dan spektrum.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {/* Search */}
            <div className="relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari indikator..."
                className="w-44 rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-xs outline-none focus:border-teal-600"
              />
            </div>

            {/* Filter */}
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-teal-600"
            >
              <option value="">Semua spektrum</option>

              {dataSpektrum.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.namaSpektrum}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="w-16 px-5 py-4">No</th>
                <th className="px-5 py-4">Spektrum</th>
                <th className="px-5 py-4">Indikator</th>
                <th className="px-5 py-4">CF Pakar</th>
                <th className="px-5 py-4 text-center">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredData.map((item, index) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-slate-100 px-2 py-1 font-mono text-[11px] font-bold text-slate-600">
                      {index + 1}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    {(() => {
                      const nama = item.spektrum?.namaSpektrum?.toLowerCase();
                      const tampilan = spektrumStyle[nama] || {
                        warna: "bg-slate-100 text-slate-500",
                      };

                      return (
                        <span
                          className={`rounded-full capitalize px-3 py-1.5 text-xs ${tampilan.text} font-semibold ${tampilan.bg}`}
                        >
                          {item.spektrum?.namaSpektrum}
                        </span>
                      );
                    })()}
                  </td>

                  <td className="max-w-sm px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {item.gejala?.indikator}
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {item.gejala?.kuesioner_gejala}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="font-mono text-sm font-bold text-slate-700">
                      {Number(item.cf_pakar).toFixed(2)}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-teal-50 hover:text-teal-700"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        // onClick={() => {
                        //   setDeleteAturanCf(true);
                        //   setSelectedId(item.id);
                        // }}
                        className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredData.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    Data aturan CF tidak ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Drawer Pemilihan Indikator */}
      <Drawer
        open={openDrawer}
        onOpenChange={setOpenDrawer}
        swipeDirection="right"
      >
        <DrawerContent className="ml-auto my-3 h-auto w-full max-w-lg rounded-l-2xl rounded-r-none bg-white text-slate-900 border-none">
          <DrawerHeader>
            <DrawerTitle>Pilih Indikator</DrawerTitle>

            <DrawerDescription className="my-2">
              Pilih indikator yang akan dihubungkan dengan spektrum emosional.
            </DrawerDescription>
          </DrawerHeader>

          <div className="flex-1 overflow-y-auto px-4 pb-4">
            {/* Search indikator */}
            <div className="relative mb-4">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={searchGejala}
                onChange={(e) => setSearchGejala(e.target.value)}
                placeholder="Cari indikator..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-teal-600"
              />
            </div>

            {/* Daftar indikator */}
            <RadioGroup
              value={selectedGejala}
              onValueChange={setSelectedGejala}
              className="space-y-2"
            >
              {filteredGejala.map((item) => (
                <label
                  key={item.id}
                  htmlFor={`gejala-${item.id}`}
                  className={`flex cursor-pointer items-start justify-between gap-4 rounded-xl border p-4 transition ${
                    selectedGejala === String(item.id)
                      ? "border-teal-600 bg-teal-50"
                      : "border-slate-200 hover:border-teal-300"
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-semibold !text-black">
                      {item.indikator}
                    </p>

                    <p className="text-xs leading-relaxed text-slate-500">
                      {item.kuesioner_gejala}
                    </p>
                  </div>

                  <RadioGroupItem
                    id={`gejala-${item.id}`}
                    value={String(item.id)}
                    className="mt-1"
                  />
                </label>
              ))}
            </RadioGroup>

            {filteredGejala.length === 0 && (
              <p className="py-10 text-center text-sm text-slate-400">
                Indikator tidak ditemukan.
              </p>
            )}
          </div>

          <DrawerFooter className="border-t border-slate-100">
            <Button
              onClick={handleSelectGejala}
              disabled={!selectedGejala}
              className="bg-teal-700 hover:bg-teal-800 text-white py-1"
            >
              <Check size={16} />
              Gunakan Indikator
            </Button>

            <DrawerClose render={<Button variant="outline">Batal</Button>} />
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default AturanCfCard;

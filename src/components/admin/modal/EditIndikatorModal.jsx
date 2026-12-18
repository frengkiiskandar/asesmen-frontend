import { useEffect, useState } from "react";
import { X, Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import toast from "react-hot-toast";
import { createPortal } from "react-dom";

export default function EditIndikatorModal({ id, cancel, onSuccess }) {
  const [indikator, setIndikator] = useState("");
  const [kuesioner, setKuesioner] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [loading, setLoading] = useState(false);

  const getIndikatorById = async () => {
    try {
      const response = await apiFetch(`/gejala/${id}`);
      const result = await response.json();
      // console.log("getbyud", result);

      if (!response.ok) {
        throw new Error(result.message || "gagal memuat data");
      }
      setIndikator(result.indikator);
      setKuesioner(result.kuesioner_gejala);
      setDeskripsi(result.deskripsi);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getIndikatorById();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await apiFetch(`/gejala/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          indikator,
          kuesioner_gejala: kuesioner,
          deskripsi,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.msg || "Gagal menambahkan data");
      }
      setLoading(false);
      onSuccess();
      toast.success("data berhasil ditambahkan");
    } catch (error) {
      console.log(error.message);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      onClick={cancel}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Edit Indikator
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Ubah Indikator dan Kuesioner pernyataan
            </p>
          </div>

          <button
            type="button"
            onClick={cancel}
            className="rounded-md p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-5 px-6 py-6 text-black/75">
            <div className="space-y-2 font-semibold text-black">
              <label className="text-sm font-medium text-slate-700">
                Nama Indikator
              </label>
              <input
                type="text"
                value={indikator}
                onChange={(e) => setIndikator(e.target.value)}
                placeholder="Contoh: Mudah tersinggung"
                required
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Pernyataan Kuesioner
              </label>
              <textarea
                value={kuesioner}
                onChange={(e) => setKuesioner(e.target.value)}
                placeholder="Deskripsi indikator emosional"
                rows={4}
                required
                className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Deskripsi
              </label>
              <textarea
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                placeholder="Masukkan saran untuk indikator terkait"
                rows={3}
                required
                className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
              />
            </div>

            {/* {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            )} */}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
            <button
              type="button"
              onClick={cancel}
              disabled={loading}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-800 disabled:opacity-60"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}

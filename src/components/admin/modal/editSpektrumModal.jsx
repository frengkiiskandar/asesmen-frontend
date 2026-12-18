import { useEffect, useState } from "react";
import { X, Save } from "lucide-react";
import { apiFetch } from "@/lib/api";
import toast from "react-hot-toast";
import { createPortal } from "react-dom";

export default function EditSpektrumModal({ id, onClose }) {
  const [namaSpektrum, setNamaSpektrum] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [saran, setSaran] = useState("");

  const [loading, setLoading] = useState(false);

  const getDataSpektrumById = async () => {
    try {
      const response = await apiFetch(`/spektrum/${id}`);
      const result = await response.json();
      console.log("rsult", result);

      if (!response.ok) {
        throw new Error(result.msg || "Gagal mengambil data spektrum");
      }
      setNamaSpektrum(result.namaSpektrum);
      setDeskripsi(result.deskripsi);
      setSaran(result.saran);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getDataSpektrumById();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await apiFetch(`/spektrum/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          namaSpektrum,
          deskripsi,
          saran,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.msg || "Gagal memperbarui data");
      }

      toast.success("Data spektrum berhasil diperbarui");
      onClose();
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Gagal memperbarui data");
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Edit Spektrum Emosional
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Perbarui informasi spektrum emosional.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 px-6 py-6 text-black/65">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Nama Spektrum
              </label>
              <input
                type="text"
                name="namaSpektrum"
                value={namaSpektrum}
                onChange={(e) => setNamaSpektrum(e.target.value)}
                required
                placeholder="Contoh: Kecemasan"
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Deskripsi
              </label>
              <textarea
                name="deskripsi"
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                required
                rows={3}
                placeholder="Masukkan deskripsi spektrum..."
                className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Saran
              </label>
              <textarea
                name="saran"
                value={saran}
                onChange={(e) => setSaran(e.target.value)}
                required
                rows={3}
                placeholder="Masukkan saran penanganan..."
                className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-600/10"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-50"
            >
              <Save size={16} />
              {loading ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}

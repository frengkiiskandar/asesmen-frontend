import { createPortal } from "react-dom";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { apiFetch } from "@/lib/api";
import toast from "react-hot-toast";

export default function DeleteIndikator({ id, cancel, onSuccess }) {
  const handleDeleteIndikator = async (e) => {
    e.preventDefault();
    try {
      const response = await apiFetch(`/gejala/${id}`, {
        method: "DELETE",
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "gagal menghapus data");
      }
    //   console.log(result);
    toast.success('Berhasil  menghapus  data')
      onSuccess();
    } catch (error) {
      console.log(error.message);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
      onClick={() => cancel()}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between px-6 pt-6">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-full bg-red-50">
              <AlertTriangle size={21} className="text-red-600" />
            </div>

            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Hapus Data?
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>
          </div>

          <button onClick={() => cancel()}>
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-5">
          <p className="text-sm text-slate-600">
            Apakah kamu yakin ingin menghapus data ini? Data yang sudah dihapus
            tidak dapat dikembalikan.
          </p>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
          <button
            onClick={() => cancel()}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm"
          >
            Batal
          </button>

          <button
            onClick={handleDeleteIndikator}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
          >
            <Trash2 size={16} />
            Hapus
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

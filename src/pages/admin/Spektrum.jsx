import SpektrumCard from "@/components/admin/SpektrumCard";
import useGsapAnimation from "@/hooks/useGsapAnimation";
import { apiFetch } from "@/lib/api";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import FormAddSpektrum from "@/components/admin/FormAddSpektrum";
import toast from "react-hot-toast";
import EmptyState from "@/components/admin/EmptyState";

export default function Spektrum() {
  const [dataSpektrum, setDataSpektrum] = useState([]);
  const containerRef = useGsapAnimation();
  const [addSpektrum, setAddSpektrum] = useState(false);

  const getDataSpektrum = async () => {
    try {
      const response = await apiFetch("/spektrum");
      const result = await response.json();

      // console.log(result);
      if (!response.ok) {
        throw new Error(response.error || "gagal memuat data");
      }
      setDataSpektrum(result);
    } catch (error) {
      console.log(error);
    }
  };

  // untuk hapus data ke modal dlete
  const deleteSpektrum = async (id) => {
    try {
      const response = await apiFetch(`/spektrum/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.msg || "Gagal menghapus data");
      }

      toast.success("Data berhasil dihapus");
      await getDataSpektrum();
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Gagal menghapus data");
    }
  };

  useEffect(() => {
    getDataSpektrum();
  }, []);

  return (
    <div ref={containerRef}>
      <div className="space-y-2 gsapanimation">
        <h1 className="text-green-800">DATA REFERENSI</h1>
        <h1 className="font-semibold text-3xl">Data Spektrum Emosional</h1>
        <p className="mb-5">
          Data spektrum yang digunakan dalam asesmen beserta indikator
          penyusunnya.
        </p>
        <button
          className="mb-5 px-4 py-2 rounded-md bg-teal-700 text-white flex justify-center items-center gap-2"
          onClick={() => setAddSpektrum(true)}
        >
          Tambah
          <Plus color="#ffffff" strokeWidth={1.25} />
        </button>
        {dataSpektrum.length === 0 ? (
          <EmptyState />
        ) : (
          <SpektrumCard
            data={dataSpektrum}
            onDelete={deleteSpektrum}
            onRefresh={getDataSpektrum}
          />
        )}
      </div>

      {addSpektrum && (
        <FormAddSpektrum
          onClose={() => setAddSpektrum(false)}
          onSuccess={getDataSpektrum}
        />
      )}
    </div>
  );
}

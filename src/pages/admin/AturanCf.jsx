import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { apiFetch } from "@/lib/api";
import AturanCfCard from "@/components/admin/AturanCfCard";
import useGsapAnimation from "@/hooks/useGsapAnimation";

export default function AturanCf() {
  const [aturan, setAturan] = useState([]);
  const [spektrum, setSpektrum] = useState([]);
  const [gejala, setGejala] = useState([]);
  const [loading, setLoading] = useState(true);

  // efek gsap
  const containerRef = useGsapAnimation(loading);

  const getData = async () => {
    try {
      setLoading(true);

      const [resAturan, resSpektrum, resGejala] = await Promise.all([
        apiFetch("/aturancf"),
        apiFetch("/spektrum"),
        apiFetch("/gejala"),
      ]);
      

      if (!resAturan.ok || !resSpektrum.ok || !resGejala.ok) {
        throw new Error("Gagal mengambil data");
      }

      const [dataAturan, dataSpektrum, dataGejala] = await Promise.all([
        resAturan.json(),
        resSpektrum.json(),
        resGejala.json(),
      ]);

      setAturan(dataAturan);
      setSpektrum(dataSpektrum);
      setGejala(dataGejala);

      console.log('data spektru nya', dataSpektrum);
      
    } catch (error) {
      console.error(error);
      toast.error("Gagal mengambil data aturan CF");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  // Tambah aturan
  const createAturan = async (payload) => {
    try {
      const response = await apiFetch("/aturancf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.msg || "Gagal menambahkan aturan");
        return false;
      }

      toast.success(result.msg);
      await getData();

      return true;
    } catch (error) {
      console.error(error);
      toast.error("Terjadi kesalahan");
      return false;
    }
  };

  // Edit aturan
  const updateAturan = async (id, payload) => {
    try {
      const response = await apiFetch(`/aturancf/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.msg || "Gagal memperbarui aturan");
        return false;
      }

      toast.success(result.msg);
      await getData();

      return true;
    } catch (error) {
      console.error(error);
      toast.error("Terjadi kesalahan");
      return false;
    }
  };

  // Hapus aturan
  const deleteAturan = async (id) => {
    const konfirmasi = window.confirm(
      "Apakah kamu yakin ingin menghapus aturan ini?",
    );

    if (!konfirmasi) return;

    try {
      const response = await apiFetch(`/aturancf/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.msg || "Gagal menghapus aturan");
        return;
      }

      toast.success(result.msg);
      await getData();
    } catch (error) {
      console.error(error);
      toast.error("Terjadi kesalahan");
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-sm text-slate-500">
        Memuat data aturan CF...
      </div>
    );
  }

  return (
    <div ref={containerRef}>
      {loading ? (
        <div className="py-20 text-center text-sm text-slate-500">
          Memuat data aturan CF...
        </div>
      ) : (
        <AturanCfCard
          data={aturan}
          dataSpektrum={spektrum}
          dataGejala={gejala}
          onSubmit={createAturan}
          onEdit={updateAturan}
          onDelete={deleteAturan}
        />
      )}
    </div>
  );
}

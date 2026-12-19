import IndikatorCard from "@/components/admin/IndikatorCard";
import { apiFetch } from "@/lib/api";
import { useEffect, useState } from "react";
import useGsapAnimation from "@/hooks/useGsapAnimation";
import EmptyState from "@/components/admin/EmptyState";
import FormTambahIndikator from "@/components/admin/FormTambahIndikator";

export default function Indikator() {
  const containerRef = useGsapAnimation();
  const [gejala, setGejala] = useState([]);

  const [tambahDataIndikator, setTambahDataIndikator] = useState(false);
  const getDataSpektrum = async () => {
    try {
      const response = await apiFetch("/gejala");
      const result = await response.json();
      // console.log(result);
      if (!response.ok) {
        throw new Error(result.error || "gagal memuat data");
      }
      setGejala(result);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDataSpektrum();
  }, []);

  return (
    <div ref={containerRef}>
      <div className="space-y-2 gsapanimation">
        <h1 className="text-green-800">DATA REFERENSI</h1>
        <h1 className="font-semibold text-3xl">
          Data Indikator & Pernyataan Asesmen
        </h1>
        <p className="mb-5">
          Setiapindikator memiliki nilai CF pakar yang menjadi dasar perhitungan
          Certainty Factor
        </p>
        <button
          className="px-4 py-2 rounded-md text-white bg-teal-700 hover:bg-teal-800 transition-colors duration-200 ease-in"
          onClick={() => setTambahDataIndikator(true)}
        >
          Tambah Data
        </button>

        {/* data indikator gejala */}
        {gejala.length === 0 ? (
          <EmptyState />
        ) : (
          <IndikatorCard data={gejala} refresh={() => getDataSpektrum()} />
        )}
      </div>
      {tambahDataIndikator && (
        <FormTambahIndikator
          onClose={() => {
            (setTambahDataIndikator(false), getDataSpektrum());
          }}
        />
      )}
    </div>
  );
}

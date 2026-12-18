import IndikatorCard from "@/components/admin/IndikatorCard";
import { apiFetch } from "@/lib/api";
import { useEffect, useState } from "react";
import useGsapAnimation from "@/hooks/useGsapAnimation";

export default function Indikator() {
  const containerRef = useGsapAnimation();
  const [gejala, setGejala] = useState([]);

  const getDataSpektrum = async () => {
    try {
      const response = await apiFetch("/gejala");
      const result = await response.json();
      // console.log(result);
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
        {/* data indikator gejala */}
        <IndikatorCard data={gejala} refresh={() => getDataSpektrum()} />
      </div>
    </div>
  );
}

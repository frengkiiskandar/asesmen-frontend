import MahasiswaTable from "@/components/tables/MahasiswaTable";
import useGsapAnimation from "@/hooks/useGsapAnimation";
import { apiFetch } from "@/lib/api";
import React, { useEffect, useState } from "react";

const Mahasiswa = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const containerRef = useGsapAnimation();

  useEffect(() => {
    const dataMahasiswa = async () => {
      try {
        const response = await apiFetch(
          `/mahasiswa?search=${encodeURIComponent(search)}`,
        );

        const result = await response.json();
        setData(result);
      } catch (error) {
        console.log(error);
      }
    };

    dataMahasiswa();
  }, [search]);

  return (
    <div ref={containerRef}>
      <div className="space-y-2 gsapanimation">
        <h1 className="text-green-800">DATA MAHASISWA</h1>

        <h1 className="font-semibold text-3xl">Data Mahasiswa</h1>

        <p className="mb-5">
          Data Mahasiswa Bimbingan Konseling dan riwayat asesmennya
        </p>

        <MahasiswaTable data={data} search={search} setSearch={setSearch} />
      </div>
    </div>
  );
};

export default Mahasiswa;

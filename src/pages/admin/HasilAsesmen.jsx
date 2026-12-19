import EmptyState from "@/components/admin/EmptyState";
import HasilAsesmenTable from "@/components/tables/HasilAsesmenTable";
import useGsapAnimation from "@/hooks/useGsapAnimation";
import { apiFetch } from "@/lib/api";
import React, { useEffect, useState } from "react";

const HasilAsesmen = () => {
  const [data, setdta] = useState([]);
  const [search, setSearch] = useState("");
  const containerRef = useGsapAnimation();

  const getdataHasilAsesmen = async () => {
    try {
      const response = await apiFetch(
        `/hasilasesmen?${new URLSearchParams({ search })}`,
      );
      const result = await response.json();
      console.log(result);
      setdta(result);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getdataHasilAsesmen();
  }, [search]);

  return (
    <div ref={containerRef}>
      <div className="space-y-2 gsapanimation">
        <h1 className="text-green-800">HASIL ASESMEN</h1>

        <h1 className="font-semibold text-3xl">Data Hasil Asesmen Mahasiswa</h1>

        <p className="mb-5">
          Seluruh hasil asesmen mahasiswa beserta spektrum emosional tertinggi
        </p>

        {/* tabel hasil asesmen */}
        {data.length === 0 ? (
          <EmptyState />
        ) : (
          <HasilAsesmenTable
            data={data}
            search={search}
            setSearch={setSearch}
          />
        )}
      </div>
    </div>
  );
};

export default HasilAsesmen;

import React, { useState } from "react";
import { SquarePen, Trash } from "lucide-react";
import DeleteModal from "./modal/DeleteModal";
import EditSpektrumModal from "./modal/editSpektrumModal";
import spektrumStyle from "@/lib/spektrumStyle.json";

const SpektrumCard = ({ data, onDelete, onRefresh }) => {
  const info = [
    { spektrum: "kecemasan", warna: "#ed7d37" },
    { spektrum: "kesedihan", warna: "#5086c1" },
    { spektrum: "kemarahan", warna: "#dc4545" },
    { spektrum: "ketakutan", warna: "#8055a5" },
    { spektrum: "kebahagiaan", warna: "#eab83f" },
    { spektrum: "kekecewaan", warna: "#559b72" },
    { spektrum: "kesepian", warna: "#d36ca5" },
  ];

  // edit data
  const [editDataSpektrum, setEditDataSpektrum] = useState(null);

  const [deleteData, setDeleteData] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const confirmDelete = () => {
    onDelete(selectedId);
    setDeleteData(false);
    setSelectedId(null);
  };

  return (
    <div className="flex flex-wrap justify-start items-start gap-5">
      {data.map((value) => {
        const warnaSpektrum = info.find(
          (item) => item.spektrum === value.namaSpektrum.toLowerCase(),
        );

        const warna = spektrumStyle[value.namaSpektrum.warna];
        console.log("wrna spektruuuum", warna);
        return (
          <div
            key={value.id}
            className="rounded-2xl border border-red-300 border-t-[10px] p-4 max-w-[400px] h-[350px] space-y-3 relative group"
            style={{
              borderTopColor: warnaSpektrum?.warna || "#94a3b8",
            }}
          >
            {/* Header */}
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-base first-letter:uppercase">
                {value.namaSpektrum}
              </h2>

              <span
                className="text-xs px-4 py-1 rounded-full font-medium"
                style={{
                  backgroundColor: `${warnaSpektrum?.warna}20`,
                  color: warnaSpektrum?.warna || "#64748b",
                }}
              >
                {value.aturan_cfs.length} indikator
              </span>
            </div>

            {/* Deskripsi */}
            <p className="text-sm text-slate-600 first-letter:uppercase">
              {value.deskripsi}
            </p>

            {/* Daftar indikator */}
            <div className="space-y-2">
              <h3 className="font-medium text-sm">Indikator:</h3>

              {value.aturan_cfs.map((aturan) => (
                <div
                  key={aturan.id}
                  className="bg-gray-200 text-white/30 rounded-full px-3 py-1"
                >
                  <p className="text-sm text-slate-700">
                    {aturan.gejala.indikator}
                  </p>
                </div>
              ))}
            </div>

            {/* edit sedikit */}
            <div className="absolute bottom-2 right-1/2 transform translate-x-1/2 w-full text-center space-x-5 hidden group-hover:block">
              <button
                onClick={() => {
                  setSelectedId(value.id);
                  setEditDataSpektrum(true);
                }}
              >
                <SquarePen color="#030303" strokeWidth={0.5} />
              </button>
              <button
                onClick={() => {
                  setDeleteData(true);
                  setSelectedId(value.id);
                }}
              >
                <Trash color="#ff0000" strokeWidth={0.5} />
              </button>
            </div>
          </div>
        );
      })}

      {editDataSpektrum && (
        <EditSpektrumModal
          id={selectedId}
          onClose={() => {
            setEditDataSpektrum(false);
            onRefresh();
          }}
        />
      )}

      {deleteData && (
        <DeleteModal
          id={selectedId}
          onClose={() => {
            setDeleteData(false);
            setSelectedId(null);
          }}
          onSuccess={confirmDelete}
        />
      )}
    </div>
  );
};

export default SpektrumCard;

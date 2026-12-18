import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const warna = {
  Kecemasan: "bg-amber-100 text-amber-600",
};

export default function RiwayatList({ items }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
        <div>
          <h3 className="text-[15px] font-bold">Riwayat asesmen</h3>
          <p className="mt-1 text-[13px] text-slate-500">
            Pantau perubahan gambaran emosional dari waktu ke waktu.
          </p>
        </div>
        <Link to="/admin/riwayat" className="flex shrink-0 items-center gap-2 text-[13px] font-semibold text-teal-700">
          Lihat semua <ChevronRight size={15} />
        </Link>
      </div>

      <ul className="divide-y divide-slate-100 px-6 py-2">
        {items.map((item) => {
          const color = warna[item.spektrum] ?? "bg-teal-50 text-teal-700";
          return (
            <li key={item.id}>
              <Link to="/admin/riwayat" className="flex items-center gap-3.5 py-3.5">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold ${color}`}>
                  {item.nilai}%
                </span>
                <span className="flex-1">
                  <span className="block text-[13px] font-semibold">{item.spektrum}</span>
                  <span className="block text-xs text-slate-500">{item.tanggal}</span>
                </span>
                <span className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold sm:flex ${color}`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current" /> {item.spektrum}
                </span>
                <ChevronRight size={15} className="text-slate-300" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

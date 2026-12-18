import { Link, useOutletContext } from "react-router-dom";
import { Layers, ListChecks, SlidersHorizontal } from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import { useAuth } from "@/lib/auth-context";

export default function Dashboard() {
  const { data } = useOutletContext();
  const user = useAuth();
  const name = (user?.name ?? "Konselor").split(" ")[0];

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-white to-teal-50 p-6 shadow-sm sm:p-9">
        <h2 className="text-[32px] font-bold leading-tight tracking-tight">
          Halo, {name}.
        </h2>
        <p className="mt-3 text-sm text-slate-500">
          Atur spektrum, pertanyaan gejala, dan nilai CF pakar di sini.
        </p>
        <Link
          to="/admin/aturan-cf"
          className="mt-6 inline-block rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Atur Nilai CF
        </Link>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          label="Spektrum"
          value={data.spektrum.length}
          hint="Jumlah spektrum emosional"
          icon={Layers}
        />
        <StatCard
          label="Gejala"
          value={data.gejala.length}
          hint="Jumlah pertanyaan kuesioner"
          icon={ListChecks}
          tone="amber"
        />
        <StatCard
          label="Aturan CF"
          value={data.aturan.length}
          hint="Jumlah nilai pakar"
          icon={SlidersHorizontal}
          tone="slate"
        />
      </div>
    </div>
  );
}

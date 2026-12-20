import { apiFetch } from "@/lib/api";
import {
  Layers,
  ListChecks,
  SlidersHorizontal,
  ClipboardCheck,
  ArrowRight,
  CircleCheck,
  TriangleAlert,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";

/* ---------- Data dummy ---------- */
const user = sessionStorage.getItem("userLogin");

const spektrum = [
  {
    id: 1,
    label: "Kecemasan",
    rules: 12,
    avgCf: 0.68,
    hasil: 46,
    hex: "#0f766e",
    bar: "bg-teal-600",
  },
  {
    id: 2,
    label: "Ketakutan",
    rules: 9,
    avgCf: 0.61,
    hasil: 24,
    hex: "#0284c7",
    bar: "bg-sky-600",
  },
  {
    id: 3,
    label: "Anxiety",
    rules: 11,
    avgCf: 0.72,
    hasil: 38,
    hex: "#d97706",
    bar: "bg-amber-600",
  },
  {
    id: 4,
    label: "Kemarahan",
    rules: 7,
    avgCf: 0.55,
    hasil: 17,
    hex: "#dc2626",
    bar: "bg-red-600",
  },
  {
    id: 5,
    label: "Kesedihan",
    rules: 10,
    avgCf: 0.64,
    hasil: 31,
    hex: "#4f46e5",
    bar: "bg-indigo-600",
  },
];

const stats = {
  spektrum: 5,
  gejala: 32,
  aturan: 49,
  hasil: 156,
};

const mingguan = [
  { hari: "Sen", total: 14 },
  { hari: "Sel", total: 22 },
  { hari: "Rab", total: 18 },
  { hari: "Kam", total: 27 },
  { hari: "Jum", total: 31 },
  { hari: "Sab", total: 9 },
  { hari: "Min", total: 6 },
];

const hasilTerbaru = [
  {
    nama: "Aulia Rahmawati",
    spektrum: "Kecemasan",
    persen: 82,
    tanggal: "19 Des 2026",
  },
  {
    nama: "Bima Prakoso",
    spektrum: "Anxiety",
    persen: 74,
    tanggal: "19 Des 2026",
  },
  {
    nama: "Citra Maharani",
    spektrum: "Kesedihan",
    persen: 66,
    tanggal: "18 Des 2026",
  },
  {
    nama: "Dimas Saputra",
    spektrum: "Kemarahan",
    persen: 58,
    tanggal: "18 Des 2026",
  },
  {
    nama: "Eka Lestari",
    spektrum: "Ketakutan",
    persen: 71,
    tanggal: "17 Des 2026",
  },
];

const peringatan = [
  "2 gejala belum dipakai di aturan CF mana pun.",
  "Spektrum Kemarahan baru memiliki 7 aturan, paling sedikit dibanding lainnya.",
];

const tones = {
  teal: "bg-teal-50 text-teal-700",
  amber: "bg-amber-50 text-amber-700",
  slate: "bg-slate-100 text-slate-700",
  indigo: "bg-indigo-50 text-indigo-700",
};

/* ---------- Komponen kecil ---------- */
function StatCard({ label, value, hint, icon: Icon, tone = "teal", trend }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone]}`}
        >
          <Icon size={22} strokeWidth={1.75} />
        </span>
        {trend && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
            <TrendingUp size={12} />
            {trend}
          </span>
        )}
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      <p className="mt-1 text-sm font-medium text-slate-700">{label}</p>
      <p className="text-xs text-slate-500">{hint}</p>
    </div>
  );
}

function Panel({ title, subtitle, action, children, className = "" }) {
  return (
    <section
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 ${className}`}
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function Donut({ items }) {
  const total = items.reduce((s, i) => s + i.value, 0);
  const r = 52;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row lg:flex-col xl:flex-row">
      <div className="relative h-40 w-40 shrink-0">
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
          <circle
            cx="70"
            cy="70"
            r={r}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth="16"
          />
          {items.map((i) => {
            const len = (i.value / total) * c;
            const el = (
              <circle
                key={i.label}
                cx="70"
                cy="70"
                r={r}
                fill="none"
                stroke={i.color}
                strokeWidth="16"
                strokeDasharray={`${len} ${c - len}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-slate-900">{total}</span>
          <span className="text-[11px] text-slate-500">hasil</span>
        </div>
      </div>

      <ul className="w-full space-y-2.5 text-sm">
        {items.map((i) => (
          <li key={i.label} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-slate-600">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: i.color }}
              />
              {i.label}
            </span>
            <span className="font-semibold text-slate-900">
              {Math.round((i.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Halaman ---------- */
export default function Dashboard() {
  // State data dashboard
  const [dataDashboard, setDataDashboard] = useState(null);

  // Mengambil data statistik dari backend
  useEffect(() => {
    const getDataTotalDashboard = async () => {
      try {
        const response = await apiFetch("/dashboard");

        if (!response.ok) {
          throw new Error("Gagal mendapatkan data dashboard");
        }

        const result = await response.json();
        console.log(result);

        setDataDashboard(result);
      } catch (error) {
        console.log(error);
      }
    };

    getDataTotalDashboard();
  }, []);

  const maxRules = Math.max(...spektrum.map((s) => s.rules));
  const maxMingguan = Math.max(...mingguan.map((m) => m.total));
  const donutItems = spektrum.map((s) => ({
    label: s.label,
    value: s.hasil,
    color: s.hex,
  }));

  return (
    <div className="space-y-5">
      {/* Sambutan */}
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-white to-teal-50 p-6 shadow-sm sm:p-9">
        <h2 className="text-[32px] font-bold leading-tight tracking-tight">
          Halo,<span className="capitalize">{user}.</span>{" "}
        </h2>
        <p className="mt-3 text-sm text-slate-500">
          Atur spektrum, pertanyaan gejala, dan nilai CF pakar di sini.
        </p>
        <a
          href="/admin/aturan-cf"
          className="mt-6 inline-block rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Atur Nilai CF
        </a>
      </section>

      {/* Statistik */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Spektrum"
          value={dataDashboard?.totalSpektrum ?? 0}
          hint="Jumlah spektrum emosional"
          icon={Layers}
        />
        <StatCard
          label="Gejala"
          value={dataDashboard?.totalGejala ?? 0}
          hint="Jumlah pertanyaan kuesioner"
          icon={ListChecks}
          tone="amber"
        />
        <StatCard
          label="Aturan CF"
          value={dataDashboard?.totalAturanCf ?? 0}
          hint="Jumlah nilai pakar"
          icon={SlidersHorizontal}
          tone="slate"
        />
        <StatCard
          label="Hasil Asesmen"
          value={dataDashboard?.totalHasilAsesmen ?? 0}
          hint="Total asesmen mahasiswa"
          icon={ClipboardCheck}
          tone="indigo"
          trend="+12%"
        />
      </div>

      {/* Grafik utama */}
      <div className="grid gap-5 lg:grid-cols-5">
        <Panel
          title="Distribusi Hasil Asesmen"
          subtitle="Spektrum dominan dari seluruh asesmen"
          className="lg:col-span-2"
        >
          <Donut items={donutItems} />
        </Panel>

        <Panel
          title="Aturan CF per Spektrum"
          subtitle="Jumlah aturan dan rata-rata nilai CF pakar"
          className="lg:col-span-3"
          action={
            <a
              href="/admin/aturan-cf"
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 hover:text-teal-800"
            >
              Kelola <ArrowRight size={14} />
            </a>
          }
        >
          <ul className="space-y-5">
            {spektrum.map((s) => (
              <li key={s.id}>
                <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-slate-700">{s.label}</span>
                  <span className="text-xs text-slate-500">
                    {s.rules} aturan · rata-rata CF{" "}
                    <span className="font-semibold text-slate-800">
                      {s.avgCf.toFixed(2)}
                    </span>
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${s.bar}`}
                    style={{ width: `${(s.rules / maxRules) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* Aktivitas mingguan */}
      <Panel
        title="Asesmen Minggu Ini"
        subtitle="Jumlah asesmen yang masuk per hari"
      >
        <div className="flex h-48 items-end justify-between gap-2 sm:gap-4">
          {mingguan.map((m) => (
            <div
              key={m.hari}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <span className="text-xs font-semibold text-slate-700">
                {m.total}
              </span>
              <div
                className="w-full max-w-[44px] rounded-t-lg bg-gradient-to-t from-teal-700 to-teal-400"
                style={{ height: `${(m.total / maxMingguan) * 100}%` }}
              />
              <span className="text-xs text-slate-500">{m.hari}</span>
            </div>
          ))}
        </div>
      </Panel>

      {/* Informasi lain */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel
          title="Kelengkapan Data"
          subtitle="Hal yang perlu dilengkapi sebelum dipakai mahasiswa"
        >
          <ul className="space-y-3 text-sm">
            {peringatan.map((p) => (
              <li
                key={p}
                className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900"
              >
                <TriangleAlert size={18} className="mt-0.5 shrink-0" />
                <span>{p}</span>
              </li>
            ))}
            <li className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
              <CircleCheck size={18} className="mt-0.5 shrink-0" />
              <span>Semua spektrum sudah memiliki minimal satu aturan CF.</span>
            </li>
          </ul>
        </Panel>

        <Panel
          title="Asesmen Terbaru"
          subtitle="Lima hasil terakhir dari mahasiswa"
        >
          <ul className="divide-y divide-slate-100">
            {hasilTerbaru.map((h) => (
              <li
                key={h.nama}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-800">
                    {h.nama}
                  </p>
                  <p className="text-xs text-slate-500">
                    {h.spektrum} · {h.tanggal}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                  {h.persen}%
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

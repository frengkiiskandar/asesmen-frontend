import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, ClipboardList, Clock, Brain } from "lucide-react";

const info = [
  { icon: ClipboardList, text: "28 pertanyaan" },
  { icon: Clock, text: "± 8 menit" },
  { icon: Brain, text: "7 spektrum emosional" },
];

function greeting() {
  const h = new Date().getHours();
  if (h < 11) return "Selamat pagi";
  if (h < 15) return "Selamat siang";
  if (h < 18) return "Selamat sore";
  return "Selamat malam";
}

export default function HeroCard({ name }) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-teal-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-24 h-64 w-64 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-700">
          <Sparkles size={12} /> Asesmen Spektrum Emosional
        </span>

        <h2 className="mt-4 text-[32px] font-bold leading-tight tracking-tight">
          {greeting()}, {name}.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500">
          Luangkan sekitar 8 menit untuk mengenali gambaran kondisi emosional Anda dalam dua minggu
          terakhir. Tidak ada jawaban benar atau salah — jawab sejujur mungkin.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/admin/asesmen" className="flex items-center gap-3 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-700/20 hover:bg-teal-800">
            Mulai Asesmen <ArrowRight size={16} />
          </Link>
          <Link to="/admin/riwayat" className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold hover:bg-slate-50">
            Riwayat Asesmen
          </Link>
        </div>

        <ul className="mt-7 flex flex-wrap gap-6 text-[13px] text-slate-500">
          {info.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2">
              <Icon size={15} className="text-slate-400" /> {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

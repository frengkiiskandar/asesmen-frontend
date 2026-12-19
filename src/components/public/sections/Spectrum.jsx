import { Wind, Ghost, Zap, Flame, CloudRain, BarChart3 } from "lucide-react";

const spectrum = [
  {
    title: "Kecemasan",
    level: "Khawatir berlebihan",
    desc: "Sering merasa khawatir dan gelisah, sulit rileks, serta mudah memikirkan hal yang belum tentu terjadi.",
    icon: Wind,
    iconWrap: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
  },
  {
    title: "Ketakutan",
    level: "Merasa terancam",
    desc: "Merasa tidak aman atau takut menghadapi situasi tertentu, seperti ujian, presentasi, atau berinteraksi dengan orang lain.",
    icon: Ghost,
    iconWrap: "bg-sky-50 text-sky-700",
    dot: "bg-sky-500",
  },
  {
    title: "Anxiety",
    level: "Tegang secara fisik",
    desc: "Muncul gejala seperti jantung berdebar, napas pendek, tangan dingin, atau sulit berkonsentrasi saat menghadapi tekanan.",
    icon: Zap,
    iconWrap: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  {
    title: "Kemarahan",
    level: "Emosi sulit dikendalikan",
    desc: "Lebih mudah tersinggung dan kesal, bahkan meledak pada situasi yang sebenarnya sepele.",
    icon: Flame,
    iconWrap: "bg-red-50 text-red-700",
    dot: "bg-red-500",
  },
  {
    title: "Kesedihan",
    level: "Suasana hati menurun",
    desc: "Merasa murung, kehilangan semangat, mudah lelah, dan kurang tertarik pada aktivitas yang biasa disukai.",
    icon: CloudRain,
    iconWrap: "bg-indigo-50 text-indigo-700",
    dot: "bg-indigo-500",
  },
];

const sample = [
  { label: "Stres Akademik", value: 72, bar: "bg-amber-500" },
  { label: "Cemas", value: 54, bar: "bg-sky-500" },
  { label: "Murung", value: 31, bar: "bg-indigo-500" },
  { label: "Tenang & Stabil", value: 18, bar: "bg-emerald-500" },
];

const Spectrum = () => {
  return (
    <section
      id="spektrum"
      className="relative overflow-hidden border-y border-slate-100 bg-slate-50/70"
    >
      {/* soft decoration */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-sky-100/60 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-[85rem] px-6 py-20 lg:px-10 lg:py-28">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Spektrum Emosi
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Jenis kategori yang dipetakan
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600">
            Hasil asesmen tidak memberi satu label tunggal. Anda melihat
            gambaran beberapa kecenderungan sekaligus, lengkap dengan persentase
            keyakinannya.
          </p>
        </div>

        {/* Spectrum strip */}
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="h-2.5 w-full rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-400" />
          <div className="mt-3 flex justify-between text-xs font-medium text-slate-500">
            <span>Stabil</span>
            <span>Perlu perhatian</span>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {spectrum.map(({ title, level, desc, icon: Icon, iconWrap, dot }) => (
            <article
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${iconWrap}`}
                >
                  <Icon size={24} strokeWidth={1.75} />
                </span>
                <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {title}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                {level}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{desc}</p>
            </article>
          ))}

          {/* Sample result */}
          <article className="rounded-2xl bg-gradient-to-tl text-black/85 from-emerald-50 to-white p-6 shadow-lg sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 ">
              <BarChart3 size={18} />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                Contoh hasil
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {sample.map(({ label, value, bar }) => (
                <div key={label}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span >{label}</span>
                    <span className="font-semibold">{value}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-gray-300">
                    <div
                      className={`h-full rounded-full ${bar}`}
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 border-t border-white/15 pt-4 text-xs font-light leading-5 text-white!">
              Ilustrasi tampilan saja. Angka bukan data nyata.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Spectrum;

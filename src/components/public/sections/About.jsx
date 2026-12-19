import { GraduationCap, Timer, ShieldCheck, Check } from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Dirancang untuk kampus",
    desc: "Bahasa asesmen disusun untuk mahasiswa dan mudah dibaca oleh konselor.",
  },
  {
    icon: Timer,
    title: "Selesai dalam hitungan menit",
    desc: "Alur singkat dan jelas, bisa diisi kapan pun tanpa pendampingan.",
  },
  {
    icon: ShieldCheck,
    title: "Hasil terjaga kerahasiaannya",
    desc: "Jawaban hanya dapat diakses oleh mahasiswa dan admin yang berwenang.",
  },
];

const steps = [
  {
    title: "Mahasiswa mengisi kuesioner",
    desc: "Serangkaian pernyataan tentang kondisi emosional dijawab dengan tingkat keyakinan.",
  },
  {
    title: "Sistem menghitung Certainty Factor",
    desc: "Nilai keyakinan pengguna dikombinasikan dengan bobot pakar pada setiap indikator.",
  },
  {
    title: "Spektrum emosi ditampilkan",
    desc: "Hasil akhir menampilkan kategori spektrum beserta persentase keyakinannya.",
  },
];

const About = () => {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto grid w-full max-w-[85rem] items-start gap-14 px-6 py-20 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
        {/* Left */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Tentang Aplikasi
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Asesmen yang membantu memahami emosi
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600">
            Spektrum Emosi adalah platform asesmen akademik untuk memetakan
            kecenderungan emosional mahasiswa. Setiap jawaban diolah dengan
            pendekatan Certainty Factor, sehingga hasilnya terukur, transparan,
            dan dapat menjadi dasar pendampingan yang lebih tepat.
          </p>

          <ul className="mt-10 divide-y divide-slate-100 border-y border-slate-100">
            {features.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="flex items-start gap-4 py-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/60 px-4 py-2 text-sm text-emerald-900">
            <Check size={16} strokeWidth={2.25} className="text-emerald-700" />
            Bukan pengganti diagnosis klinis profesional
          </p>
        </div>

        {/* Right */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 shadow-sm sm:p-8 lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Metode Penilaian
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Certainty Factor
          </h3>

          <ol className="mt-8">
            {steps.map(({ title, desc }, i) => (
              <li key={title} className="relative flex gap-5 pb-8 last:pb-0">
                {/* connector line */}
                {i !== steps.length - 1 && (
                  <span className="absolute left-5 top-11 h-[calc(100%-2.75rem)] w-px bg-emerald-200" />
                )}
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-white text-sm font-semibold text-emerald-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-1.5">
                  <h4 className="text-base font-semibold text-slate-900">
                    {title}
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default About;

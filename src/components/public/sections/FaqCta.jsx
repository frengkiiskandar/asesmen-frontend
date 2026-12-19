import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, MessageCircle, ShieldCheck } from "lucide-react";

const faqs = [
  {
    q: "Apakah asesmen ini sama dengan diagnosis psikologis?",
    a: "Tidak. Hasil hanya menggambarkan kecenderungan emosional awal berdasarkan jawaban Anda. Diagnosis klinis hanya dapat dilakukan oleh psikolog atau psikiater.",
  },
  {
    q: "Berapa lama waktu pengisiannya?",
    a: "Umumnya hanya beberapa menit. Anda bisa mengisinya kapan saja tanpa pendampingan, dan menjawab sesuai kondisi yang benar-benar Anda rasakan.",
  },
  {
    q: "Apa itu metode Certainty Factor?",
    a: "Metode yang menggabungkan tingkat keyakinan jawaban Anda dengan bobot dari pakar pada setiap indikator, sehingga menghasilkan persentase keyakinan untuk tiap kategori emosi.",
  },
  {
    q: "Siapa saja yang dapat melihat hasil saya?",
    a: "Hasil hanya dapat diakses oleh Anda dan admin yang berwenang. Data tidak ditampilkan secara publik.",
  },
  {
    q: "Apa yang harus dilakukan setelah melihat hasil?",
    a: "Gunakan hasil sebagai bahan refleksi. Jika merasa terganggu atau hasilnya tinggi, diskusikan dengan konselor kampus agar mendapat pendampingan yang sesuai.",
  },
];

const FaqCta = () => {
  return (
    <section id="faq" className="bg-white">
      <div className="mx-auto w-full max-w-[85rem] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Left: heading */}
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Pertanyaan Umum
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Sebelum Anda memulai
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-slate-600">
              Beberapa hal yang sering ditanyakan mahasiswa tentang asesmen ini.
              Belum menemukan jawabannya? Hubungi konselor kampus.
            </p>

            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-800 transition hover:border-emerald-600 hover:text-emerald-700"
            >
              <MessageCircle size={17} />
              Tanya konselor
            </a>
          </div>

          {/* Right: accordion */}
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-3">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group px-5 py-1 sm:px-7">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left [&::-webkit-details-marker]:hidden">
                  <span className="text-base font-semibold text-slate-900">
                    {q}
                  </span>
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-slate-400 transition-transform duration-300 group-open:rotate-180 group-open:text-emerald-700"
                  />
                </summary>
                <p className="pb-6 pr-8 text-sm leading-7 text-slate-600">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* CTA banner */}
        <div className="relative mt-20 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-800 via-emerald-900 to-slate-950 px-6 py-14 text-center sm:px-12 lg:mt-28 lg:py-20">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Kenali kondisi emosional Anda hari ini
            </h2>
            <p className="mt-5 text-base leading-7 !text-white">
              Hanya beberapa menit. Hasilnya bisa menjadi bahan awal untuk
              memahami diri dan berdiskusi dengan konselor kampus.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/asesmen"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-white px-7 py-4 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50 sm:w-auto"
              >
                Mulai Asesmen
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 px-7 py-4 text-sm font-medium text-white transition hover:bg-white/10 sm:w-auto"
              >
                <MessageCircle size={17} />
                Hubungi Konselor
              </a>
            </div>

            <p className="mt-8 flex items-center justify-center gap-2 text-xs !text-white">
              <ShieldCheck size={16} />
              Asesmen awal, bukan diagnosis psikologis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqCta;

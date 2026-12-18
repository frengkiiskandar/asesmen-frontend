import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";

import heroImage from "../../../assets/dokter.jpg";

const Hero = () => {
  return (
    <section
      id="beranda"
      className="relative isolate flex min-h-[760px] items-center overflow-hidden bg-slate-950"
    >
      {/* Background */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br border border-red-900 from-slate-950/95 via-slate-950/75 to-slate-950/25 before:absolute before:inset-0 before:bg-gradient-to-br before:from-slate-950/30 before:via-transparent before:to-slate-950/70" />

      <div className="mx-auto w-full max-w-[85rem] px-6 pb-36 pt-36 lg:px-10 lg:pb-44 lg:pt-44">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-9 bg-teal-700" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
              Pendampingan Emosional Mahasiswa
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[68px]">
            Memahami kondisi
            <br className="hidden sm:block" />
            emosional adalah
            <br className="hidden sm:block" />
            langkah awal untuk
            <span className="text-teal-700"> berkembang.</span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 !text-slate-300 sm:text-lg">
            Kenali gambaran kondisi emosional Anda melalui asesmen berbasis
            metode Certainty Factor. Hasilnya dapat menjadi langkah awal untuk
            memahami diri dan berdiskusi bersama konselor kampus.
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/asesmen"
              className="group inline-flex items-center gap-3 rounded-lg text-white bg-teal-700 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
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
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-4 text-sm font-medium text-white transition hover:border-white/50 hover:bg-white/10"
            >
              <MessageCircle size={17} />
              Hubungi Konselor
            </a>
          </div>

          {/* Supporting note */}
          <div className="mt-9 flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck size={16} className="text-teal-700" />
            <span>Asesmen awal, bukan diagnosis psikologis.</span>
          </div>
        </div>
      </div>

      {/* Bottom transition */}
      {/* <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-white to-transparent" /> */}
    </section>
  );
};

export default Hero;

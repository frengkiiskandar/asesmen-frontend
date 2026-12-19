import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, ShieldCheck, HeartPulse } from "lucide-react";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#about" },
  { label: "Spektrum Emosi", href: "#spektrum" },
  { label: "Pertanyaan Umum", href: "#faq" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto w-full max-w-[85rem] px-6 pt-16 lg:px-10 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-5">
            <a href="#beranda" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
                <HeartPulse size={22} />
              </span>
              <span className="text-lg font-semibold tracking-tight text-white">
                Spektrum Emosi
              </span>
            </a>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400!">
              Platform asesmen akademik untuk memetakan kecenderungan emosional
              mahasiswa dengan metode Certainty Factor, sebagai langkah awal
              pendampingan bersama konselor kampus.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-slate-300!">
              <ShieldCheck size={15} className="text-emerald-400" />
              Bukan pengganti diagnosis klinis profesional
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Navigasi
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-slate-400 transition hover:text-emerald-400"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/asesmen"
                  className="font-medium text-emerald-400 transition hover:text-emerald-300"
                >
                  Mulai Asesmen →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Kontak Konselor
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-slate-400 transition hover:text-emerald-400"
                >
                  <MessageCircle size={18} className="mt-0.5 shrink-0" />
                  <span>WhatsApp: 0812-7569-1395</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:rokania@kampus.ac.id"
                  className="flex items-start gap-3 text-slate-400 transition hover:text-emerald-400"
                >
                  <Mail size={18} className="mt-0.5 shrink-0" />
                  <span>rokania@kampus.ac.id</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <span>Layanan Konseling Kampus, Gedung Kemahasiswaan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-center text-xs text-white/50 sm:flex-row sm:text-left">
          <span>© {year} Spektrum Emosi. Seluruh hak dilindungi.</span>
          <span>Dikembangkan untuk pendampingan emosional mahasiswa.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

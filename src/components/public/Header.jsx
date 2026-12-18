import { useState } from "react";
import { Menu, X, SquareArrowRightEnter } from "lucide-react";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Kontak", href: "#kontak" },
  { label: "Asesmen", href: "asesmen" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        {/* LOGO */}
        <a href="#beranda" className="shrink-0">
          <span className="text-2xl font-bold tracking-tight text-white">
            WidodoCf<span className="text-teal-700">.</span>
          </span>
        </a>
        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative text-base font-medium transition-colors duration-300 hover:text-teal-700 ${
                index === 0
                  ? "text-teal-700 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:bg-teal-700"
                  : "text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
        {/* CONTACT BUTTON */}
        <Link
          to="/login"
          className="hidden md:flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-teal-800"
        >
          <SquareArrowRightEnter />
          Login
        </Link>
        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isOpen}
          className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`overflow-hidden bg-gray-950/95 backdrop-blur-lg transition-all duration-300 lg:hidden ${
          isOpen
            ? "max-h-[600px] border-t border-white/10 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-3">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`border-b border-white/10 py-3 text-sm font-medium transition-colors hover:text-teal-700 ${
                index === 0 ? "text-teal-700" : "text-white"
              }`}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#kontak"
            onClick={() => setIsOpen(false)}
            className="mt-4 rounded-lg bg-teal-700 px-5 py-3 text-center text-sm font-semibold text-gray-900"
          >
            Hubungi Kami
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;

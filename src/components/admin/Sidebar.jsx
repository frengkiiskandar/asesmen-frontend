import { NavLink } from "react-router-dom";
import {
  HeartPulse,
  ChartColumn,
  Layers,
  ListChecks,
  SlidersHorizontal,
  ShieldCheck,
  UsersRound,
  ScrollText,
  UserRound,
} from "lucide-react";

const menu = [
  {
    title: "Konselor",
    items: [
      { label: "Dashboard", to: "/admin/dashboard", icon: ChartColumn },
      { label: "Data Spektrum", to: "/admin/spektrum", icon: Layers },
      { label: "Data Indikator", to: "/admin/gejala", icon: ListChecks },
      {
        label: "Nilai CF Pakar",
        to: "/admin/aturan-cf",
        icon: SlidersHorizontal,
      },
      { label: "Data Mahasiswa", to: "/admin/mahasiswa", icon: UsersRound },
      { label: "Hasil Asesmen", to: "/admin/hasilasesmen", icon: ScrollText },
      { label: "Kelola Akun", to: "/admin/soon", icon: UserRound },
    ],
  },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[266px] flex-col border-r border-slate-200 bg-white transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-3 px-5 pt-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white shadow-md shadow-teal-700/25">
            <HeartPulse size={20} />
          </div>
          <div className="leading-tight">
            <p className="text-[15px] font-bold">Spektrum</p>
            <p className="text-xs text-slate-500">Asesmen Emosional</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3.5 pb-4">
          {menu.map((group) => (
            <div key={group.title}>
              <p className="px-3 pb-2 pt-5 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                {group.title}
              </p>
              <ul className="space-y-3">
                {group.items.map(({ label, to, icon: Icon }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex h-[39px] items-center gap-3 rounded-xl px-3 text-[13px] font-semibold transition-colors ${
                          isActive
                            ? "bg-teal-50 text-teal-700"
                            : "text-slate-500 hover:bg-slate-50"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            size={17}
                            strokeWidth={1.8}
                            className={isActive ? "" : "text-slate-400"}
                          />
                          <span className="flex-1 font-medium">{label}</span>
                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-teal-700" />
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-200 p-3.5">
          <div className="rounded-xl bg-slate-50 p-3 text-teal-700">
            <p className="flex items-center gap-2 text-sm !text-teal-700">
              <ShieldCheck size={20} color="#0f766e" /> Area konselor
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
              Perubahan nilai CF memengaruhi hasil asesmen.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

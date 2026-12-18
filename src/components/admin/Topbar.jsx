import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, LogOut, Menu } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";

export default function Topbar({ onMenu }) {
  const user = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const name = user?.name ?? user?.nama ?? "Pengguna";
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  // httpOnly cookie hanya bisa dihapus oleh backend
  const logout = async () => {
    try {
      const res = await apiFetch("/auth/logout", { method: "POST" });
      if (!res.ok) throw new Error();
      navigate("/login", { replace: true });
    } catch {
      alert("Logout gagal, coba lagi.");
    }
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-slate-50/90 backdrop-blur">
      <div className="mx-auto flex h-[62px] max-w-[1394px] items-center gap-3 px-4 sm:px-6">
        <button onClick={onMenu} className="lg:hidden" aria-label="Buka menu">
          <Menu size={20} />
        </button>

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-sm font-bold">Asesmen Spektrum Emosional</h1>
          <p className="truncate text-xs text-slate-500">
            Metode Certainty Factor · Gambaran awal, bukan diagnosis
          </p>
        </div>

        <div className="relative">
          <button onClick={() => setOpen(!open)} className="flex items-center gap-2.5 text-left">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-100/70 text-xs font-semibold text-teal-800">
              {initials}
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-[13px] font-semibold">{name}</span>
              <span className="block text-[11px] capitalize text-slate-500">{user?.role ?? "Konselor"}</span>
            </span>
            <ChevronDown size={16} className="ml-1 text-slate-400" />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-40 rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
              <button
                onClick={logout}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={15} /> Keluar
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

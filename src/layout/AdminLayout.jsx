import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";
import { dataAwal } from "@/lib/dummyData";

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  // Disimpan di layout agar tidak hilang saat pindah menu (hilang jika di-refresh)
  const [data, setData] = useState(dataAwal);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-[266px]">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="mx-auto max-w-[1394px] px-4 py-8 sm:px-6">
          <Outlet context={{ data, setData }} />
        </main>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";

/**
 * ComingSoon
 * Dipakai sebagai child di dalam layout dashboard (mis. <Outlet /> / {children}).
 * - Mengisi tinggi & lebar area konten (h-full), BUKAN min-h-screen,
 *   sehingga tidak merusak sidebar/header dashboard.
 * - Responsif dari mobile sampai desktop (Tailwind CSS).
 *
 * Props (semua opsional):
 *  - title        : judul halaman
 *  - description  : deskripsi singkat
 *  - launchDate   : tanggal rilis (ISO string / Date) -> menampilkan countdown
 *  - icon         : ReactNode untuk ikon kustom
 *  - action       : ReactNode untuk tombol/CTA tambahan
 */

const pad = (n) => String(n).padStart(2, "0");

function useCountdown(target) {
  const getLeft = () => {
    if (!target) return null;
    const diff = new Date(target).getTime() - Date.now();
    if (Number.isNaN(diff) || diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff / 3600000) % 24),
      m: Math.floor((diff / 60000) % 60),
      s: Math.floor((diff / 1000) % 60),
    };
  };

  const [left, setLeft] = useState(getLeft);

  useEffect(() => {
    if (!target) return;
    const id = setInterval(() => setLeft(getLeft()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return left;
}

function TimeBox({ value, label }) {
  return (
    <div className="flex min-w-[3.5rem] flex-col items-center rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:min-w-[4.5rem] sm:px-4 sm:py-3">
      <span className="text-xl font-bold tabular-nums text-gray-900 dark:text-white sm:text-3xl">
        {pad(value)}
      </span>
      <span className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export default function ComingSoon({
  title = "Segera Hadir",
  description = "Halaman ini sedang kami siapkan. Nantikan pembaruan selanjutnya.",
  launchDate,
  icon,
  action,
}) {
  const left = useCountdown(launchDate);

  return (
    <section className="flex h-full min-h-[60vh] w-full items-center justify-center p-4 sm:p-6 lg:p-10">
      <div className="w-full max-w-xl rounded-2xl border border-gray-200 bg-white px-5 py-8 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:px-8 sm:py-12">
        {/* Ikon */}
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 sm:h-20 sm:w-20">
          {icon ?? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-8 w-8 sm:h-10 sm:w-10"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          )}
        </div>

        <span className="mb-3 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          Coming Soon
        </span>

        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl lg:text-4xl">
          {title}
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm text-gray-500 dark:text-gray-400 sm:text-base">
          {description}
        </p>

        {/* Countdown (hanya tampil jika launchDate diberikan) */}
        {left && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <TimeBox value={left.d} label="Hari" />
            <TimeBox value={left.h} label="Jam" />
            <TimeBox value={left.m} label="Menit" />
            <TimeBox value={left.s} label="Detik" />
          </div>
        )}

        {action && <div className="mt-8">{action}</div>}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
 * Contoh pemakaian di layout dashboard:
 *
 * // DashboardLayout.jsx
 * <main className="flex-1 overflow-y-auto">
 *   <Outlet />            // atau {children}
 * </main>
 *
 * // pages/Reports.jsx
 * import ComingSoon from "../components/ComingSoon";
 * export default function Reports() {
 *   return (
 *     <ComingSoon
 *       title="Laporan"
 *       description="Fitur laporan sedang dalam pengembangan."
 *       launchDate="2027-01-15T00:00:00+07:00"
 *     />
 *   );
 * }
 *
 * Catatan: agar h-full bekerja, parent (<main>) sebaiknya punya tinggi
 * (mis. flex-1 di dalam container flex dengan h-screen).
 * --------------------------------------------------------------- */

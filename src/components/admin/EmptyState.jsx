import { Inbox, Plus } from "lucide-react";

/**
 * Komponen tampilan "data masih kosong".
 * Dirancang sebagai child component di dalam admin panel:
 * - mengikuti lebar & tinggi parent (w-full), tidak memakai h-screen
 * - responsive untuk mobile, tablet, dan desktop
 *
 * Props (semua opsional):
 * - title       : judul utama
 * - description : teks penjelas
 * - actionLabel : label tombol aksi (tombol tidak tampil jika kosong)
 * - onAction    : handler klik tombol aksi
 * - icon        : komponen icon lucide-react (default: Inbox)
 * - className   : tambahan class untuk wrapper
 */
export default function EmptyState({
  title = "Data masih kosong",
  description = "Belum ada data yang tersedia saat ini.",
  actionLabel,
  onAction,
  icon: Icon = Inbox,
  className = "",
}) {
  return (
    <div
      className={`w-full flex items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50/60 px-4 py-10 sm:px-8 sm:py-14 md:py-20 ${className}`}
    >
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 sm:h-20 sm:w-20">
          <Icon
            className="h-8 w-8 text-teal-700 sm:h-10 sm:w-10"
            strokeWidth={1.5}
          />
        </div>

        <h2 className="text-lg font-semibold text-gray-800 sm:text-xl md:text-2xl">
          {title}
        </h2>

        <p className="mt-2 text-sm text-gray-500 sm:text-base">
          {description}
        </p>

        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-teal-700 px-4 py-2 text-white transition hover:bg-teal-800 sm:w-auto"
          >
            {actionLabel}
            <Plus color="#ffffff" strokeWidth={1.25} />
          </button>
        )}
      </div>
    </div>
  );
}

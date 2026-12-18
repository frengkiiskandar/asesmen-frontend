const points = [
  "Terdiri dari 28 pernyataan yang mewakili 7 spektrum emosional.",
  "Setiap jawaban dihitung dengan metode Certainty Factor berdasarkan bobot pakar.",
  "Hasil berupa gambaran awal, bukan diagnosis gangguan mental.",
];

export default function TentangCard() {
  return (
    <section className="self-start rounded-2xl border border-slate-200 bg-white shadow-sm">
      <h3 className="border-b border-slate-100 px-6 py-4 text-[15px] font-bold">Tentang asesmen ini</h3>
      <ul className="space-y-3.5 px-6 py-5">
        {points.map((p) => (
          <li key={p} className="flex gap-3 text-[13px] leading-relaxed text-slate-500">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" />
            {p}
          </li>
        ))}
      </ul>
    </section>
  );
}

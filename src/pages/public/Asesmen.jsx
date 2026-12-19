import { useEffect, useState } from "react";
import { ChevronLeft } from "lucide-react";
import axios from "axios";
import {
  Sparkles,
  ListChecks,
  Clock3,
  Info,
  ArrowRight,
  ArrowLeft,
  Check,
  LoaderCircle,
  // RotateCcw,
} from "lucide-react";
import { Link } from "react-router-dom";
import HasilAsesmen from "@/components/public/sections/HasilAsesmen";

const API_URL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

const skalaJawaban = [
  { label: "Tidak pernah", value: 0 },
  { label: "Jarang", value: 0.2 },
  { label: "Kadang-kadang", value: 0.4 },
  { label: "Sering", value: 0.6 },
  { label: "Sangat sering", value: 0.8 },
  { label: "Selalu", value: 1 },
];

const Asesmen = () => {
  // data mahasiswa dlu cuy
  const [mahasiswa, setMahasiswa] = useState({
    nama: "",
    nim: "",
    email: "",
    fakultas: "",
    jurusan: "",
  });
  const [tanggalAsesmen, setTanggalAsesmen] = useState(null);
  const [tahap, setTahap] = useState("intro");
  const [gejala, setGejala] = useState([]);
  const [jawaban, setJawaban] = useState({});
  const [nomor, setNomor] = useState(0);
  const [hasil, setHasil] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Mengambil data gejala
  useEffect(() => {
    const getGejala = async () => {
      try {
        setLoading(true);

        const response = await axios.get(`${API_URL}/gejala`);

        const data =
          response.data.gejala ?? response.data.data ?? response.data;

        setGejala(data);
      } catch (err) {
        console.error("Gagal mengambil gejala:", err);
        setError("Gagal mengambil pertanyaan. Silakan muat ulang halaman.");
      } finally {
        setLoading(false);
      }
    };

    getGejala();
  }, []);

  const pertanyaan = gejala[nomor];

  // Menyimpan jawaban
  const handleJawaban = (value) => {
    setJawaban((prev) => ({
      ...prev,
      [pertanyaan.id]: value,
    }));
  };

  const jumlahTerjawab = Object.keys(jawaban).length;
  const progress = gejala.length ? (jumlahTerjawab / gejala.length) * 100 : 0;

  // Navigasi pertanyaan
  const handleSelanjutnya = () => {
    if (nomor < gejala.length - 1) {
      setNomor((prev) => prev + 1);
    }
  };

  const handleSebelumnya = () => {
    if (nomor > 0) {
      setNomor((prev) => prev - 1);
    }
  };

  // Mengirim jawaban ke controller diagnosa
  const handleSubmit = async () => {
    if (jumlahTerjawab !== gejala.length) {
      setError("Silakan jawab seluruh pertanyaan terlebih dahulu.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const payload = {
        mahasiswa: {
          nama: mahasiswa.nama,
          nim: mahasiswa.nim,
          email: mahasiswa.email || null,
          fakultas: mahasiswa.fakultas || null,
          jurusan: mahasiswa.jurusan || null,
        },
        gejala: gejala.map((item) => ({
          id: item.id,
          cf_user: jawaban[item.id],
        })),
      };

      const response = await axios.post(`${API_URL}/diagnosa`, payload);

      setHasil(response.data.hasil);
      setTanggalAsesmen(response.data.tanggalAsesmen);
      setTahap("hasil");

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error("Gagal melakukan asesmen:", err);
      setError(
        err.response?.data?.msg || "Terjadi kesalahan saat memproses asesmen.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUlangi = () => {
    setJawaban({});
    setNomor(0);
    setHasil([]);
    setError("");
    setTahap("intro");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Tampilan loading
  if (loading && gejala.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <LoaderCircle
            className="mx-auto animate-spin text-teal-700"
            size={32}
          />
          <p className="mt-3 text-sm text-slate-500">Memuat pertanyaan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 md:py-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to={"/"}
          className="flex justify-start items-center gap-2 my-5 z-50 bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 rounded-2xl w-fit"
        >
          <ChevronLeft size={25} strokeWidth={1.25} />
          Kembali ke beranda
        </Link>

        {/* INTRO */}
        {tahap === "intro" && (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-6 py-8 md:px-9">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-teal-700">
                <Sparkles size={13} />
                SEBELUM DIMULAI
              </span>

              <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-800 md:text-3xl">
                Asesmen Spektrum Emosional Mahasiswa
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">
                Asesmen ini membantu memetakan gambaran kondisi emosional Anda
                melalui {gejala.length} pernyataan singkat. Hasilnya menjadi
                bahan awal diskusi bersama konselor kampus.
              </p>
            </div>

            <div className="px-6 py-7 md:px-9">
              <div className="mb-7">
                <h3 className="text-sm font-semibold text-slate-800">
                  Identitas Mahasiswa
                </h3>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {[
                    { name: "nama", label: "Nama Lengkap", required: true },
                    { name: "nim", label: "NIM", required: true },
                    { name: "email", label: "Email", required: false },
                    { name: "fakultas", label: "Fakultas", required: false },
                    {
                      name: "jurusan",
                      label: "Program Studi",
                      required: false,
                    },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="mb-2 block text-sm font-medium text-slate-700">
                        {field.label}
                        {field.required && (
                          <span className="text-red-500"> *</span>
                        )}
                      </label>

                      <input
                        type="text"
                        required={field.required}
                        value={mahasiswa[field.name]}
                        onChange={(e) =>
                          setMahasiswa((prev) => ({
                            ...prev,
                            [field.name]: e.target.value,
                          }))
                        }
                        placeholder={`Masukkan ${field.label.toLowerCase()}`}
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                <div className="rounded-xl bg-teal-50/70 p-4">
                  <ListChecks size={18} className="text-teal-700" />
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    {gejala.length} pertanyaan
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Mewakili 7 spektrum emosional
                  </p>
                </div>

                <div className="rounded-xl bg-teal-50/70 p-4">
                  <Clock3 size={18} className="text-teal-700" />
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    ± 8 menit
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Dapat dikerjakan sekali duduk
                  </p>
                </div>

                <div className="rounded-xl bg-teal-50/70 p-4">
                  <Info size={18} className="text-teal-700" />
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    Acuan waktu
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Kondisi 2 minggu terakhir
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <h3 className="text-sm font-semibold text-slate-800">
                  Cara pengisian
                </h3>

                <div className="mt-3 space-y-3">
                  {[
                    "Baca setiap pernyataan, lalu pilih seberapa sering hal tersebut Anda alami pada 2 minggu terakhir.",
                    "Tidak ada jawaban benar atau salah. Jawab sesuai kondisi Anda agar hasil lebih akurat.",
                    "Anda dapat kembali ke pertanyaan sebelumnya sebelum mengirim jawaban.",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[11px] font-semibold text-teal-700">
                        {index + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-slate-500">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs leading-relaxed text-slate-500">
                  <strong className="text-slate-700">Catatan penting:</strong>{" "}
                  Hasil asesmen ini merupakan gambaran awal kondisi emosional
                  berdasarkan jawaban yang Anda berikan, bukan diagnosis
                  psikologis dan bukan pengganti proses konseling profesional.
                </p>
              </div>

              {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Jawaban Anda hanya dapat dilihat oleh Anda dan konselor.
                </p>

                <button
                  type="button"
                  disabled={gejala.length === 0}
                  onClick={() => {
                    if (!mahasiswa.nama.trim() || !mahasiswa.nim.trim()) {
                      setError("Nama lengkap dan NIM wajib diisi.");
                      return;
                    }

                    setError("");
                    setTahap("kuesioner");
                  }}
                  className="flex items-center gap-3 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:opacity-50"
                >
                  Mulai mengisi
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* KUESIONER */}
        {tahap === "kuesioner" && pertanyaan && (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-6 md:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-teal-700">
                  Asesmen Spektrum Emosional
                </span>

                <span className="text-xs font-medium text-slate-500">
                  {nomor + 1} dari {gejala.length}
                </span>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="mt-2 text-right text-xs text-slate-400">
                {jumlahTerjawab} pertanyaan terjawab
              </p>
            </div>

            <div className="p-6 md:p-9">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Pertanyaan {nomor + 1}
              </span>

              <h2 className="mt-4 text-xl font-semibold leading-relaxed text-slate-800 md:text-2xl">
                {pertanyaan.kuesioner_gejala}
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Seberapa sering Anda mengalami hal tersebut dalam 2 minggu
                terakhir?
              </p>

              <div className="mt-7 space-y-3">
                {skalaJawaban.map((item) => {
                  const aktif = jawaban[pertanyaan.id] === item.value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => handleJawaban(item.value)}
                      className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
                        aktif
                          ? "border-teal-600 bg-teal-50 text-teal-800"
                          : "border-slate-200 text-slate-700 hover:border-teal-300"
                      }`}
                    >
                      <span className="text-sm font-medium">{item.label}</span>

                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          aktif
                            ? "border-teal-600 bg-teal-600 text-white"
                            : "border-slate-300"
                        }`}
                      >
                        {aktif && <Check size={13} />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

              <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={handleSebelumnya}
                  disabled={nomor === 0}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40"
                >
                  <ArrowLeft size={16} />
                  Sebelumnya
                </button>

                {nomor < gejala.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleSelanjutnya}
                    disabled={jawaban[pertanyaan.id] === undefined}
                    className="flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-40"
                  >
                    Selanjutnya
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={jumlahTerjawab !== gejala.length || loading}
                    className="flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-40"
                  >
                    {loading ? (
                      <>
                        <LoaderCircle size={16} className="animate-spin" />
                        Memproses...
                      </>
                    ) : (
                      <>
                        Kirim Jawaban
                        <Check size={16} />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* HASIL */}
        {tahap === "hasil" && (
          // <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
          <HasilAsesmen
            hasil={hasil}
            mahasiswa={mahasiswa}
            totalPertanyaan={gejala.length}
            tanggalAsesmen={tanggalAsesmen}
            onUlangi={handleUlangi}
          />
        )}
      </div>
    </div>
  );
};

export default Asesmen;

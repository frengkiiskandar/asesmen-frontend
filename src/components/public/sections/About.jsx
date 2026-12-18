import {GraduationCap,Check, Timer, ShieldHouse} from 'lucide-react'

const About = () => {
  return (
    <div id='about' className="relative z-10 mx-auto w-full max-w-[85rem] px-6 pb-18 pt-26 lg:px-10 lg:pb-20 lg:pt-28 grid lg:grid-cols-2 gap-5">

      <div className="w-full flex flex-col justify-start items-start gap-5 lg:gap-7 text-sm">
        <p className="font-semibold text-black/45">Tentang Aplikasi</p>
        <h1 className="font-bold text-xl lg:text-5xl ">Asesmen yang membantu memahami emosi</h1>
        <p className="text-black/60">
          Spektrum Emosi adalah platform asesmen akademik ntuk memetakan
          kecenderungan emosioanl mahasiswa. Ssetiap jawaban diolah dengan
          pendekatan Certainty Factor sehingga hasil nya terkukur, transparan
          dan dapat menjadi dasar pendampingan yang lebih tepat
        </p>
        <div className="flex justify-center items-center gap-3">
            <GraduationCap size={40} color="#17803c" />
            <div>
                <h2 className='font-semibold text-base'>Dirancang untuk Kampus</h2>
                <p>Bahasa asesmen disusun untuk mahassiwa dan mudah dibaca oleh konselor</p>
            </div>
        </div>
        <div className="flex justify-center items-center gap-3">
            <Timer size={40} color="#17803c" />
            <div>
                <h2 className='font-semibold text-base'>Selesai dalam hitungan menit</h2>
                <p>Alur singkat dan jelas, bisa diisi kapanpun tanpa pendampingan</p>
            </div>
        </div>
        <div className="flex justify-center items-center gap-3">
           <ShieldHouse size={40} color="#17803c" />
            <div>
                <h2 className='font-semibold text-base'>Hasil terjaga kerahasiaannya</h2>
                <p>Jawaban hanya dpat diakses oleh mahasiswa dan admin yang berwenang</p>
            </div>
        </div>

        <p className='flex justify-center items-center gap-2 rounded-full border px-2 py-1'>
            <Check size={20} color="#17803c" strokeWidth={1.25} />
            <span>Bukan pengganti diagnosis klinis profesional</span>
        </p>
      </div>

      {/* kedua */}

      <div className="w-full flex flex-col justify-start items-start gap-3 rounded-md border border-gray-300 shadow-sm px-2 lg:px-5 py-4 lg:py-7">
        <p className="font-semibold text-lime-600 text-sm">METODE PENILAIAN</p>
        <h2 className="font-semibold text-2xl">CERTAINTY FACTOR</h2>

         <div className="flex justify-start items-start gap-3 lg:gap-5">
           <h2 className='text-lime-700'>01</h2>
            <div>
                <h2 className='font-semibold'>Mahasiswa mengisi kuesioner</h2>
                <p>Serangkaian pernyataan tentang kondisi emosionnal dijawab dengan tingkat keyakinan</p>
            </div>
        </div>
         <div className="flex justify-start items-start gap-3 lg:gap-5">
           <h2 className='text-lime-700'>02</h2>
            <div>
                <h2 className='font-semibold'>Sistem menghitung certinty factor</h2>
                <p>Nilai keyakinan pengguna dikombinasikan dengan bobot pakar pada setiap indikator</p>
            </div>
        </div>
         <div className="flex justify-start items-start gap-3 lg:gap-5">
           <h2 className='text-lime-700'>03</h2>
            <div>
                <h2 className='font-semibold'>Spektrum emosi ditampilkan</h2>
                <p>hasil akhirmenampilkan kategori spektrum beserta persentase keyakinannya</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;
